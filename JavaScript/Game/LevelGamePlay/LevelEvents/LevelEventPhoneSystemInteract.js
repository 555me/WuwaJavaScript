"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventPhoneSystemInteract = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager");
UiLayerType_1 = require("../../Ui/Define/UiLayerType");
UiManager_1 = require("../../Ui/UiManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventPhoneSystemInteract extends LevelGeneralBase_1.LevelEventBase
{
    ExecuteNew(e, a)
    {
        var n;
        "OpenPhoneMessageBoard" !== e.InteractType.Type && "FlowOpenPhoneMessage" !== e.InteractType.Type || ((n = this.OUp(e)) ? "OpenPhoneMessageBoard" === e.InteractType.Type ? (9 === a?.Type ? UiManager_1.UiManager.OpenViewWithLayer("PhoneMsgPanelViewBig", UiLayerType_1.ELayerType.Pop, n) : UiManager_1.UiManager.OpenView("PhoneMsgPanelViewBig", n); this.FinishExecute(!0)) : "FlowOpenPhoneMessage" === e.InteractType.Type && (e = {
            ShortMessage: n,
            NeedShowTips: !1,
            NeedForceReadAllMsg: !0,
            OpenWay: 6,
            ViewType: 2
        }; 9 === a?.Type ? UiManager_1.UiManager.OpenViewWithLayer("PhoneMsgPanelViewSmall", UiLayerType_1.ELayerType.Pop, e) : UiManager_1.UiManager.OpenView("PhoneMsgPanelViewSmall", e); this.FinishExecute(!0)) : this.FinishExecute(!1))
    }
    OUp(e)
    {
        let a;
        switch (e.InteractType.Type)
        {
            case "OpenPhoneMessageBoard":
            case "FlowOpenPhoneMessage":
                a = e.InteractType.PhoneBoardType;
                break;
            default:
                a = void 0
        }
        if (a)
        {
            var n = a.MessageBoardConfig;
            if (n)
            {
                n = n.PhoneMessageId;
                if (null != n) return ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(n)
            }
        }
    }
}
exports.LevelEventPhoneSystemInteract = LevelEventPhoneSystemInteract;
//# sourceMappingURL=LevelEventPhoneSystemInteract.js.map
