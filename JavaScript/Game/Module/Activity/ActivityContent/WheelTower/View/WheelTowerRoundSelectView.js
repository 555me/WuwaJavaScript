"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRoundSelectView = void 0;
const UE = require("ue"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    AutoAttachItem_1 = require("../../../../AutoAttach/AutoAttachItem"),
    NoCircleAttachView_1 = require("../../../../AutoAttach/NoCircleAttachView"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    RoleDefine_1 = require("../../../../RoleUi/RoleDefine"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    WheelTowerBossItem_1 = require("../Component/RoundSelect/WheelTowerBossItem"),
    WheelTowerBuffItem_1 = require("../Component/RoundSelect/WheelTowerBuffItem"),
    WheelTowerTeamItem_1 = require("../Component/RoundSelect/WheelTowerTeamItem"),
    WheelTowerScoreItem_1 = require("../Component/WheelTowerScoreItem");
class WheelTowerRoundSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.hFf = void 0, this.Qyi = void 0, this.rof = void 0, this.fDo = void 0, this
            .d8t = void 0, this.luf = void 0, this._uf = void 0, this.Hea = void 0, this.$Ge = e => {
                "WheelTowerTeamSelectView" === e && this.lof()
            }, this.oof = () => {
                var e = new WheelTowerBossItem_1.WheelTowerBossItem;
                return e.SetClickCallback(this.D0f), e
            }, this.D0f = (e, t) => {
                this.rof?.SelectGridProxy(e);
                e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(t);
                this.GetText(9)
                    ?.ShowTextNew(e.Desc)
            }, this.sof = () => {
                if (!this.hFf?.MovingState()) {
                    var t = ModelManager_1.ModelManager.WheelTowerModel.GetMaxChallengeRound(),
                        i = ModelManager_1.ModelManager.WheelTowerModel.SelectedRound;
                    if (0 === t) this.lFf(0);
                    else {
                        let e = i - 1;
                        e < 0 && (e += t + 1), this.lFf(e)
                    }
                }
            }, this.aof = () => {
                var e, t;
                this.hFf?.MovingState() || (e = ModelManager_1.ModelManager.WheelTowerModel
                    .GetMaxChallengeRound(), t = ModelManager_1.ModelManager.WheelTowerModel.SelectedRound,
                    0 === e ? this.lFf(0) : this.lFf((t + 1) % (e + 1)))
            }, this.hof = () => {
                var e = ModelManager_1.ModelManager.WheelTowerModel;
                e.CheckSelectedRoleEnergyEnough() ? e.CheckBuffIsSelected() ? e.CheckSelectedIsConflict() ? ((
                            e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(420))
                        .FunctionMap.set(2, () => {
                            this.U0f()
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) :
                    this.U0f() : ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(
                        new ConfirmBoxDefine_1.ConfirmBoxDataNew(408)) : ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("WheelBattleTips_NoFatiguevalue")
            }, this.Fc_ = () => {
                var e;
                ModelManager_1.ModelManager.WheelTowerModel.HasChallengeAnyRound() && ((e =
                        new ConfirmBoxDefine_1.ConfirmBoxDataNew(409))
                    .FunctionMap.set(2, () => {
                        var e = ModelManager_1.ModelManager.WheelTowerModel.GetCurrentLevelRecord();
                        ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController
                            .RequestResetLevelRecord(e.gG_)
                            .then(() => {
                                this.pO()
                            })
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
            }, this.I5t = () => {
                ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ? UiManager_1.UiManager
                    .OpenView("WheelTowerModeSelectView") : this.CloseMe()
            }, this.HOf = () => {
                UiManager_1.UiManager.OpenView("WheelTowerTeamSelectView", void 0, (e, t) => {
                    e && this.AddChildViewById(t)
                })
            }, this.Hwn = (e, t, i) => {
                var r = new RoundTab;
                return r.OnClickCallback = this.N8e, r.CreateThenShowByActor(e), r
            }, this.N8e = e => {
                this.lFf(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIScrollViewWithScrollbarComponent],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UIButtonComponent],
            [16, UE.UIButtonComponent],
            [17, UE.UIText],
            [18, UE.UIItem],
            [19, UE.UIText]
        ], this.BtnBindInfo = [
            [4, this.sof],
            [5, this.aof],
            [15, this.hof],
            [16, this.Fc_]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, e.push(this.Qyi.CreateThenShowByActorAsync(this
                .GetItem(2)
                .GetOwner())), this.fDo = new WheelTowerBuffItem_1.WheelTowerBuffItem, e.push(this.fDo
                .CreateThenShowByActorAsync(this.GetItem(10)
                    .GetOwner())), this.d8t = new WheelTowerTeamItem_1.WheelTowerTeamItem, e.push(this.d8t
                .CreateThenShowByActorAsync(this.GetItem(11)
                    .GetOwner())), this.rof = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(7), this.oof), this.luf = new RecordItem, this._uf = new RecordItem,
            e.push(this.luf.CreateThenShowByActorAsync(this.GetItem(12)
                .GetOwner())), e.push(this._uf.CreateThenShowByActorAsync(this.GetItem(13)
                .GetOwner())), this.hFf = new NoCircleAttachView_1.NoCircleAttachView(this.GetItem(6)
                .GetOwner()), await Promise.all(e)
    }
    OnStart() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.EndlessMode,
            t = (this.GetItem(0)
                ?.SetUIActive(e), this.GetItem(1)
                ?.SetUIActive(!e), this.Qyi?.SetCloseCallBack(this.I5t), e ? "WheelBattleMode_Endless" :
                "WheelBattleMode_Normal"),
            t = (this.Qyi?.SetTitleLocalText(t), this.d8t.ClickCallback = this.HOf, ModelManager_1.ModelManager
                .WheelTowerModel.GetTowerConfig()
                .DefaultCostEnergy);
        this.GetText(14)
            ?.SetText(t.toString()), this.pO(), ActivityControllerHolder_1.ActivityControllerHolder
            .WheelTowerController.TryOpenOverridePopupView(() => {
                this.pO()
            }), ModelManager_1.ModelManager.WheelTowerModel?.ActivityData.RecordEnterLevel(e), this.Hea =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this._rm(), e && EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.OnEnterWheelTowerEndlessMode)
    }
    pO() {
        this._Ff(), this.W8f(), this.Q8f(), this.uof()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, this.$Ge)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.$Ge)
    }
    OnBeforeShow() {
        this.lof()
    }
    OnBeforeDestroy() {
        this.Hea?.Clear()
    }
    _rm() {
        this.UiBehaviourHomeBtn?.AddExtraAsyncCallback(async () => {
            ModelManager_1.ModelManager.WheelTowerModel.CheckInInstanceDungeon() &&
                await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                .LeaveInstanceDungeonRequest()
        })
    }
    uof() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.GetMaxChallengeRound(),
            t = this.OpenParam;
        let i = e;
        void 0 !== t && (i = MathUtils_1.MathUtils.Clamp(t, 0, e)), this.hFf?.AttachToIndex(i, !0), this.rLn(i)
    }
    rLn(e, t = !0) {
        !t && e === ModelManager_1.ModelManager.WheelTowerModel.SelectedRound || (this.Hea
            ?.PlayOrReplaySequenceByName("Switch"), ModelManager_1.ModelManager.WheelTowerModel
            .UpdateSelectRound(e, t), this.lof(), this.cof(e), ModelManager_1.ModelManager.WheelTowerModel
            .EndlessMode ? (t = ModelManager_1.ModelManager.WheelTowerModel.GetRoundBossRound(e), LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(17), "PrefabTextItem_414249711_Text", t)) : this
            .GetText(17)
            ?.ShowTextNew("WheelTower_RoundSelect_NormalTips"), this.luf?.Refresh(!0), this._uf?.Refresh(!
            1), t = ModelManager_1.ModelManager.WheelTowerModel.IsRoundChallenged(e), this.GetText(19)
            ?.ShowTextNew(t ? "WheelTower_RoundSelect_Retry" : "WheelTower_RoundSelect_Start"))
    }
    Q8f() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.HasChallengeAnyRound();
        this.GetButton(16)
            ?.RootUIComp.SetUIActive(e)
    }
    W8f() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.GetMaxChallengeRound();
        this.GetButton(4)
            ?.SetSelfInteractive(0 < e), this.GetButton(5)
            ?.SetSelfInteractive(0 < e)
    }
    lof() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.SelectedRoleList;
        const r = [];
        for (let e = 0; e < ModelManager_1.ModelManager.WheelTowerModel.GetTeamMaxRoleCount(); e++) r.push(
            new RoleDefine_1.RoleDataWithBranch(0, 0));
        e.forEach((e, t) => {
            var i = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIdInCurrentGamePlay(e);
            r[t] = new RoleDefine_1.RoleDataWithBranch(e, i)
        }), this.fDo?.Refresh(ModelManager_1.ModelManager.WheelTowerModel.SelectedBuff), this.d8t?.Refresh(
            r);
        var e = ModelManager_1.ModelManager.WheelTowerModel.CheckSelectTeamIsFull(),
            t = ModelManager_1.ModelManager.WheelTowerModel.CheckSelectedIsConflict();
        this.GetButton(15)
            ?.SetSelfInteractive(e && !t)
    }
    cof(e) {
        const t = ModelManager_1.ModelManager.WheelTowerModel.GetRoundBossInfo(e);
        let i = t.findIndex(e => 0 < e.HpPercentage);
        i < 0 && (i = t.length - 1);
        const r = ModelManager_1.ModelManager.WheelTowerModel.GetPrevRoundBossInfo(e),
            o = [];
        t.forEach((e, t) => {
            t = r[t];
            o.push({
                BossInfo: e,
                StartPercent: t.HpPercentage
            })
        }), this.rof?.RefreshByData(o, () => {
            this.rof?.GetScrollItemByIndex(i)
                ?.SetCurrentChallenge(!0), this.rof?.ScrollToItemByKey(i), this.D0f(i, t[i]
                    .WaveConfigId)
        })
    }
    U0f() {
        ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController
        .RequestSelectedRoundChallenge(), this.CloseMe()
    }
    _Ff() {
        this.hFf?.SetControllerItem(this.GetItem(6)), this.hFf?.CreateItems(this.GetItem(18)
                .GetOwner(), 0, this.Hwn), this.hFf?.SetIfNeedFakeItem(!0), this.GetItem(18)
            ?.SetUIActive(!1);
        var t = ModelManager_1.ModelManager.WheelTowerModel.GetMaxChallengeRound(),
            i = [];
        for (let e = 0; e <= t; e++) i.push({
            Round: e,
            IsLock: !1
        });
        this.hFf.ReloadView(i.length, i, t)
    }
    lFf(e) {
        this.hFf?.GetCurrentSelectIndex() !== e && this.hFf?.AttachToIndex(e), this.rLn(e, !1)
    }
}
exports.WheelTowerRoundSelectView = WheelTowerRoundSelectView;
class RecordItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eel = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.eel = new WheelTowerScoreItem_1.WheelTowerScoreItem(this, this.GetItem(3))
    }
    Refresh(e) {
        var t = ModelManager_1.ModelManager.WheelTowerModel,
            i = t.SelectedRound,
            r = e ? t.HasChallengeAnyRound() : t.IsRoundChallenged(i);
        this.GetHorizontalLayout(0)
            ?.RootUIComp.SetUIActive(r), this.GetItem(1)
            ?.SetUIActive(!r), r && (r = e ? t.GetRoundTotalScore(i) : t.GetRoundScore(i), this.GetText(2)
                ?.SetText(r.toString()), i = e ? t.GetTotalScoreLevel(r) : t.GetRoundScoreLevel(r), this.eel
                ?.Refresh(i))
    }
}
class RoundTab extends AutoAttachItem_1.AutoAttachItem {
    constructor() {
        super(...arguments), this.OnClickCallback = void 0, this.jv1 = -1, this.kqe = () => {
            this.OnSelect()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnRefreshItem(e) {
        var t, i;
        if (void 0 === e) return this.GetExtendToggle(0)
            ?.SetSelfInteractive(!1), t = this.GetCurrentShowItemIndex(), i = ModelManager_1.ModelManager
            .WheelTowerModel.GetMaxChallengeRound(), t < 0 || ModelManager_1.ModelManager.WheelTowerModel
            .IsLastRound(i) || i + 1 < t ? void this.RootItem?.SetAlpha(0) : (this.RootItem?.SetAlpha(1),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "WheelTower_RoundSelectTab", t + 1),
                void this.GetItem(3)
                ?.SetUIActive(!0));
        this.jv1 = e.Round, this.RootItem?.SetAlpha(1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
                "WheelTower_RoundSelectTab", this.jv1 + 1), this.GetItem(3)
            ?.SetUIActive(e.IsLock), this.GetExtendToggle(0)
            ?.SetSelfInteractive(!e.IsLock)
    }
    OnSelect() {
        this.OnClickCallback?.(this.jv1), this.GetExtendToggle(0)
            ?.SetToggleStateForce(1, !1)
    }
    OnUnSelect() {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(0, !1)
    }
    OnMoveItem() {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(0, !1)
    }
}
//# sourceMappingURL=WheelTowerRoundSelectView.js.map
