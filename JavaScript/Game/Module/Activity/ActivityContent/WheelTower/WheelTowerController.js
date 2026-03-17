"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTimeDilation_1 = require("../../../../Ui/Base/UiTimeDilation"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    WheelTowerNewSubView_1 = require("./View/WheelTowerNewSubView"),
    WheelTowerSubView_1 = require("./View/WheelTowerSubView"),
    WheelTowerData_1 = require("./WheelTowerData"),
    TAG_WAIT = "WheelTower",
    wheelTowerViewNameList = ["WheelTowerModeSelectView", "WheelTowerRoundSelectView", "WheelTowerBuffSelectView", "WheelTowerMainView", "WheelTowerModeDetailView", "WheelTowerPrepareView", "WheelTowerEnhanceRoleView", "WheelTowerRecordView", "WheelTowerScoreLevelRuleView", "WheelTowerRecommendView", "WheelTowerBossBuffTip", "WheelTowerSettlementView", "WheelTowerBossHandBookView", "WheelTowerLimitRewardView", "WheelTowerSeasonRewardView", "WheelTowerCoverRecordPopupView"];
class WheelTowerController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.IsShowOldView = !1, this.U4g = () => {
            if (ModelManager_1.ModelManager.WheelTowerModel.CheckInInstanceDungeon()) this.ShowWheelTowerCycleChangeConfirmBox(() => {
                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()
            });
            else
                for (const e of wheelTowerViewNameList)
                    if (UiManager_1.UiManager.IsViewOpen(e)) return void this.ShowWheelTowerCycleChangeConfirmBox(() => {
                        UiManager_1.UiManager.ResetToBattleView()
                    })
        }, this.nye = () => {
            ModelManager_1.ModelManager.WheelTowerModel.CheckInInstanceDungeon() && this.SetBanTimeStop(!0)
        }, this.z_C = e => {
            var o = ModelManager_1.ModelManager.WheelTowerModel.ActivityData;
            o && (o.UpdateSeasonTaskList(e.uoC), o.UpdateSeasonTaskList(e.gIc), o.RemoveSeasonTaskList(e.pIc), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, o.Id))
        }, this.jzf = e => {
            var o, r = ModelManager_1.ModelManager.WheelTowerModel;
            r.EndlessMode && r.CachedRoundInProgress !== (o = e.UJ_) && (r.CachedRoundInProgress = o, UiManager_1.UiManager.OpenView("WheelTowerRoundTipsView", e.UJ_))
        }, this.gof = a => {
            const n = ModelManager_1.ModelManager.WheelTowerModel;
            var l = n.SelectedRound,
                i = n.IsRoundChallenged(l, n.EndlessMode),
                _ = n.GetRoundBossInfo(l, n.EndlessMode).length,
                e = n.GetIsEndlessUnlockedInInstance();
            if (!e)
                if (i) {
                    let e = 0,
                        o = 0;
                    var i = n.GetBossInfoByRound(l, n.EndlessMode),
                        s = (i = (o = i && (e = i.UJ_, i = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(i.Xif)) ? i.Wave : o) % _, o = 0 != i ? i : _, a.trf);
                    let r = 0,
                        t = 0;
                    for (const g of s) {
                        r = g.UJ_;
                        var w = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(g.Xif);
                        w && (t = w.Wave)
                    }
                    i = t % _, t = 0 != i ? i : _;
                    s = {
                        BeforeData: {
                            TotalScore: n.GetRoundTotalScore(l),
                            TeamScore: a.tmf,
                            BossRound: e,
                            BossWave: o,
                            NeedChallengeBossWaveNum: _,
                            AddTeamScore: 0,
                            TeamRoleIdList: n.GetRoundSelectRoleIdList(l),
                            BuffId: n.GetRoundSelectBuffList(l)[0]
                        },
                        AfterData: {
                            TotalScore: a.emf,
                            TeamScore: a.imf,
                            BossRound: r,
                            BossWave: t,
                            NeedChallengeBossWaveNum: _,
                            AddTeamScore: a.imf - a.tmf,
                            TeamRoleIdList: a.erf.Jif.map(e => e.Q6n),
                            BuffId: a.erf.$As[0]
                        },
                        IsEndless: n.EndlessMode,
                        TeamNum: l + 1
                    };
                    n.SetRecordPopupData(s)
                } else n.ActivityData.OnAddNewRecord(a);
            var o = [],
                r = a.trf.length;
            for (let e = 0; e < r; e++) {
                var t = a.trf[e],
                    d = 0 === e ? n.GetRecordPrevBossHpPercentage(l - 1, t.Xif, t.UJ_) : 100;
                o.push({
                    BossInfo: {
                        WaveConfigId: t.Xif,
                        Round: t.UJ_,
                        HpPercentage: n.GetBossHpPercentage(t)
                    },
                    StartPercent: d,
                    ShowBossRound: n.EndlessMode
                })
            }
            var i = {
                    EndlessMode: n.EndlessMode,
                    TotalRound: n.GetLastChallengeRound() + 1,
                    CurrentRound: n.SelectedRound + 1,
                    CurrentScore: a.imf,
                    TotalScore: a.emf,
                    BossInfoList: o,
                    MaxBossWaveNum: _,
                    RoleList: n.SelectedRoleList,
                    FinishedSeasonTaskIds: a.doC,
                    LeftButtonData: {
                        Name: "WheelTower_Result_Back",
                        OnClick: () => {
                            UiManager_1.UiManager.OpenView("WheelTowerPrepareView")
                        }
                    }
                },
                s = {
                    Name: "WheelTower_Result_Retry",
                    OnClick: () => {
                        this.RequestSelectedRoundChallenge()
                    },
                    ConfirmBoxId: 411
                },
                _ = {
                    Name: "WheelTower_Result_Next",
                    OnClick: () => {
                        var e = n.SelectedRound + 1;
                        n.UpdateSelectRound(e), UiManager_1.UiManager.OpenView("WheelTowerPrepareView")
                    }
                },
                M = {
                    Name: "WheelTower_Result_Endless",
                    OnClick: () => {
                        n.SetEndlessMode(!0), UiManager_1.UiManager.OpenView("WheelTowerModeDetailView")
                    }
                };
            n.EndlessMode ? (i.CenterButtonData = s, i.RightButtonData = _) : e ? (i.CenterButtonData = s, i.RightButtonData = M, i.ShowEndlessUnlockTips = !0) : (e = a.erf.Zif, n.GetBossHpPercentage(e) <= 0 || n.IsLastRoundCheckLimit(a.gG_, l) ? i.RightButtonData = s : (i.CenterButtonData = s, i.RightButtonData = _)), UiManager_1.UiManager.OpenView("WheelTowerSettlementView", i), this.SetBanTimeStop(!1), n.CachedRoundInProgress = -1
        }, this.K8f = e => {
            var e = e.dM_;
            e && (e = e.gG_, 0 < ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e).Diff) && (ModelManager_1.ModelManager.WheelTowerModel.BlockEndlessUnlockTips ? ModelManager_1.ModelManager.WheelTowerModel.SetIsEndlessUnlockedInInstance(!0) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("WheelTower_EndlessModeUnlockTips"))
        }, this.X8f = e => {
            ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnTaskUpdateNotify(e.E$s)
        }, this.Y8f = e => {
            e.dM_ && ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnLevelRecordUpdateNotify(e.dM_)
        }
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return this.IsShowOldView ? "UiItem_WheelTowerActivity" : "UiView_MowingTowerActivityMain32"
    }
    OnCreateSubPageComponent(e) {
        return new(this.IsShowOldView ? WheelTowerSubView_1.WheelTowerSubView : WheelTowerNewSubView_1.WheelTowerNewSubView)
    }
    OnCreateActivityData(e) {
        return new WheelTowerData_1.WheelTowerData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WheelTowerCycleChange, this.U4g)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WheelTowerCycleChange, this.U4g)
    }
    ShowWheelTowerCycleChangeConfirmBox(e) {
        var o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(115);
        o.FunctionMap.set(1, e), o.FunctionMap.set(0, e), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o)
    }
    SetBanTimeStop(e) {
        var o = ModelManager_1.ModelManager.WheelTowerModel;
        o.IsTimeStopBanned !== e && ((o.IsTimeStopBanned = e) ? UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag(TAG_WAIT) : UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag(TAG_WAIT))
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(25870, this.gof), Net_1.Net.Register(25081, this.K8f), Net_1.Net.Register(29235, this.X8f), Net_1.Net.Register(22587, this.Y8f), Net_1.Net.Register(22726, this.jzf), Net_1.Net.Register(29431, this.z_C)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(25870), Net_1.Net.UnRegister(25081), Net_1.Net.UnRegister(29235), Net_1.Net.UnRegister(22587), Net_1.Net.UnRegister(22726), Net_1.Net.UnRegister(29431)
    }
    TryOpenOverridePopupView(e) {
        var o = ModelManager_1.ModelManager.WheelTowerModel.GetRecordPopupData();
        o && (ModelManager_1.ModelManager.WheelTowerModel.DeleteRecordPopupData(), o.OnClickConfirm = () => {
            this.TryOverrideLevelRecord(() => {
                e?.()
            })
        }, UiManager_1.UiManager.OpenView("WheelTowerCoverRecordPopupView", o))
    }
    async TryOverrideLevelRecord(e) {
        var o = ModelManager_1.ModelManager.WheelTowerModel,
            r = new Protocol_1.Aki.Protocol.xif,
            o = (r.gG_ = o.GetCurrentLevelRecord().gG_, await Net_1.Net.CallAsync(27643, r));
        o && (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 15603) : e())
    }
    RequestSelectedRoundChallenge() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.GetCurrentLevelRecord().gG_,
            o = ModelManager_1.ModelManager.WheelTowerModel.SelectedRound,
            r = [ModelManager_1.ModelManager.WheelTowerModel.SelectedBuff],
            t = ModelManager_1.ModelManager.WheelTowerModel.SelectedRoleList;
        this.RequestChallenge(e, o, r, t)
    }
    RequestChallenge(e, o, r, t) {
        var a = new Protocol_1.Aki.Protocol.hrf;
        a.gG_ = e, a.c5n = o, a.$As = r, a.Jif = [];
        for (const i of t) {
            var n, l = new Protocol_1.Aki.Protocol.arf;
            ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(i) ? l.Q6n = i : (n = ModelManager_1.ModelManager.WheelTowerModel.GetRoleInfo(i), l.Q6n = i, l.Qtm = n.Weapon, l.zif = n.Phantom), a.Jif.push(l)
        }
        o = new Protocol_1.Aki.Protocol.orf, o.K4s = a, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.orf = o, r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e);
        ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(r.InstId, t), ModelManager_1.ModelManager.WheelTowerModel.BlockEndlessUnlockTips = !0, ModelManager_1.ModelManager.WheelTowerModel.DeleteRecordPopupData()
    }
    async RequestRoleEnergyUpdate() {
        var e = new Protocol_1.Aki.Protocol.Fif,
            e = (e.bN_ = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.CycleId, await Net_1.Net.CallAsync(20453, e));
        e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23206) : ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnRoleEnergyUpdateNotify(e.rrf))
    }
    async RequestTaskReceive(e) {
        var o, e = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCanReceiveRewardId(e ? 2 : 1);
        0 === e.length ? Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90, "没有可领取的奖励，但意外点击到了领取奖励按钮！") : ((o = new Protocol_1.Aki.Protocol.kif).irf = e, (o = await Net_1.Net.CallAsync(28170, o)) ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 15005) : ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnTaskClaim(e) : Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90, "领取奖励请求异常，服务器返回为空！"))
    }
    async RequestSeasonTaskReceive() {
        var e, o = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCanReceiveSeasonRewardIds();
        0 === o.length ? Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90, "没有可领取的赛季奖励，但意外点击到了领取赛季奖励按钮！") : ((e = new Protocol_1.Aki.Protocol.eoC).irf = o, (e = await Net_1.Net.CallAsync(23251, e)) ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25621) : ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnSeasonTaskClaim(o) : Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90, "领取赛季奖励请求异常，服务器返回为空！"))
    }
    async RequestSeasonScoreReceive() {
        var e, o = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCanReceiveSeasonScoreRewardIds();
        0 === o.length ? Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90, "没有可领取的赛季进度奖励，但意外点击到了领取赛季进度奖励按钮！") : ((e = new Protocol_1.Aki.Protocol.aoC).irf = o, (e = await Net_1.Net.CallAsync(22387, e)) ? (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19327), ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnSeasonScoreClaim(o)) : Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90, "领取赛季进度奖励请求异常，服务器返回为空！"))
    }
    async RequestResetLevelRecord(e) {
        var o = new Protocol_1.Aki.Protocol.Xdf,
            e = (o.gG_ = e, await Net_1.Net.CallAsync(22762, o));
        e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17232) : Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90, "重置关卡请求异常，服务器返回为空！")
    }
    async RequestRecommendInfo() {
        var e;
        ModelManager_1.ModelManager.WheelTowerModel.ActivityData.IsRequestedRecommendLineUp || (e = new Protocol_1.Aki.Protocol.roC, (e = await Net_1.Net.CallAsync(25009, e)) ? (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21385), e.moC && ModelManager_1.ModelManager.WheelTowerModel.ActivityData.UpdateRecommendLineUp(e.moC.foC)) : Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 71, "请求推荐阵容，返回为空！"))
    }
    async RequestLastCycleReviewInfo() {
        var e = new Protocol_1.Aki.Protocol.zrC,
            e = await Net_1.Net.CallAsync(29341, e);
        if (e) {
            if (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) return e.Y1C
        } else Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 71, "请求上期回顾信息，返回为空！")
    }
}
exports.WheelTowerController = WheelTowerController;
//# sourceMappingURL=WheelTowerController.js.map