/****************************************************************************
** Copyright (c) 2016, Fougue SAS <https://www.fougue.pro>
** SPDX-License-Identifier: BSD-2-Clause
****************************************************************************/

#include "widget_main_home.h"
#include "ui_widget_main_home.h"

#include "../qtcommon/filepath_conv.h"
#include "commands_file.h"

#include <QtCore/QCoreApplication>
#include <QtGui/QFont>
#include <QtGui/QPalette>
#include <QtWidgets/QLabel>

namespace Mayo {

WidgetMainHome::WidgetMainHome(QWidget* parent)
    : IWidgetMainPage(parent),
      m_ui(new Ui::WidgetMainHome)
{
    m_ui->setupUi(this);

    // Kobi3D: product name and what it does under the logo
    auto labelName = new QLabel(QStringLiteral(KOBI3D_PRODUCT_NAME), this);
    QFont fontName = labelName->font();
    fontName.setPointSizeF(fontName.pointSizeF() * 2.6);
    fontName.setBold(true);
    labelName->setFont(fontName);
    labelName->setAlignment(Qt::AlignHCenter);

    // Reuses the translated window subtitle "%1, free STEP, IGES and STL viewer"
    QString tagline = QCoreApplication::translate("Mayo::Main", "%1, free STEP, IGES and STL viewer");
    tagline.remove(QStringLiteral("%1, "));
    if (!tagline.isEmpty())
        tagline[0] = tagline.at(0).toUpper();

    auto labelTagline = new QLabel(tagline, this);
    QFont fontTagline = labelTagline->font();
    fontTagline.setPointSizeF(fontTagline.pointSizeF() * 1.25);
    labelTagline->setFont(fontTagline);
    labelTagline->setAlignment(Qt::AlignHCenter);
    QPalette paletteTagline = labelTagline->palette();
    paletteTagline.setColor(QPalette::WindowText, paletteTagline.color(QPalette::WindowText).darker(130));
    labelTagline->setPalette(paletteTagline);

    m_ui->verticalLayout_9->setContentsMargins(0, 24, 0, 0);
    m_ui->verticalLayout_9->insertSpacing(1, 8);
    m_ui->verticalLayout_9->insertWidget(2, labelName);
    m_ui->verticalLayout_9->insertWidget(3, labelTagline);
}

WidgetMainHome::~WidgetMainHome()
{
    delete m_ui;
}

void WidgetMainHome::initialize(const CommandContainer* cmdContainer)
{
    assert(cmdContainer != nullptr);
    IAppContext* appContext = cmdContainer->appContext();

    QObject::connect(
        m_ui->widget_HomeFiles, &WidgetHomeFiles::newDocumentRequested,
        cmdContainer->findCommand(CommandNewDocument::Name), &Command::execute
    );
    QObject::connect(
        m_ui->widget_HomeFiles, &WidgetHomeFiles::openDocumentsRequested,
        cmdContainer->findCommand(CommandOpenDocuments::Name), &Command::execute
    );
    QObject::connect(
        m_ui->widget_HomeFiles, &WidgetHomeFiles::recentFileOpenRequested,
        this, [=](const QFileInfo& fp) { FileCommandTools::openDocument(appContext, filepathFrom(fp)); }
    );
}

void WidgetMainHome::updatePageControlsActivation()
{
    // This page has no controls requiring dynamic activation updates
}

void WidgetMainHome::restoreUiState(const AppUiState&)
{
    // No persistent UI state for this page
}

void WidgetMainHome::saveUiState(AppUiState&)
{
    // No persistent UI state for this page
}

} // namespace Mayo
