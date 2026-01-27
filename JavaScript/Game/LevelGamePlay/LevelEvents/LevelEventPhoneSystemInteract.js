"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventPhoneSystemInteract = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventPhoneSystemInteract extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, a) {
        "OpenPhoneMessageBoard" === e.InteractType.Type && ((e = e.InteractType.PhoneBoardType.MessageBoardConfig.PhoneMessageId) && (e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(e)) ? (UiManager_1.UiManager.OpenView("PhoneMsgPanelViewBig", e), this.FinishExecute(!0)) : this.FinishExecute(!1))
    }
}
exports.LevelEventPhoneSystemInteract = LevelEventPhoneSystemInteract;
//# sourceMappingURL=LevelEventPhoneSystemInteract.js.map