"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkillInputView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    RoleSkillInputPanel_1 = require("./RoleSkillInputPanel"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    LogReportController_1 = require("../../LogReport/LogReportController");
class RoleSkillInputView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Dmo = void 0, this.lqe = void 0, this.pFe = () => {
            UiManager_1.UiManager.CloseView("RoleSkillInputView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam,
            i = (this.Dmo = new RoleSkillInputPanel_1.RoleSkillInputPanel, this.GetItem(1)
                .GetOwner()),
            i = (await this.Dmo.CreateThenShowByActorAsync(i), await this.Dmo.RefreshUiAsync(e.GetRoleId(), e
                    .IsTrialRole(), !0), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)),
                this.lqe.SetCloseCallBack(this.pFe), new LogReportDefine_1.RoleSkillInputLogEvent);
        LogReportController_1.LogReportController.LogReport(i)
    }
}
exports.RoleSkillInputView = RoleSkillInputView;
//# sourceMappingURL=RoleSkillInputView.js.map
