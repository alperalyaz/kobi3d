/****************************************************************************
** Copyright (c) 2016, Fougue SAS <https://www.fougue.pro>
** SPDX-License-Identifier: BSD-2-Clause
****************************************************************************/

#include "dialog_about.h"

#include "ui_dialog_about.h"
#include "../qtcommon/qstring_conv.h"
#include <common/mayo_version.h>

#include <Standard_Version.hxx>

namespace Mayo {

DialogAbout::DialogAbout(QWidget* parent)
    : QDialog(parent),
      m_ui(new Ui_DialogAbout)
{
    m_ui->setupUi(this);
    m_ui->label_AppByOrg->setText(QApplication::applicationName());
    this->setupKobi3dInfos(); // Kobi3D, see dialog_about_kobi3d.cpp

    // Kobi3D: only the product version(the upstream project is credited in LICENSE.txt and on GitHub)
    const QString strVersionFull = QApplication::applicationVersion();
    m_ui->label_Version->setText(m_ui->label_Version->text().arg(strVersionFull).arg(QT_POINTER_SIZE * 8));
    m_ui->label_BuildDateTime->setText(m_ui->label_BuildDateTime->text().arg(__DATE__, __TIME__));
    m_ui->label_Qt->setText(m_ui->label_Qt->text().arg(QT_VERSION_STR));
    m_ui->label_Occ->setText(m_ui->label_Occ->text().arg(OCC_VERSION_COMPLETE));
}

DialogAbout::~DialogAbout()
{
    delete m_ui;
}

void DialogAbout::addLibraryInfo(std::string_view libName, std::string_view libVersion)
{
    auto label = new QLabel(this);
    label->setText(tr("%1 %2").arg(to_QString(libName), to_QString(libVersion)));
    m_ui->layout_Infos->addWidget(label);
}

} // namespace Mayo
