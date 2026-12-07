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
        myParams->SetFilter(Graphic3d_TOTF_TRILINEAR);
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
        aspect->SetAlphaMode(Graphic3d_AlphaMode_Blend);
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

Handle(AIS_InteractiveObject) kobi3dCreateWatermark(double devicePixelRatio)
{
    const Handle(Image_PixMap)& img = watermarkImage();
    if (img.IsNull() || img->IsEmpty())
        return {};

    const double width = 600 * devicePixelRatio;
    Handle(Watermark) obj = new Watermark(img, width);
    // Offset is the distance from the bottom edge to the center of the logo
    const double height = width * img->SizeY() / double(std::max<size_t>(1, img->SizeX()));
    const int margin = int(std::lround(height / 2 + 36 * devicePixelRatio));
    obj->SetTransformPersistence(
        new Graphic3d_TransformPers(Graphic3d_TMF_2d, Aspect_TOTP_BOTTOM, Graphic3d_Vec2i(0, margin))
    );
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
