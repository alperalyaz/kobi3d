/****************************************************************************
** Kobi3D specific commands
** Copyright (c) 2026, Hidroteknik
** SPDX-License-Identifier: BSD-2-Clause
****************************************************************************/

#include "commands_kobi3d.h"

#include "../gui/gui_document.h"

#include <QtCore/QSettings>

namespace Mayo {

void kobi3dSetShadows(const OccHandle<V3d_View>& view, bool on); // gui/view_cube_labels_kobi3d.cpp

namespace {
const char settingsKeyShadows[] = "kobi3d/shadows";
}

CommandToggleShadows::CommandToggleShadows(IAppContext* context)
    : BaseCommandDisplay(context)
{
    auto action = this->createAction();
    action->setText(Command::tr("Shadows"));
    action->setToolTip(Command::tr("Show/Hide shadows cast by the model"));
    action->setCheckable(true);
    action->setChecked(QSettings().value(settingsKeyShadows, true).toBool());
    QObject::connect(
        context, &IAppContext::currentDocumentChanged,
        this, &CommandToggleShadows::applyToCurrentDocument
    );
}

void CommandToggleShadows::execute()
{
    QSettings().setValue(settingsKeyShadows, this->action()->isChecked());
    this->applyToCurrentDocument();
}

void CommandToggleShadows::applyToCurrentDocument()
{
    GuiDocument* guiDoc = this->currentGuiDocument();
    if (guiDoc) {
        kobi3dSetShadows(guiDoc->v3dView(), this->action()->isChecked());
        guiDoc->graphicsView().redraw();
    }
}

} // namespace Mayo
