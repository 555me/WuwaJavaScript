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
        super(...arguments), this.Data = void 0, this.lqe = void 0, this.SUl = void 0, this.CtC = void 0, this.ptC = 0, this.vtC = 0, this.dQa = [], this.xBC = void 0, this.$pt = void 0, this.CQg = void 0, this.ytC = () => {
            this.Data?.CheckIfClose() ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ErrorCode_ErrCoinCatchNotOpen") : ModelManager_1.ModelManager.GameModeModel.IsMulti ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Trapdefence_NoOlineTpye") : ControllerHolder_1.ControllerHolder.DropCatchGameplayController.StartGameplay(this.ptC)
        }, this.StC = () => {
            var e = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayById(this.ptC);
            e && (e = {
                OpenRoleConfigId: e.RoleId
            }, UiManager_1.UiManager.OpenView("DropCatchRoleDetailView", e))
        }, this.MtC = () => {
            this.EtC(), this.gtC(this.ptC)
        }, this.j1a = () => {
            var e = new DropCatchLevelItem_1.DropCatchLevelItem;
            return e.SetClickCallback(this.bPd), e
        }, this.ItC = () => {
            var e = new DropCatchRewardPreviewItem_1.DropCatchRewardPreviewItem;
            return e.SetClickCallback(this.TtC), e
        }, this.D3e = () => {
            var e = this.Data?.GetHelpId();
            HelpController_1.HelpController.OpenHelpById(e)
        }, this.TtC = () => {
            this.Data?.CheckIfClose() ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ErrorCode_ErrCoinCatchNotOpen") : DropCatchActivityController_1.DropCatchActivityController.RequestLevelReward(this.ptC)
        }, this.bPd = (e, t) => {
            this.ptC = e, this.vtC = t, this.SUl?.SelectGridProxy(this.vtC);
            e = this.SUl?.GetItemByIndex(this.vtC);
            e && this.SUl?.LateScrollTo(e), this.gtC(this.ptC), this.$pt.PlayOrReplaySequenceByName("Switch"), this.Hdo()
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
            [7, this.ytC],
            [9, this.StC]
        ]
    }
    async OnBeforeStartAsync() {
        this.CQg = new DropCatchGameplayRoleView_1.DropCatchGameplayRoleView, await this.CQg.CreateThenShowByActorAsync(this.GetItem(19).GetOwner())
    }
    OnStart() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.zDn(), this.SUl = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(17), this.j1a), this.CtC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), this.ItC), this.GetSpine(18).SetAnimation(0, "idle_L", !0)
    }
    OnBeforeShow() {
        this.Data = ModelManager_1.ModelManager.ActivityModel.GetActivityById(DropCatchActivityController_1.DropCatchActivityController.ActivityId), this.lqe?.SetTitle(this.Data?.GetTitle()), this.ptC = this.Data?.GetDefaultOpenCfgId(), this.EtC(), this.MtC(), this.Hdo()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DropCatchActivityRewardUpdate, this.MtC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityCrossDayRefresh, this.MtC)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DropCatchActivityRewardUpdate, this.MtC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityCrossDayRefresh, this.MtC)
    }
    OnBeforeHide() {
        this.BBC()
    }
    async Hdo() {
        var e;
        this.CQg && (e = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayById(this.ptC)) && (e = {
            RoleId: e.RoleId
        }, this.CQg.OpenParam = e, await this.CQg.RefreshSpine(), this.CQg.PlayAnimation("idle_bowl_R"))
    }
    zDn() {
        var e = this.GetItem(0);
        e && (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(e), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.lqe?.SetHelpCallBack(this.D3e))
    }
    EtC() {
        var e = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayByActivityId(this.Data.Id);
        if (e && e.length) {
            this.dQa.length = 0;
            for (let t = this.vtC = 0; t < e.length; t++) {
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
                    this.ptC === i.Id && (this.vtC = t), this.dQa.push(s)
                }
            }
            this.SUl?.RefreshByData(this.dQa, () => {
                this.SUl?.SelectGridProxy(this.vtC);
                var e = this.SUl?.GetItemByIndex(this.vtC);
                e && this.SUl?.LateScrollTo(e)
            })
        }
    }
    gtC(e) {
        this.RtC(), this.ftC(e)
    }
    LtC() {
        if (this.dQa && this.vtC < this.dQa.length) return this.dQa[this.vtC]
    }
    RtC() {
        this.BBC();
        var e, t, i, r = this.LtC();
        r && (e = this.Data?.GetLevelData(r.CfgId)) && (this.GetArtText(5).SetText(e.HighestScore.toString().padStart(5, "0")), e = 0 === r.State, t = 1 === r.State, i = 2 === r.State, this.GetItem(14).SetUIActive(t || i), this.GetItem(16).SetUIActive(e), this.GetItem(11).SetUIActive(!e), this.GetItem(8).SetUIActive(e), this.GetItem(10).SetUIActive(e), this.GetButton(7).RootUIComp.SetUIActive(!e), t = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayById(r.CfgId), e && this.kBC(r.CfgId), t) && (i = DropCatchActivityController_1.DropCatchActivityController.IsNewRoleClicked(t.RoleId), this.GetItem(13).SetUIActive(!e && i), this.GetText(15).ShowTextNew(t.Desc), r = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRoleById(t.RoleId)) && (e ? this.GetText(6).ShowTextNew("CoinCatch_Character_UnlockName") : this.GetText(6).ShowTextNew(r.Name), this.SetTextureByPath(r.RoleTexturePath, this.GetTexture(12)), this.SetTextureByPath(r.SilhouettePath, this.GetTexture(20)))
    }
    ftC(e) {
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
                this.CtC?.RefreshByData(r)
            }
        }
    }
    kBC(e) {
        var t, i = this.Data?.GetLevelData(e);
        i && (t = TimeUtil_1.TimeUtil.GetServerTime(), i = i.UnlockTime - t, this.yNC(e), 0 < i) && (this.xBC = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.yNC(e)
        }, 1e3))
    }
    yNC(e) {
        e = this.Data.GetLevelUnlockHintText(e);
        e && this.GetText(21).SetText(e)
    }
    BBC() {
        TimerSystem_1.GameplayTimerSystem.Has(this.xBC) && TimerSystem_1.GameplayTimerSystem.Remove(this.xBC), this.xBC = void 0
    }
}
exports.DropCatchLevelSelectView = DropCatchLevelSelectView;
//# sourceMappingURL=DropCatchLevelSelectView.js.map