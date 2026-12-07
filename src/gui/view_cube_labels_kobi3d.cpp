/****************************************************************************
** Kobi3D: translatable labels for the 3D view cube(Front, Back, ...)
** Copyright (c) 2026, Hidroteknik
** SPDX-License-Identifier: BSD-2-Clause
****************************************************************************/

#include "../base/text_id.h"

#include <Standard_Version.hxx>
#if OCC_VERSION_HEX >= 0x070400
#  include <AIS_ViewCube.hxx>
#endif

#include <AIS_InteractiveObject.hxx>
#include <Graphic3d_ArrayOfTriangles.hxx>
#include <Graphic3d_AspectFillArea3d.hxx>
#include <Graphic3d_Group.hxx>
#include <Graphic3d_Texture2Dmanual.hxx>
#include <Graphic3d_TextureParams.hxx>
#include <Graphic3d_TextureSet.hxx>
#include <Image_PixMap.hxx>
#include <Prs3d_Presentation.hxx>
#include <SelectMgr_Selection.hxx>
#include <algorithm>
#include <Graphic3d_TransformPers.hxx>
#include <Graphic3d_ZLayerId.hxx>
#include <Font_FontAspect.hxx>
#include <Font_NameOfFont.hxx>

#include <Graphic3d_CLight.hxx>
#include <V3d_View.hxx>
#include <V3d_Viewer.hxx>

#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <string>

namespace Mayo {

struct ViewCubeLabels {
    MAYO_DECLARE_TEXT_ID_FUNCTIONS(Mayo::ViewCube)
public:
#if OCC_VERSION_HEX >= 0x070400
    static void apply(AIS_ViewCube* viewCube)
    {
        auto fnSet = [=](V3d_TypeOfOrientation side, std::string_view text) {
            viewCube->SetBoxSideLabel(side, TCollection_AsciiString(std::string(textIdTr(text)).c_str()));
        };
        fnSet(V3d_TypeOfOrientation_Zup_Front, "FRONT");
        fnSet(V3d_TypeOfOrientation_Zup_Back, "BACK");
        fnSet(V3d_TypeOfOrientation_Zup_Top, "TOP");
        fnSet(V3d_TypeOfOrientation_Zup_Bottom, "BOTTOM");
        fnSet(V3d_TypeOfOrientation_Zup_Left, "LEFT");
        fnSet(V3d_TypeOfOrientation_Zup_Right, "RIGHT");
    }
#endif
};

#if OCC_VERSION_HEX >= 0x070400
void kobi3dApplyViewCubeLabels(AIS_ViewCube* viewCube)
{
    ViewCubeLabels::apply(viewCube);
}
#endif

// Kobi3D: faint Hidroteknik logo at the bottom center of the 3D view, always behind the model.
// The image is given by the application(Qt side) with kobi3dSetWatermarkImage()
namespace {

constexpr double watermarkOpacity = 0.13;

Handle(Image_PixMap)& watermarkImage()
{
    static Handle(Image_PixMap) img;
    return img;
}

class WatermarkTexture : public Graphic3d_Texture2Dmanual {
public:
    explicit WatermarkTexture(const Handle(Image_PixMap)& img) : Graphic3d_Texture2Dmanual(img) {
        myParams->SetModulate(false);
        myParams->SetRepeat(false);
        myParams->SetFilter(Graphic3d_TOTF_NEAREST);
    }
};

class Watermark : public AIS_InteractiveObject {
public:
    Watermark(const Handle(Image_PixMap)& img, double widthPx)
        : m_img(img), m_width(widthPx)
    {
        m_height = widthPx * img->SizeY() / double(std::max<size_t>(1, img->SizeX()));
    }

    void Compute(const Handle(PrsMgr_PresentationManager)&, const Handle(Prs3d_Presentation)& prs, const Standard_Integer) override
    {
        Handle(Graphic3d_ArrayOfTriangles) tris = new Graphic3d_ArrayOfTriangles(4, 6, Graphic3d_ArrayFlags_VertexTexel);
        const float w2 = float(m_width / 2.), h2 = float(m_height / 2.);
        tris->AddVertex(gp_Pnt(-w2, -h2, 0), gp_Pnt2d(0, 0));
        tris->AddVertex(gp_Pnt(w2, -h2, 0), gp_Pnt2d(1, 0));
        tris->AddVertex(gp_Pnt(w2, h2, 0), gp_Pnt2d(1, 1));
        tris->AddVertex(gp_Pnt(-w2, h2, 0), gp_Pnt2d(0, 1));
        tris->AddEdges(1, 2, 3);
        tris->AddEdges(1, 3, 4);

        Handle(Graphic3d_AspectFillArea3d) aspect = new Graphic3d_AspectFillArea3d();
        aspect->SetInteriorStyle(Aspect_IS_SOLID);
        aspect->SetInteriorColor(Quantity_NOC_WHITE);
        aspect->SetShadingModel(Graphic3d_TypeOfShadingModel_Unlit);
        aspect->SetAlphaMode(Graphic3d_AlphaMode_Mask, 0.5f); // Alpha test: opaque pass, drawn before the model, never over it
        aspect->SetTextureSet(new Graphic3d_TextureSet(new WatermarkTexture(m_img)));
        aspect->SetTextureMapOn(true);
        aspect->SetFaceCulling(Graphic3d_TypeOfBackfacingModel_DoubleSided);
        Handle(Graphic3d_Group) group = prs->NewGroup();
        group->SetGroupPrimitivesAspect(aspect);
        group->AddPrimitiveArray(tris);
    }

    void ComputeSelection(const Handle(SelectMgr_Selection)&, const Standard_Integer) override {}

private:
    Handle(Image_PixMap) m_img;
    double m_width = 0;
    double m_height = 0;
};

} // namespace

void kobi3dSetWatermarkImage(const Handle(Image_PixMap)& img)
{
    watermarkImage() = img;
}

// Logo centered in the view(80% of its width, at most 60% of its height), pre-blended with the
// background gradient so it is an opaque image: opaque objects of the bottom layer are drawn
// before the model, so the logo can never appear over the model
Handle(AIS_InteractiveObject) kobi3dCreateWatermark(
        int viewWidth, int viewHeight, const Quantity_Color& colorTop, const Quantity_Color& colorBottom)
{
    if (viewWidth <= 0 || viewHeight <= 0)
        return {};

    const Handle(Image_PixMap)& logo = watermarkImage();
    if (logo.IsNull() || logo->IsEmpty())
        return {};

    const double aspect = logo->SizeX() / double(logo->SizeY());
    const int w = int(std::min(0.8 * viewWidth, 0.6 * viewHeight * aspect));
    const int h = int(w / aspect);
    const int y0 = (viewHeight - h) / 2;
    if (w < 4 || h < 4)
        return {};

    Handle(Image_PixMap) bkg = new Image_PixMap;
    if (!bkg->InitZero(Image_Format_RGBA, w, h))
        return {};

    Standard_Real r1, g1, b1, r2, g2, b2;
    colorTop.Values(r1, g1, b1, Quantity_TOC_sRGB);
    colorBottom.Values(r2, g2, b2, Quantity_TOC_sRGB);
    const NCollection_Vec3<float> top{ float(r1), float(g1), float(b1) };
    const NCollection_Vec3<float> bottom{ float(r2), float(g2), float(b2) };
    for (int y = 0; y < h; ++y) {
        const float t = viewHeight > 1 ? (y0 + y) / float(viewHeight - 1) : 0.f;
        const NCollection_Vec3<float> c = top * (1.f - t) + bottom * t;
        Standard_Byte* row = bkg->ChangeRow(y);
        for (int x = 0; x < w; ++x) {
            row[4 * x + 0] = Standard_Byte(c.r() * 255.f + 0.5f);
            row[4 * x + 1] = Standard_Byte(c.g() * 255.f + 0.5f);
            row[4 * x + 2] = Standard_Byte(c.b() * 255.f + 0.5f);
            row[4 * x + 3] = 0;
        }
    }

    {
        const int x0 = 0;
        for (int y = 0; y < h; ++y) {
            // Bilinear sampling of the logo
            const double sy = std::max(0., (y + 0.5) * logo->SizeY() / double(h) - 0.5);
            const size_t iy = std::min<size_t>(size_t(sy), logo->SizeY() - 1);
            const size_t iy1 = std::min<size_t>(iy + 1, logo->SizeY() - 1);
            const double fy = sy - iy;
            Standard_Byte* row = bkg->ChangeRow(y);
            for (int x = 0; x < w; ++x) {
                const double sx = std::max(0., (x + 0.5) * logo->SizeX() / double(w) - 0.5);
                const size_t ix = std::min<size_t>(size_t(sx), logo->SizeX() - 1);
                const size_t ix1 = std::min<size_t>(ix + 1, logo->SizeX() - 1);
                const double fx = sx - ix;
                auto fnPx = [&](size_t px, size_t py, int c) { return double(logo->Value<Image_ColorRGBA>(py, px).v[c]); };
                double rgba[4];
                for (int c = 0; c < 4; ++c) {
                    rgba[c] = (fnPx(ix, iy, c) * (1 - fx) + fnPx(ix1, iy, c) * fx) * (1 - fy)
                              + (fnPx(ix, iy1, c) * (1 - fx) + fnPx(ix1, iy1, c) * fx) * fy;
                }

                // Outside the letters: fully transparent(discarded by alpha masking)
                const double a = rgba[3] / 255.;
                Standard_Byte* dst = row + 4 * (x0 + x);
                for (int c = 0; c < 3; ++c)
                    dst[c] = Standard_Byte(dst[c] * (1 - a * watermarkOpacity) + rgba[c] * a * watermarkOpacity + 0.5);

                dst[3] = a > 0.25 ? 255 : 0;
            }
        }
    }

    Handle(Watermark) obj = new Watermark(bkg, w);
    obj->SetTransformPersistence(new Graphic3d_TransformPers(Graphic3d_TMF_2d, Aspect_TOTP_CENTER));
    obj->SetZLayer(Graphic3d_ZLayerId_BotOSD);
    obj->SetInfiniteState(true);
    obj->SetAutoHilight(false);
    return obj;
}

// Shadow mapping(OpenCascade >= 7.6): the headlight is tilted so it comes from the upper left of
// the camera, otherwise shadows would fall exactly behind the model and stay invisible
void kobi3dSetShadows(const Handle(V3d_View)& view, bool on)
{
#if OCC_VERSION_HEX >= 0x070600
    if (view.IsNull())
        return;

    const Handle(V3d_Viewer)& viewer = view->Viewer();
    for (V3d_ListOfLightIterator it(viewer->DefinedLightIterator()); it.More(); it.Next()) {
        const Handle(Graphic3d_CLight)& light = it.Value();
        if (light->Type() != Graphic3d_TypeOfLightSource_Directional)
            continue;

        light->SetDirection(on ? gp_Dir(0.35, -0.55, -1.) : gp_Dir(0., 0., -1.));
        light->SetCastShadows(on);
    }

    Graphic3d_RenderingParams& params = view->ChangeRenderingParams();
    params.ShadowMapResolution = 2048;
    params.ShadowMapBias = 0.004f;
    if (on)
        view->SetShadingModel(Graphic3d_TypeOfShadingModel_Phong);

    viewer->UpdateLights();
#else
    (void)view;
    (void)on;
#endif
}

} // namespace Mayo
