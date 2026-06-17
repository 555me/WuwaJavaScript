"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HelpController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    HelpStylizeDefine_1 = require("./Stylize/HelpStylizeDefine");
class HelpController extends UiControllerBase_1.UiControllerBase {
    static OnInit() {
        return UE.UIExtendButtonComponent.SetDelegateForHelpClick((0, puerts_1.toManualReleaseDelegate)(
            HelpController._ti)), !0
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CsNotifyOpenHelpView, this.nAm)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsNotifyOpenHelpView, this.nAm)
    }
    static OpenHelpById(e) {
        var r = ConfigManager_1.ConfigManager.HelpConfig.GetHelpContentInfoByGroupId(e);
        if (void 0 !== r && 0 !== r.length) {
            this.HelpGroupId = e;
            var t = r[0].Style;
            switch (r[0].Type) {
                case 0:
                    UiManager_1.UiManager.OpenView(HelpStylizeDefine_1.helpPopUpViewStylizeMap[t], this
                        .HelpGroupId, this.uti);
                    break;
                case 1:
                    UiManager_1.UiManager.OpenView("HelpGuideView", this.HelpGroupId, this.uti)
            }
        }
    }
    static OnClear() {
        return (0, puerts_1.releaseManualReleaseDelegate)(HelpController._ti), !0
    }
}
exports.HelpController = HelpController, (_a = HelpController)
    .HelpGroupId = void 0, HelpController._ti = e => {
        HelpController.OpenHelpById(e)
    }, HelpController.uti = e => {
        e && (_a.HelpGroupId = void 0)
    }, HelpController.nAm = e => {
        _a.OpenHelpById(e)
    };
//# sourceMappingURL=HelpController.js.map
