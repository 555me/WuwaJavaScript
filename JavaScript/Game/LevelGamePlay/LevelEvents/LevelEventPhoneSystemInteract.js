"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventPhoneSystemInteract = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager"),
    UiLayerType_1 = require("../../Ui/Define/UiLayerType"),
    UiManager_1 = require("../../Ui/UiManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventPhoneSystemInteract extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, a) {
        var n;
        "OpenPhoneMessageBoard" !== e.InteractType.Type && "FlowOpenPhoneMessage" !== e.InteractType.Type || ((
            n = this.qUp(e)) ? "OpenPhoneMessageBoard" === e.InteractType.Type ? (9 === a?.Type ?
            UiManager_1.UiManager.OpenViewWithLayer("PhoneMsgPanelViewBig", UiLayerType_1.ELayerType
                .Pop, n) : UiManager_1.UiManager.OpenView("PhoneMsgPanelViewBig", n), this
            .FinishExecute(!0)) : "FlowOpenPhoneMessage" === e.InteractType.Type && (e = {
            ShortMessage: n,
            NeedShowTips: !1,
            NeedForceReadAllMsg: !0,
            OpenWay: 6,
            ViewType: 2
        }, 9 === a?.Type ? UiManager_1.UiManager.OpenViewWithLayer("PhoneMsgPanelViewSmall",
            UiLayerType_1.ELayerType.Pop, e) : UiManager_1.UiManager.OpenView(
            "PhoneMsgPanelViewSmall", e), this.FinishExecute(!0)) : this.FinishExecute(!1))
    }
    qUp(e) {
        if ("OpenPhoneMessageBoard" === e.InteractType.Type || "FlowOpenPhoneMessage" === e.InteractType.Type)
            return (e = e.InteractType.PhoneBoardType.MessageBoardConfig.PhoneMessageId) && ConfigManager_1
                .ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(e) || void 0
    }
}
exports.LevelEventPhoneSystemInteract = LevelEventPhoneSystemInteract;
//# sourceMappingURL=LevelEventPhoneSystemInteract.js.map
