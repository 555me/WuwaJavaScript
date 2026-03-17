"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchLevelSelectView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    HelpController_1 = require("../../../Help/HelpController"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    DropCatchActivityController_1 = require("./DropCatchActivityController"),
    DropCatchGameplayRoleView_1 = require("./Gameplay/Views/DropCatchGameplayRoleView"),
    DropCatchLevelItem_1 = require("./Item/DropCatchLevelItem"),
    DropCatchRewardPreviewItem_1 = require("./Item/DropCatchRewardPreviewItem");
class DropCatchLevelSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.lqe = void 0, this.SUl = void 0, this.QeC = void 0, this.XeC = 0, this.YeC = 0, this.dQa = [], this.iEC = void 0, this.$pt = void 0, this.DKg = void 0, this.JeC = () => {
            this.Data?.CheckIfClose() ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ErrorCode_ErrCoinCatchNotOpen") : ModelManager_1.ModelManager.GameModeModel.IsMulti ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Trapdefence_NoOlineTpye") : ControllerHolder_1.ControllerHolder.DropCatchGameplayController.StartGameplay(this.XeC)
        }, this.zeC = () => {
            var e = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayById(this.XeC);
            e && (e = {
                OpenRoleConfigId: e.RoleId
            }, UiManager_1.UiManager.OpenView("DropCatchRoleDetailView", e))
        }, this.ZeC = () => {
            this.etC(), this.KeC(this.XeC)
        }, this.j1a = () => {
            var e = new DropCatchLevelItem_1.DropCatchLevelItem;
            return e.SetClickCallback(this.bPd), e
        }, this.ttC = () => {
            var e = new DropCatchRewardPreviewItem_1.DropCatchRewardPreviewItem;
            return e.SetClickCallback(this.itC), e
        }, this.D3e = () => {
            var e = this.Data?.GetHelpId();
            HelpController_1.HelpController.OpenHelpById(e)
        }, this.itC = () => {
            this.Data?.CheckIfClose() ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ErrorCode_ErrCoinCatchNotOpen") : DropCatchActivityController_1.DropCatchActivityController.RequestLevelReward(this.XeC)
        }, this.bPd = (e, t) => {
            this.XeC = e, this.YeC = t, this.SUl?.SelectGridProxy(this.YeC);
            e = this.SUl?.GetItemByIndex(this.YeC);
            e && this.SUl?.LateScrollTo(e), this.KeC(this.XeC), this.$pt.PlayOrReplaySequenceByName("Switch"), this.Hdo()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem],
            [5, UE.UIArtText],
            [6, UE.UIText],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UITexture],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIText],
            [16, UE.UIItem],
            [17, UE.UIScrollViewWithScrollbarComponent],
            [18, UE.SpineSkeletonAnimationComponent],
            [19, UE.UIItem],
            [20, UE.UITexture],
            [21, UE.UIText]
        ], this.BtnBindInfo = [
            [7, this.JeC],
            [9, this.zeC]
        ]
    }
    async OnBeforeStartAsync() {
        this.DKg = new DropCatchGameplayRoleView_1.DropCatchGameplayRoleView, await this.DKg.CreateThenShowByActorAsync(this.GetItem(19).GetOwner())
    }
    OnStart() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.zDn(), this.SUl = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(17), this.j1a), this.QeC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), this.ttC), this.GetSpine(18).SetAnimation(0, "idle_L", !0)
    }
    OnBeforeShow() {
        this.Data = ModelManager_1.ModelManager.ActivityModel.GetActivityById(DropCatchActivityController_1.DropCatchActivityController.ActivityId), this.lqe?.SetTitle(this.Data?.GetTitle()), this.XeC = this.Data?.GetDefaultOpenCfgId(), this.etC(), this.ZeC(), this.Hdo()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DropCatchActivityRewardUpdate, this.ZeC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityCrossDayRefresh, this.ZeC)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DropCatchActivityRewardUpdate, this.ZeC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityCrossDayRefresh, this.ZeC)
    }
    OnBeforeHide() {
        this.rEC()
    }
    async Hdo() {
        var e;
        this.DKg && (e = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayById(this.XeC)) && (e = {
            RoleId: e.RoleId
        }, this.DKg.OpenParam = e, await this.DKg.RefreshSpine(), this.DKg.PlayAnimation("idle_bowl_R"))
    }
    zDn() {
        var e = this.GetItem(0);
        e && (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(e), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.lqe?.SetHelpCallBack(this.D3e))
    }
    etC() {
        var e = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayByActivityId(this.Data.Id);
        if (e && e.length) {
            this.dQa.length = 0;
            for (let t = this.YeC = 0; t < e.length; t++) {
                var i = e[t],
                    r = this.Data?.GetLevelData(i.Id);
                if (r) {
                    let e = 0;
                    r.IsAllRewarded ? e = 2 : r.IsUnlock && (!(0 < t) || (s = this.Data.GetLastLevelData(i.Id)) && s.HasAnyStar) && (e = 1);
                    var s = {
                        CfgId: i.Id,
                        HasRedPoint: r.CanReceiveReward,
                        State: e
                    };
                    this.XeC === i.Id && (this.YeC = t), this.dQa.push(s)
                }
            }
            this.SUl?.RefreshByData(this.dQa, () => {
                this.SUl?.SelectGridProxy(this.YeC);
                var e = this.SUl?.GetItemByIndex(this.YeC);
                e && this.SUl?.LateScrollTo(e)
            })
        }
    }
    KeC(e) {
        this.rtC(), this.WeC(e)
    }
    otC() {
        if (this.dQa && this.YeC < this.dQa.length) return this.dQa[this.YeC]
    }
    rtC() {
        this.rEC();
        var e, t, i, r = this.otC();
        r && (e = this.Data?.GetLevelData(r.CfgId)) && (this.GetArtText(5).SetText(e.HighestScore.toString().padStart(5, "0")), e = 0 === r.State, t = 1 === r.State, i = 2 === r.State, this.GetItem(14).SetUIActive(t || i), this.GetItem(16).SetUIActive(e), this.GetItem(11).SetUIActive(!e), this.GetItem(8).SetUIActive(e), this.GetItem(10).SetUIActive(e), this.GetButton(7).RootUIComp.SetUIActive(!e), t = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayById(r.CfgId), e && this.oEC(r.CfgId), t) && (i = DropCatchActivityController_1.DropCatchActivityController.IsNewRoleClicked(t.RoleId), this.GetItem(13).SetUIActive(!e && i), this.GetText(15).ShowTextNew(t.Desc), r = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRoleById(t.RoleId)) && (e ? this.GetText(6).ShowTextNew("CoinCatch_Character_UnlockName") : this.GetText(6).ShowTextNew(r.Name), this.SetTextureByPath(r.RoleTexturePath, this.GetTexture(12)), this.SetTextureByPath(r.SilhouettePath, this.GetTexture(20)))
    }
    WeC(e) {
        var t = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayById(e);
        if (t) {
            var i = this.Data?.GetLevelData(e);
            if (i) {
                var r = [];
                for (let e = 0; e < t.RewardIds.length; e++) {
                    var s = t.RewardIds[e],
                        s = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRewardById(s);
                    if (!s) return;
                    r.push({
                        CfgId: s.Id,
                        State: i.GetTargetStarState(e),
                        IsLast: e === t.RewardIds.length - 1
                    })
                }
                this.QeC?.RefreshByData(r)
            }
        }
    }
    oEC(e) {
        var t, i = this.Data?.GetLevelData(e);
        i && (t = TimeUtil_1.TimeUtil.GetServerTime(), i = i.UnlockTime - t, this.FEC(e), 0 < i) && (this.iEC = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.FEC(e)
        }, 1e3))
    }
    FEC(e) {
        e = this.Data.GetLevelUnlockHintText(e);
        e && this.GetText(21).SetText(e)
    }
    rEC() {
        TimerSystem_1.GameplayTimerSystem.Has(this.iEC) && TimerSystem_1.GameplayTimerSystem.Remove(this.iEC), this.iEC = void 0
    }
}
exports.DropCatchLevelSelectView = DropCatchLevelSelectView;
//# sourceMappingURL=DropCatchLevelSelectView.js.map