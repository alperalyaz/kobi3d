/****************************************************************************
** Kobi3D thumbnail renderer: CAD file -> small RGBA image, no GPU needed
** Copyright (c) 2026, Hidroteknik
** SPDX-License-Identifier: BSD-2-Clause
****************************************************************************/

#include "thumb_core.h"

#include <BRepBndLib.hxx>
#include <BRepMesh_IncrementalMesh.hxx>
#include <BRep_Tool.hxx>
#include <Bnd_Box.hxx>
#include <IGESControl_Reader.hxx>
#include <IMeshTools_Parameters.hxx>
#include <Message_ProgressIndicator.hxx>
#include <Message_ProgressScope.hxx>
#include <Poly_Triangulation.hxx>
#include <RWStl.hxx>
#include <STEPControl_Reader.hxx>
#include <Standard_Failure.hxx>
#include <TopExp_Explorer.hxx>
#include <TopoDS.hxx>
#include <TopoDS_Face.hxx>
#include <TopoDS_Shape.hxx>

#include <algorithm>
#include <chrono>
#include <cctype>
#include <cmath>
#include <cstring>
#include <fstream>
#include <limits>

namespace Kobi3D {

namespace {

using Clock = std::chrono::steady_clock;

// Progress indicator whose only job is to stop OCCT algorithms after a deadline
class DeadlineProgress : public Message_ProgressIndicator {
public:
    explicit DeadlineProgress(Clock::time_point deadline) : m_deadline(deadline) {}
    Standard_Boolean UserBreak() override { return Clock::now() > m_deadline; }
    void Show(const Message_ProgressScope&, const Standard_Boolean) override {}

private:
    Clock::time_point m_deadline;
};

struct Vec3 {
    float x = 0, y = 0, z = 0;
};

Vec3 operator+(Vec3 a, Vec3 b) { return { a.x + b.x, a.y + b.y, a.z + b.z }; }
Vec3 operator-(Vec3 a, Vec3 b) { return { a.x - b.x, a.y - b.y, a.z - b.z }; }
Vec3 operator*(Vec3 a, float k) { return { a.x * k, a.y * k, a.z * k }; }
float dot(Vec3 a, Vec3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
Vec3 cross(Vec3 a, Vec3 b) { return { a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x }; }
Vec3 normalized(Vec3 a)
{
    const float len = std::sqrt(dot(a, a));
    return len > 1e-20f ? a * (1.f / len) : Vec3{ 0, 0, 1 };
}

struct Mesh {
    std::vector<Vec3> nodes;
    std::vector<Vec3> normals; // Per node, empty means flat shading
    std::vector<uint32_t> triangles; // 3 node indices per triangle
};

void appendTriangulation(Mesh* mesh, const Handle(Poly_Triangulation)& tri, const gp_Trsf& trsf, bool reversed, bool smooth)
{
    const auto base = static_cast<uint32_t>(mesh->nodes.size());
    const int nodeCount = tri->NbNodes();
    for (int i = 1; i <= nodeCount; ++i) {
        const gp_Pnt p = tri->Node(i).Transformed(trsf);
        mesh->nodes.push_back({ float(p.X()), float(p.Y()), float(p.Z()) });
    }

    if (smooth)
        mesh->normals.resize(mesh->nodes.size(), Vec3{});

    const int triCount = tri->NbTriangles();
    for (int i = 1; i <= triCount; ++i) {
        int n1, n2, n3;
        tri->Triangle(i).Get(n1, n2, n3);
        if (reversed)
            std::swap(n2, n3);

        const uint32_t i1 = base + n1 - 1, i2 = base + n2 - 1, i3 = base + n3 - 1;
        mesh->triangles.insert(mesh->triangles.end(), { i1, i2, i3 });
        if (smooth) {
            // Area weighted accumulation of triangle normals
            const Vec3 n = cross(mesh->nodes[i2] - mesh->nodes[i1], mesh->nodes[i3] - mesh->nodes[i1]);
            mesh->normals[i1] = mesh->normals[i1] + n;
            mesh->normals[i2] = mesh->normals[i2] + n;
            mesh->normals[i3] = mesh->normals[i3] + n;
        }
    }
}

bool loadMesh(const std::string& path, ThumbFormat format, const Message_ProgressRange& progress, Mesh* mesh)
{
    if (format == ThumbFormat::Stl) {
        Handle(Poly_Triangulation) tri = RWStl::ReadFile(path.c_str(), progress);
        if (tri.IsNull() || tri->NbTriangles() == 0)
            return false;

        appendTriangulation(mesh, tri, gp_Trsf(), false, false);
        return true;
    }

    Message_ProgressScope scope(progress, "", 2);
    TopoDS_Shape shape;
    if (format == ThumbFormat::Step) {
        STEPControl_Reader reader;
        if (reader.ReadFile(path.c_str()) != IFSelect_RetDone)
            return false;

        reader.TransferRoots(scope.Next());
        shape = reader.OneShape();
    }
    else if (format == ThumbFormat::Iges) {
        IGESControl_Reader reader;
        if (reader.ReadFile(path.c_str()) != IFSelect_RetDone)
            return false;

        reader.TransferRoots(scope.Next());
        shape = reader.OneShape();
    }

    if (shape.IsNull() || !scope.More())
        return false;

    Bnd_Box bndBox;
    BRepBndLib::Add(shape, bndBox);
    if (bndBox.IsVoid())
        return false;

    // Coarse meshing is enough for a 256px picture
    IMeshTools_Parameters params;
    params.Deflection = std::max(1e-6, std::sqrt(bndBox.SquareExtent()) * 0.004);
    params.Angle = 0.6;
    params.Relative = Standard_False;
    params.InParallel = Standard_True;
    BRepMesh_IncrementalMesh mesher(shape, params, scope.Next());
    if (!scope.More())
        return false;

    for (TopExp_Explorer exp(shape, TopAbs_FACE); exp.More(); exp.Next()) {
        const TopoDS_Face& face = TopoDS::Face(exp.Current());
        TopLoc_Location loc;
        const Handle(Poly_Triangulation)& tri = BRep_Tool::Triangulation(face, loc);
        if (!tri.IsNull())
            appendTriangulation(mesh, tri, loc.Transformation(), face.Orientation() == TopAbs_REVERSED, true);
    }

    return !mesh->triangles.empty();
}

uint8_t toByte(float v)
{
    return static_cast<uint8_t>(std::clamp(v, 0.f, 1.f) * 255.f + 0.5f);
}

bool rasterize(const Mesh& mesh, int size, Clock::time_point deadline, ThumbImage* out)
{
    constexpr int SuperSampling = 3;
    const int W = size * SuperSampling;

    // Isometric view, Z up
    const Vec3 eye = normalized({ 1.f, -1.f, 0.8f }); // From target towards camera
    const Vec3 right = normalized(cross(eye * -1.f, { 0, 0, 1 }));
    const Vec3 up = cross(right, eye * -1.f);

    // Project nodes and fit them into the picture
    std::vector<Vec3> proj(mesh.nodes.size());
    float xmin = std::numeric_limits<float>::max(), xmax = -xmin, ymin = xmin, ymax = -xmin;
    for (size_t i = 0; i < mesh.nodes.size(); ++i) {
        const Vec3& p = mesh.nodes[i];
        proj[i] = { dot(p, right), dot(p, up), dot(p, eye) };
        xmin = std::min(xmin, proj[i].x); xmax = std::max(xmax, proj[i].x);
        ymin = std::min(ymin, proj[i].y); ymax = std::max(ymax, proj[i].y);
    }

    const float extent = std::max(xmax - xmin, ymax - ymin);
    if (!(extent > 0))
        return false;

    const float scale = (W * 0.90f) / extent;
    const float cx = (xmin + xmax) * 0.5f, cy = (ymin + ymax) * 0.5f;
    for (Vec3& p : proj) {
        p.x = (p.x - cx) * scale + W * 0.5f;
        p.y = W * 0.5f - (p.y - cy) * scale; // Image rows go down
    }

    const float NoDepth = -std::numeric_limits<float>::max();
    std::vector<float> zbuf(size_t(W) * W, NoDepth);
    std::vector<Vec3> color(size_t(W) * W);

    const Vec3 baseColor{ 0.56f, 0.64f, 0.74f };
    const Vec3 keyLight = normalized(eye + up * 0.6f - right * 0.4f);
    const Vec3 halfVec = normalized(keyLight + eye);
    auto fnShade = [&](Vec3 n) {
        n = normalized(n);
        if (dot(n, eye) < 0)
            n = n * -1.f; // Two-sided lighting
        const float diffuse = 0.22f + 0.62f * std::max(0.f, dot(n, keyLight)) + 0.16f * std::max(0.f, dot(n, up));
        const float spec = 0.22f * std::pow(std::max(0.f, dot(n, halfVec)), 40.f);
        return baseColor * diffuse + Vec3{ spec, spec, spec };
    };

    const size_t triCount = mesh.triangles.size() / 3;
    const bool smooth = !mesh.normals.empty();
    for (size_t t = 0; t < triCount; ++t) {
        if ((t & 0xFFFF) == 0 && Clock::now() > deadline)
            return false;

        const uint32_t ia = mesh.triangles[3 * t], ib = mesh.triangles[3 * t + 1], ic = mesh.triangles[3 * t + 2];
        const Vec3 a = proj[ia], b = proj[ib], c = proj[ic];
        const float area = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
        if (std::abs(area) < 1e-12f)
            continue;

        const int x0 = std::max(0, int(std::floor(std::min({ a.x, b.x, c.x }))));
        const int x1 = std::min(W - 1, int(std::ceil(std::max({ a.x, b.x, c.x }))));
        const int y0 = std::max(0, int(std::floor(std::min({ a.y, b.y, c.y }))));
        const int y1 = std::min(W - 1, int(std::ceil(std::max({ a.y, b.y, c.y }))));
        if (x0 > x1 || y0 > y1)
            continue;

        const Vec3 flatColor = smooth ? Vec3{} : fnShade(cross(mesh.nodes[ib] - mesh.nodes[ia], mesh.nodes[ic] - mesh.nodes[ia]));
        const float invArea = 1.f / area;
        for (int y = y0; y <= y1; ++y) {
            const float py = y + 0.5f;
            for (int x = x0; x <= x1; ++x) {
                const float px = x + 0.5f;
                const float w0 = ((b.x - px) * (c.y - py) - (b.y - py) * (c.x - px)) * invArea;
                const float w1 = ((c.x - px) * (a.y - py) - (c.y - py) * (a.x - px)) * invArea;
                const float w2 = 1.f - w0 - w1;
                if (w0 < 0 || w1 < 0 || w2 < 0)
                    continue;

                const float z = w0 * a.z + w1 * b.z + w2 * c.z;
                const size_t pix = size_t(y) * W + x;
                if (z <= zbuf[pix])
                    continue;

                zbuf[pix] = z;
                if (smooth) {
                    const Vec3 n = mesh.normals[ia] * w0 + mesh.normals[ib] * w1 + mesh.normals[ic] * w2;
                    color[pix] = fnShade(n);
                }
                else {
                    color[pix] = flatColor;
                }
            }
        }
    }

    // Darken depth discontinuities(silhouettes and steps) so shapes read well when small
    const float depthStep = 0.015f * extent;
    std::vector<float> edge(size_t(W) * W, 0.f);
    for (int y = 1; y < W - 1; ++y) {
        for (int x = 1; x < W - 1; ++x) {
            const size_t pix = size_t(y) * W + x;
            if (zbuf[pix] == NoDepth)
                continue;

            const float z = zbuf[pix];
            for (const size_t n : { pix - 1, pix + 1, pix - W, pix + W }) {
                if (zbuf[n] == NoDepth || zbuf[n] - z > depthStep) {
                    edge[pix] = 1.f;
                    break;
                }
            }
        }
    }

    // Box filter down to final size, premultiplied alpha
    out->width = size;
    out->height = size;
    out->pixels.assign(size_t(size) * size, 0u);
    const float sampleCount = float(SuperSampling * SuperSampling);
    for (int y = 0; y < size; ++y) {
        for (int x = 0; x < size; ++x) {
            Vec3 sum;
            float coverage = 0;
            for (int sy = 0; sy < SuperSampling; ++sy) {
                for (int sx = 0; sx < SuperSampling; ++sx) {
                    const size_t pix = size_t(y * SuperSampling + sy) * W + (x * SuperSampling + sx);
                    if (zbuf[pix] == NoDepth)
                        continue;

                    sum = sum + color[pix] * (1.f - 0.55f * edge[pix]);
                    coverage += 1.f;
                }
            }

            if (coverage == 0)
                continue;

            const float alpha = coverage / sampleCount;
            sum = sum * (1.f / sampleCount); // Already premultiplied by coverage
            out->pixels[size_t(y) * size + x] =
                (uint32_t(toByte(alpha)) << 24) | (uint32_t(toByte(sum.x)) << 16)
                | (uint32_t(toByte(sum.y)) << 8) | uint32_t(toByte(sum.z));
        }
    }

    return true;
}

std::string toLower(std::string str)
{
    std::transform(str.begin(), str.end(), str.begin(), [](unsigned char c) { return char(std::tolower(c)); });
    return str;
}

} // namespace

ThumbFormat thumbFormatFromHeader(const char* data, size_t len)
{
    const std::string head(data, std::min<size_t>(len, 512));
    if (head.find("ISO-10303-21") != std::string::npos)
        return ThumbFormat::Step;

    // IGES start section: 'S' in column 73 then the sequence number(digits) up to column 80
    if (head.size() >= 80 && head[72] == 'S') {
        bool isSeqNumber = std::isdigit(static_cast<unsigned char>(head[79])) != 0;
        for (size_t i = 73; i < 80 && isSeqNumber; ++i)
            isSeqNumber = head[i] == ' ' || std::isdigit(static_cast<unsigned char>(head[i]));

        if (isSeqNumber)
            return ThumbFormat::Iges;
    }

    if (head.size() >= 84) // ASCII("solid ...") or binary STL
        return ThumbFormat::Stl;

    return ThumbFormat::Unknown;
}

ThumbFormat thumbFormatFromPath(const std::string& utf8Path)
{
    const size_t dot = utf8Path.find_last_of('.');
    const std::string ext = dot != std::string::npos ? toLower(utf8Path.substr(dot + 1)) : std::string();
    if (ext == "step" || ext == "stp")
        return ThumbFormat::Step;

    if (ext == "iges" || ext == "igs")
        return ThumbFormat::Iges;

    if (ext == "stl")
        return ThumbFormat::Stl;

    std::ifstream file(utf8Path, std::ios::binary);
    char buffer[512] = {};
    file.read(buffer, sizeof(buffer));
    return thumbFormatFromHeader(buffer, size_t(file.gcount()));
}

const char* thumbFormatExtension(ThumbFormat format)
{
    switch (format) {
    case ThumbFormat::Step: return ".step";
    case ThumbFormat::Iges: return ".iges";
    case ThumbFormat::Stl: return ".stl";
    default: return ".bin";
    }
}

bool renderThumbnail(const std::string& utf8Path, ThumbFormat format, int size, double timeoutSeconds, ThumbImage* out)
{
    if (format == ThumbFormat::Unknown || size <= 0 || !out)
        return false;

    const auto deadline =
        Clock::now() + std::chrono::milliseconds(static_cast<long long>(timeoutSeconds * 1000));
    try {
        Handle(DeadlineProgress) progress = new DeadlineProgress(deadline);
        Mesh mesh;
        if (!loadMesh(utf8Path, format, progress->Start(), &mesh))
            return false;

        return rasterize(mesh, std::min(size, 1024), deadline, out);
    }
    catch (const Standard_Failure&) {
        return false;
    }
    catch (...) {
        return false;
    }
}

} // namespace Kobi3D
