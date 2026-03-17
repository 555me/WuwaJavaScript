"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueActivityView = void 0;
const UE = require("ue"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ItemDefines_1 = require("../../Item/Data/ItemDefines"),
    PowerController_1 = require("../../Power/PowerController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    WeekyRogueScoreItem_1 = require("../Components/WeekyRogueScoreItem"),
    WeeklyRogueController_1 = require("../WeeklyRogueController");
class WeeklyRogueActivityView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.lqe = void 0, this.eel = void 0, this.ZAt = void 0, this.j3 = void 0, this.eHu = 0, this.JZd = () => {
            this.eel?.RefreshScore()
        }, this.oEc = () => {
            var e = () => {
                    this.CloseMe()
                },
                t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(278);
            t.FunctionMap.set(1, e), t.FunctionMap.set(0, e), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
        }, this.Qho = () => {
            var e, t;
            ModelManager_1.ModelManager.WeeklyRogueModel.HasLastInfo() ? (e = this.ActivityBaseData.LastInstInfo, (t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(135)).IsEscViewTriggerCallBack = !1, t.SetTextArgs(e.iqs.toString(), e.rqs.toString()), t.FunctionMap.set(1, () => {
                WeeklyRogueController_1.WeeklyRogueController.Instance.InstanceSettleRequest(e => {
                    e && this.ZGe()
                })
            }), t.FunctionMap.set(2, () => {
                ControllerHolder_1.ControllerHolder.RoleController.IsInRoleTrial() ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TrialRoleDungeonsLimit") : WeeklyRogueController_1.WeeklyRogueController.Instance.RogueWeeklyStartRequest([])
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : UiManager_1.UiManager.OpenView("WeeklyRogueRoleSelectView", void 0, (e, t) => {
                e && UiManager_1.UiManager.IsViewShow("WeeklyRogueActivityView") && UiManager_1.UiManager.GetViewByName("WeeklyRogueActivityView")?.AddChildViewById(t)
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
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UITexture],
            [8, UE.UIText],
            [9, UE.UIText],
            [10, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e, t, i = ModelManager_1.ModelManager.WeeklyRogueModel?.ActivityDataNew;
        i && (this.ActivityBaseData = i, this.eHu = i.CycleId, this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.eel = new WeekyRogueScoreItem_1.WeeklyRogueScoreItem, this.AddChild(this.eel), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.lqe.SetHelpCallBack(this.SY_), i = this.ActivityBaseData.GetCycleConfig(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.CycleName), this.GetText(8).SetText(this.ActivityBaseData.GetCycleBlackFlowerCost().toString()), this.GetText(1).SetText(this.ActivityBaseData.GetTitle()), this.ZAt = new ButtonItem_1.ButtonItem, this.ZAt.SetFunction(this.Qho), e = this.ActivityBaseData.FreeCount, t = this.ActivityBaseData.FreeCountMax, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "Text_WeeklyRogue_FreeTime"), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "Text_WeeklyRogue_FreeTime_Num", e, t), await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.eel.CreateByActorAsync(this.GetItem(6).GetOwner()), this.ZAt.CreateThenShowByActorAsync(this.GetItem(5).GetOwner()), this.SetTextureAsync(i.ViewBackground, this.GetTexture(7)), WeeklyRogueController_1.WeeklyRogueController.Instance?.RogueWeeklyLastInfoRequest()]), await this.lqe.SetCurrencyItemList([ItemDefines_1.EItemId.Power]), this.lqe.SetCurrencyItemBtnFunction(ItemDefines_1.EItemId.Power, () => {
            PowerController_1.PowerController.OpenPowerView()
        }))
    }
    OnStart() {
        var e = this.ActivityBaseData.GetCycleConfig(),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), e.BuffDesc, ...e.BuffDescParam), this.ActivityBaseData.SaveFirstCheckRedDotState(), this.ActivityBaseData.RedPointShowState ?? !1);
        ModelManager_1.ModelManager.AdventureGuideModel?.ReportPeriodicActivityRedClear(29, e)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeeklyRogueCycleRefresh, this.oEc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeeklyRogueRefreshScoreRedDot, this.JZd)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeeklyRogueCycleRefresh, this.oEc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeeklyRogueRefreshScoreRedDot, this.JZd)
    }
    OnBeforeShow() {
        ControllerHolder_1.ControllerHolder.SplashScreenController.FinishCurTask(), this.eHu !== this.ActivityBaseData.CycleId && this.oEc(), this.u3e(), this.tGo(), this.ZGe()
    }
    OnBeforeHide() {
        this.cG(), ModelManager_1.ModelManager.WeeklyRogueModel.IsOpenedViewByWorld = !1
    }
    u3e() {
        var e = this.ActivityBaseData.GetCycleCountDownData();
        this.GetText(3).SetText(e.CountDownText)
    }
    tGo() {
        this.j3 && (TimerSystem_1.GameplayTimerSystem.Remove(this.j3), this.j3 = void 0), this.j3 = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.u3e()
        }, CommonDefine_1.MILLIONSECOND_PER_SECOND)
    }
    cG() {
        this.j3 && (TimerSystem_1.GameplayTimerSystem.Remove(this.j3), this.j3 = void 0)
    }
    ZGe() {
        ModelManager_1.ModelManager.WeeklyRogueModel.HasLastInfo() ? this.ZAt.SetLocalTextNew("WeRougeHomePageButtonTextContinue") : this.ZAt.SetLocalTextNew("WeRougeHomePageButtonTextStart")
    }
}
exports.WeeklyRogueActivityView = WeeklyRogueActivityView;
//# sourceMappingURL=WeeklyRogueActivityView.js.map