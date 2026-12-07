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

} // namespace Mayo
