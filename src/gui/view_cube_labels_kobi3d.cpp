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

#include <AIS_TextLabel.hxx>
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

// Discreet "Hidroteknik" text in the lower right corner, drawn behind the 3D model
Handle(AIS_InteractiveObject) kobi3dCreateWatermark(double devicePixelRatio)
{
    Handle(AIS_TextLabel) label = new AIS_TextLabel;
    label->SetText("Hidroteknik");
    label->SetPosition(gp_Pnt(0, 0, 0));
    label->SetHJustification(Graphic3d_HTA_RIGHT);
    label->SetVJustification(Graphic3d_VTA_BOTTOM);
    label->SetHeight(std::round(30 * devicePixelRatio));
    label->SetFont(Font_NOF_SANS_SERIF);
    label->SetFontAspect(Font_FA_Bold);
    label->SetColor(Quantity_Color(0.60, 0.62, 0.66, Quantity_TOC_RGB)); // Slightly darker than the background
    const int margin = int(std::lround(24 * devicePixelRatio));
    label->SetTransformPersistence(
        new Graphic3d_TransformPers(Graphic3d_TMF_2d, Aspect_TOTP_RIGHT_LOWER, Graphic3d_Vec2i(margin, margin))
    );
    label->SetZLayer(Graphic3d_ZLayerId_BotOSD);
    label->SetInfiniteState(true);
    return label;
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
