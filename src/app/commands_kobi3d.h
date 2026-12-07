/****************************************************************************
** Kobi3D specific commands
** Copyright (c) 2026, Hidroteknik
** SPDX-License-Identifier: BSD-2-Clause
****************************************************************************/

#pragma once

#include "commands_display.h"

namespace Mayo {

// Shadows cast by the model(shadow mapping), on by default, choice remembered
class CommandToggleShadows : public BaseCommandDisplay {
public:
    explicit CommandToggleShadows(IAppContext* context);
    void execute() override;

    static constexpr std::string_view Name = "kobi3d-toggle-shadows";

private:
    void applyToCurrentDocument();
};

} // namespace Mayo
