"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueActivityView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    WeeklyRogueController_1 = require("../WeeklyRogueController");
class WeeklyRogueActivityView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.lqe = void 0, this.ZAt = void 0, this.eHu = 0,
            this.oEc = () => {
                var e = () => {
                        this.CloseMe()
                    },
                    t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(278);
                t.FunctionMap.set(1, e), t.FunctionMap.set(0, e), ControllerHolder_1.ControllerHolder
                    .ConfirmBoxController.ShowConfirmBoxNew(t)
            }, this.Qho = () => {
                var e, t;
                ModelManager_1.ModelManager.WeeklyRogueModel.HasLastInfo() ? (e = this.ActivityBaseData
                        .LastInstInfo, (t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(135))
                        .IsEscViewTriggerCallBack = !1, t.SetTextArgs(e.iqs.toString(), e.rqs.toString()), t
                        .FunctionMap.set(1, () => {
                            WeeklyRogueController_1.WeeklyRogueController.Instance.InstanceSettleRequest(
                                e => {
                                    e && this.ZGe()
                                })
                        }), t.FunctionMap.set(2, () => {
                            ControllerHolder_1.ControllerHolder.RoleController.IsInRoleTrial() ?
                                ControllerHolder_1.ControllerHolder.GenericPromptController
                                .ShowPromptByCode("TrialRoleDungeonsLimit") : WeeklyRogueController_1
                                .WeeklyRogueController.Instance.RogueWeeklyStartRequest([])
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) :
                    UiManager_1.UiManager.OpenView("WeeklyRogueRoleSelectView", void 0, (e, t) => {
                        e && UiManager_1.UiManager.IsViewShow("WeeklyRogueActivityView") && UiManager_1
                            .UiManager.GetViewByName("WeeklyRogueActivityView")
                            ?.AddChildViewById(t)
                    })
            }, this.SY_ = () => {
                var e = this.ActivityBaseData.GetCycleConfig();
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e.HelpId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e = ModelManager_1.ModelManager.WeeklyRogueModel?.ActivityDataNew;
        e && (this.ActivityBaseData = e, this.eHu = e.CycleId, this.lqe = new PopupCaptionItem_1
            .PopupCaptionItem, this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.lqe.SetHelpCallBack(this.SY_), e = this.ActivityBaseData.GetCycleConfig(), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(2), e.CycleName), this.GetText(6)
            .SetText(this.ActivityBaseData.GetCycleBlackFlowerCost()
                .toString()), this.GetText(1)
            .SetText(this.ActivityBaseData.GetTitle()), this.ZAt = new ButtonItem_1.ButtonItem, this.ZAt
            .SetFunction(this.Qho), await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner()), this.ZAt.CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner()), this.SetTextureAsync(e.ViewBackground, this.GetTexture(5)),
                WeeklyRogueController_1.WeeklyRogueController.Instance?.RogueWeeklyLastInfoRequest()
            ]))
    }
    OnStart() {
        var e = this.OpenParam,
            e = (ModelManager_1.ModelManager.WeeklyRogueModel.IsOpenedViewByWorld = 1 === e, this
                .ActivityBaseData.GetCycleConfig());
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e.BuffDesc, ...e.BuffDescParam), this
            .ActivityBaseData.SaveFirstCheckRedDotState()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeeklyRogueCycleRefresh, this.oEc)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeeklyRogueCycleRefresh, this.oEc)
    }
    OnBeforeShow() {
        this.eHu !== this.ActivityBaseData.CycleId && this.oEc(), this.ZGe()
    }
    ZGe() {
        ModelManager_1.ModelManager.WeeklyRogueModel.HasLastInfo() ? this.ZAt.SetLocalTextNew(
            "WeRougeHomePageButtonTextContinue") : this.ZAt.SetLocalTextNew(
            "WeRougeHomePageButtonTextStart")
    }
}
exports.WeeklyRogueActivityView = WeeklyRogueActivityView;
//# sourceMappingURL=WeeklyRogueActivityView.js.map
