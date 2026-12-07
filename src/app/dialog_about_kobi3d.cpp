/****************************************************************************
** Kobi3D additions to the About dialog
** Copyright (c) 2026, Hidroteknik
** SPDX-License-Identifier: BSD-2-Clause
****************************************************************************/

#include "dialog_about.h"
#include "ui_dialog_about.h"

#include <QtCore/QEvent>
#include <QtCore/QUrl>
#include <QtGui/QDesktopServices>
#include <QtGui/QPixmap>
#include <QtWidgets/QGridLayout>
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
        QString("<p>%1</p><p><b>Hidroteknik</b><br>%2<br>"
                "<a href=\"https://www.hidroteknik.com.tr\">www.hidroteknik.com.tr</a> &nbsp;|&nbsp; "
                "<a href=\"https://www.hidroteknik.si\">www.hidroteknik.si</a></p>"
                "<p>%3</p><p>%4</p>")
        .arg(tr("Free and open source 3D CAD viewer for STEP, IGES and STL files. "
                "A small contribution to the engineering ecosystem by Hidroteknik."))
        .arg(tr("Hydraulic systems and machinery design and manufacturing."))
        .arg(tr("%1 is based on <a href=\"https://github.com/fougue/mayo\">Mayo</a> by Fougue SAS "
                "(BSD-2-Clause license). Many thanks to the Mayo developers.").arg(QApplication::applicationName()))
        .arg(tr("Uses OpenCascade (LGPL-2.1 with exception) and Qt (LGPL-3.0) as dynamically linked libraries. "
                "Source code: <a href=\"https://github.com/alperalyaz/kobi3d\">github.com/alperalyaz/kobi3d</a>"));

    // Hidroteknik logo on a white card(readable with dark and light themes)
    auto logo = new QLabel(this);
    logo->setPixmap(QPixmap(":/images/hidroteknik_logo.png").scaledToHeight(48, Qt::SmoothTransformation));
    logo->setStyleSheet("QLabel { background: white; border-radius: 6px; padding: 8px; }");
    logo->setAlignment(Qt::AlignCenter);
    logo->setCursor(Qt::PointingHandCursor);
    logo->setToolTip("www.hidroteknik.com.tr");
    logo->installEventFilter(this);
    logo->setObjectName("kobi3d_hidroteknikLogo");

    auto grid = qobject_cast<QGridLayout*>(this->layout());
    if (grid) {
        // Insert before the "Close" button box, which is moved to the last row
        grid->removeWidget(m_ui->buttonBox);
        const int row = grid->rowCount();
        grid->addWidget(logo, row, 1, 1, 2, Qt::AlignLeft);
        grid->addWidget(fnLabel(html), row + 1, 1, 1, 2);
        grid->addWidget(m_ui->buttonBox, row + 2, 1, 1, 2);
    }

    this->adjustSize();
    this->setMinimumWidth(520);
}

bool DialogAbout::eventFilter(QObject* watched, QEvent* event)
{
    if (event->type() == QEvent::MouseButtonRelease && watched->objectName() == "kobi3d_hidroteknikLogo") {
        QDesktopServices::openUrl(QUrl("https://www.hidroteknik.com.tr"));
        return true;
    }

    return QDialog::eventFilter(watched, event);
}

} // namespace Mayo
