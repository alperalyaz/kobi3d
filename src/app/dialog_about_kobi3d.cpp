/****************************************************************************
** Kobi3D additions to the About dialog
** Copyright (c) 2026, Hidroteknik
** SPDX-License-Identifier: BSD-2-Clause
****************************************************************************/

#include "dialog_about.h"
#include "ui_dialog_about.h"

#include <QtWidgets/QLabel>

namespace Mayo {

void DialogAbout::setupKobi3dInfos()
{
    auto fnLabel = [=](const QString& html) {
        auto label = new QLabel(this);
        label->setTextFormat(Qt::RichText);
        label->setWordWrap(true);
        label->setOpenExternalLinks(true);
        label->setText(html);
        return label;
    };

    const QString html =
        QString("<p>%1</p><p><b>Hidroteknik</b><br>%2<br><a href=\"https://www.hidroteknik.si\">www.hidroteknik.si</a></p>"
                "<p>%3</p><p>%4</p>")
        .arg(tr("Free and open source 3D CAD viewer for STEP, IGES and STL files. "
                "A small contribution to the engineering ecosystem by Hidroteknik."))
        .arg(tr("Hydraulic systems and machinery design and manufacturing."))
        .arg(tr("%1 is based on <a href=\"https://github.com/fougue/mayo\">Mayo</a> by Fougue SAS "
                "(BSD-2-Clause license). Many thanks to the Mayo developers.").arg(QApplication::applicationName()))
        .arg(tr("Uses OpenCascade (LGPL-2.1 with exception) and Qt (LGPL-3.0) as dynamically linked libraries. "
                "Source code: <a href=\"https://github.com/alperalyaz/kobi3d\">github.com/alperalyaz/kobi3d</a>"));

    auto grid = qobject_cast<QGridLayout*>(this->layout());
    if (grid)
        grid->addWidget(fnLabel(html), grid->rowCount(), 1, 1, 2);
    this->setMinimumWidth(520);
}

} // namespace Mayo
