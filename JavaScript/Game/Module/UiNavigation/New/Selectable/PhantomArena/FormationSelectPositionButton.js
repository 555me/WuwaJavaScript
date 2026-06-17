"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FormationSelectPositionButton = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    NavigationButton_1 = require("../NavigationButton");
class FormationSelectPositionButton extends NavigationButton_1.NavigationButton {
    OnInit() {
        super.OnInit()
    }
    NotifyFocusListener() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5,
                "FormationSelectPositionButton-NotifyFocusListener"), ControllerHolder_1.ControllerHolder
            .FormationDragController.SetGamePadSelectPosition(Number(this.ParamList[0]))
    }
}
exports.FormationSelectPositionButton = FormationSelectPositionButton;
//# sourceMappingURL=FormationSelectPositionButton.js.map
