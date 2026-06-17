"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTimeDilation_1 = require("../../../../Ui/Base/UiTimeDilation"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    RoleDefine_1 = require("../../../RoleUi/RoleDefine"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    WheelTowerNewSubView_1 = require("./View/WheelTowerNewSubView"),
    WheelTowerSubView_1 = require("./View/WheelTowerSubView"),
    WheelTowerData_1 = require("./WheelTowerData"),
    TAG_WAIT = "WheelTower",
    wheelTowerViewNameList = ["WheelTowerModeSelectView", "WheelTowerRoundSelectView", "WheelTowerBuffSelectView",
        "WheelTowerMainView", "WheelTowerModeDetailView", "WheelTowerPrepareView", "WheelTowerEnhanceRoleView",
        "WheelTowerRecordView", "WheelTowerScoreLevelRuleView", "WheelTowerRecommendView", "WheelTowerBossBuffTip",
        "WheelTowerSettlementView", "WheelTowerBossHandBookView", "WheelTowerLimitRewardView",
        "WheelTowerSeasonRewardView", "WheelTowerCoverRecordPopupView", "WheelTowerMedalDetailView",
        "WheelTowerSeasonMedalView", "WheelTowerSeasonOverviewView", "WheelTowerSeasonReviewView"
    ];
class WheelTowerController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.IsShowOldView = !1, this.i5g = () => {
            if (ModelManager_1.ModelManager.WheelTowerModel.CheckInInstanceDungeon()) this
                .ShowWheelTowerCycleChangeConfirmBox(() => {
                    ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                        .LeaveInstanceDungeonRequest()
                });
            else
                for (const e of wheelTowerViewNameList)
                    if (UiManager_1.UiManager.IsViewOpen(e)) return void this
                        .ShowWheelTowerCycleChangeConfirmBox(() => {
                            UiManager_1.UiManager.ResetToBattleView()
                        })
        }, this.nye = () => {
            ModelManager_1.ModelManager.WheelTowerModel.CheckInInstanceDungeon() && this.SetBanTimeStop(!0)
        }, this.OfC = e => {
            var o = ModelManager_1.ModelManager.WheelTowerModel.ActivityData;
            o && (o.UpdateSeasonTaskList(e.$nC), o.UpdateSeasonTaskList(e.gIc), o.RemoveSeasonTaskList(e
                .pIc), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RefreshCommonActivityRedDot, o.Id))
        }, this.jzf = e => {
            var o, r = ModelManager_1.ModelManager.WheelTowerModel;
            r.EndlessMode && r.CachedRoundInProgress !== (o = e.UJ_) && (r.CachedRoundInProgress = o,
                UiManager_1.UiManager.OpenView("WheelTowerRoundTipsView", e.UJ_))
        }, this.gof = n => {
            const t = ModelManager_1.ModelManager.WheelTowerModel;
            var l = t.SelectedRound,
                i = t.IsRoundChallenged(l, t.EndlessMode),
                _ = t.GetRoundBossInfo(l, t.EndlessMode)
                .length,
                e = t.GetIsEndlessUnlockedInInstance();
            if (!e)
                if (i) {
                    let e = 0,
                        o = 0;
                    var i = t.GetBossInfoByRound(l, t.EndlessMode),
                        s = (i = (o = i && (e = i.UJ_, i = ConfigManager_1.ConfigManager.WheelTowerConfig
                            .GetWaveConfigById(i.Xif)) ? i.Wave : o) % _, o = 0 != i ? i : _, n.trf);
                    let r = 0,
                        a = 0;
                    for (const g of s) {
                        r = g.UJ_;
                        var w = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(g.Xif);
                        w && (a = w.Wave)
                    }
                    i = a % _, a = 0 != i ? i : _;
                    s = {
                        BeforeData: {
                            TotalScore: t.GetRoundTotalScore(l),
                            TeamScore: n.tmf,
                            BossRound: e,
                            BossWave: o,
                            NeedChallengeBossWaveNum: _,
                            AddTeamScore: 0,
                            TeamRoleIdList: t.GetRoundSelectRoleIdList(l),
                            BuffId: t.GetRoundSelectBuffList(l)[0]
                        },
                        AfterData: {
                            TotalScore: n.emf,
                            TeamScore: n.imf,
                            BossRound: r,
                            BossWave: a,
                            NeedChallengeBossWaveNum: _,
                            AddTeamScore: n.imf - n.tmf,
                            TeamRoleIdList: n.erf.Jif.map(e => e.Q6n),
                            BuffId: n.erf.$As[0]
                        },
                        IsEndless: t.EndlessMode,
                        TeamNum: l + 1
                    };
                    t.SetRecordPopupData(s)
                } else t.ActivityData.OnAddNewRecord(n);
            var o = [],
                r = n.trf.length;
            for (let e = 0; e < r; e++) {
                var a, d = n.trf[e];
                ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(d.Xif)
                    ?.IsShowInView && (a = 0 === o.length ? t.GetRecordPrevBossHpPercentage(l - 1, d.Xif, d
                        .UJ_) : 100, o.push({
                        BossInfo: {
                            WaveConfigId: d.Xif,
                            Round: d.UJ_,
                            HpPercentage: t.GetBossHpPercentage(d)
                        },
                        StartPercent: a,
                        ShowBossRound: t.EndlessMode
                    }))
            }
            const M = {
                EndlessMode: t.EndlessMode,
                TotalRound: t.GetLastChallengeRound() + 1,
                CurrentRound: t.SelectedRound + 1,
                CurrentScore: n.imf,
                TotalScore: n.emf,
                BossInfoList: o,
                MaxBossWaveNum: _,
                RoleList: n.erf.Jif.map(e => new RoleDefine_1.RoleDataWithBranch(e.Q6n, e.ajC)),
                FinishedSeasonTaskIds: n.KnC,
                LeftButtonData: {
                    Name: "WheelTower_Result_Back",
                    OnClick: () => {
                        UiManager_1.UiManager.OpenView("WheelTowerPrepareView")
                    }
                }
            };
            i = {
                Name: "WheelTower_Result_Retry",
                OnClick: () => {
                    this.RequestSelectedRoundChallenge()
                },
                ConfirmBoxId: 411
            }, s = {
                Name: "WheelTower_Result_Next",
                OnClick: () => {
                    var e = t.SelectedRound + 1;
                    t.UpdateSelectRound(e), UiManager_1.UiManager.OpenView("WheelTowerPrepareView")
                }
            }, _ = {
                Name: "WheelTower_Result_Endless",
                OnClick: () => {
                    t.SetEndlessMode(!0), UiManager_1.UiManager.OpenView("WheelTowerModeDetailView")
                }
            };
            t.EndlessMode ? (M.CenterButtonData = i, M.RightButtonData = s) : e ? (M.CenterButtonData = i, M
                    .RightButtonData = _, M.ShowEndlessUnlockTips = !0) : (e = n.erf.Zif, t
                    .GetBossHpPercentage(e) <= 0 || t.IsLastRoundCheckLimit(n.gG_, l) ? M.RightButtonData =
                    i : (M.CenterButtonData = i, M.RightButtonData = s)), TimerSystem_1.GameplayTimerSystem
                .Delay(() => {
                    UiManager_1.UiManager.OpenView("WheelTowerSettlementView", M), this.SetBanTimeStop(!
                        1)
                }, .5 * TimeUtil_1.TimeUtil.InverseMillisecond), t.CachedRoundInProgress = -1
        }, this.K8f = e => {
            var e = e.dM_;
            e && (e = e.gG_, 0 < ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e)
                .Diff) && (ModelManager_1.ModelManager.WheelTowerModel.BlockEndlessUnlockTips ?
                ModelManager_1.ModelManager.WheelTowerModel.SetIsEndlessUnlockedInInstance(!0) :
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "WheelTower_EndlessModeUnlockTips"))
        }, this.X8f = e => {
            ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnTaskUpdateNotify(e.E$s)
        }, this.Y8f = e => {
            e.dM_ && ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnLevelRecordUpdateNotify(e
                .dM_)
        }
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return this.IsShowOldView ? "UiItem_WheelTowerActivity" : "UiView_MowingTowerActivityMain32"
    }
    OnCreateSubPageComponent(e) {
        return new(this.IsShowOldView ? WheelTowerSubView_1.WheelTowerSubView : WheelTowerNewSubView_1
            .WheelTowerNewSubView)
    }
    OnCreateActivityData(e) {
        return new WheelTowerData_1.WheelTowerData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    async OnOpenSubView(e) {
        return ModelManager_1.ModelManager.WheelTowerModel.ActivityData && "WheelTowerMainView" === e ? !!
            await UiManager_1.UiManager.OpenViewAsync("WheelTowerMainView") : Promise.resolve(!1)
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.WheelTowerCycleChange, this.i5g)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.WheelTowerCycleChange, this.i5g)
    }
    ShowWheelTowerCycleChangeConfirmBox(e) {
        var o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(115);
        o.FunctionMap.set(1, e), o.FunctionMap.set(0, e), ControllerHolder_1.ControllerHolder
            .ConfirmBoxController.ShowConfirmBoxNew(o)
    }
    SetBanTimeStop(e) {
        var o = ModelManager_1.ModelManager.WheelTowerModel;
        o.IsTimeStopBanned !== e && ((o.IsTimeStopBanned = e) ? UiTimeDilation_1.UiTimeDilation
            .AddWaitSetTimeDilationTag(TAG_WAIT) : UiTimeDilation_1.UiTimeDilation
            .DeleteWaitSetTimeDilationTag(TAG_WAIT))
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(29682, this.gof), Net_1.Net.Register(29243, this.K8f), Net_1.Net.Register(27676, this
                .X8f), Net_1.Net.Register(26958, this.Y8f), Net_1.Net.Register(17354, this.jzf), Net_1.Net
            .Register(28338, this.OfC)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(29682), Net_1.Net.UnRegister(29243), Net_1.Net.UnRegister(27676), Net_1.Net
            .UnRegister(26958), Net_1.Net.UnRegister(17354), Net_1.Net.UnRegister(28338)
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
            o = (r.gG_ = o.GetCurrentLevelRecord()
                .gG_, await Net_1.Net.CallAsync(16135, r));
        o && (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 19289) : e())
    }
    RequestSelectedRoundChallenge() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.GetCurrentLevelRecord()
            .gG_,
            o = ModelManager_1.ModelManager.WheelTowerModel.SelectedRound,
            r = [ModelManager_1.ModelManager.WheelTowerModel.SelectedBuff],
            a = ModelManager_1.ModelManager.WheelTowerModel.SelectedRoleList;
        this.RequestChallenge(e, o, r, a)
    }
    RequestChallenge(e, o, r, a) {
        var n = new Protocol_1.Aki.Protocol.hrf;
        n.gG_ = e, n.c5n = o, n.$As = r, n.Jif = [];
        for (const i of a) {
            var t, l = new Protocol_1.Aki.Protocol.arf;
            ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(i) ? (l.Q6n = i, l.ajC = ModelManager_1
                .ModelManager.RoleModel.GetRoleSkillBranchIdInGamePlay(i, "WheeTowerLoading"), Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Role", 95, "[玩法技能分支] 轮塔开始挑战-试用角色", ["RoleId", i], [
                    "SkillBranchId", l.ajC
                ])) : (t = ModelManager_1.ModelManager.WheelTowerModel.GetRoleInfo(i), l.Q6n = i, l.Qtm = t
                .Weapon, l.zif = t.Phantom, l.ajC = ModelManager_1.ModelManager.RoleModel
                .GetRoleSkillBranchIdInGamePlay(i, "WheeTowerLoading"), Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Role", 95, "[玩法技能分支] 轮塔开始挑战-自有角色", ["RoleId", i], ["SkillBranchId", l.ajC], [
                    "WeaponIncId", t.Weapon
                ], ["PhantomIncId", t.Phantom])), n.Jif.push(l)
        }
        o = new Protocol_1.Aki.Protocol.orf, o.K4s = n, ModelManager_1.ModelManager.InstanceDungeonModel
            .InstanceEnterContentText.orf = o, r = ConfigManager_1.ConfigManager.WheelTowerConfig
            .GetLevelConfigById(e);
        ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(r.InstId, a),
            ModelManager_1.ModelManager.WheelTowerModel.BlockEndlessUnlockTips = !0, ModelManager_1.ModelManager
            .WheelTowerModel.DeleteRecordPopupData()
    }
    async RequestRoleEnergyUpdate() {
        var e = new Protocol_1.Aki.Protocol.Fif,
            e = (e.bN_ = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.CycleId, await Net_1.Net
                .CallAsync(25752, e));
        e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18349) : ModelManager_1.ModelManager
            .WheelTowerModel.ActivityData.OnRoleEnergyUpdateNotify(e.rrf))
    }
    async RequestTaskReceive(e) {
        var o, e = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCanReceiveRewardId(e ? 2 : 1);
        0 === e.length ? Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90,
            "没有可领取的奖励，但意外点击到了领取奖励按钮！") : ((o = new Protocol_1.Aki.Protocol.kif)
                .irf = e, (o = await Net_1.Net.CallAsync(25657, o)) ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n
                .KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n,
                    27714) : ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnTaskClaim(e) : Log_1.Log
                .CheckError() && Log_1.Log.Error("WheelTower", 90, "领取奖励请求异常，服务器返回为空！"))
    }
    async RequestSeasonTaskReceive() {
        var e, o = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCanReceiveSeasonRewardIds();
        0 === o.length ? Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 71,
            "没有可领取的赛季奖励，但意外点击到了领取赛季奖励按钮！") : ((e = new Protocol_1.Aki.Protocol.knC)
            .irf = o, (e = await Net_1.Net.CallAsync(29248, e)) ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n
            .KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n,
                17562) : ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnSeasonTaskClaim(o) :
            Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 71, "领取赛季奖励请求异常，服务器返回为空！"))
    }
    async RequestSeasonTaskProgress() {
        var e = new Protocol_1.Aki.Protocol.Utp,
            e = await Net_1.Net.CallAsync(20698, e);
        e ? ModelManager_1.ModelManager.WheelTowerModel.ActivityData.UpdateSeasonTaskList(e.$nC) : Log_1.Log
            .CheckError() && Log_1.Log.Error("WheelTower", 71, "请求赛季进度，服务器返回为空！")
    }
    async RequestMedalInfo() {
        var e = new Protocol_1.Aki.Protocol.trv,
            e = await Net_1.Net.CallAsync(26823, e);
        e ? ModelManager_1.ModelManager.WheelTowerModel.ActivityData.ParseMedalInfos(e.rrv) : Log_1.Log
            .CheckError() && Log_1.Log.Error("WheelTower", 90, "请求赛季徽章信息，服务器返回为空！")
    }
    async RequestSeasonScoreReceive() {
        var e, o = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCanReceiveSeasonScoreRewardIds();
        0 === o.length ? Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90,
            "没有可领取的赛季进度奖励，但意外点击到了领取赛季进度奖励按钮！") : ((e = new Protocol_1.Aki.Protocol.NnC)
            .irf = o, (e = await Net_1.Net.CallAsync(24148, e)) ? (e.Q4n !== Protocol_1.Aki.Protocol.Q4n
                .KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n,
                    24213), ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnSeasonScoreClaim(o)
                ) : Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90, "领取赛季进度奖励请求异常，服务器返回为空！"))
    }
    async RequestResetLevelRecord(e) {
        var o = new Protocol_1.Aki.Protocol.Xdf,
            e = (o.gG_ = e, await Net_1.Net.CallAsync(23187, o));
        e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController
            .OpenErrorCodeTipView(e.Q4n, 27513) : Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90,
                "重置关卡请求异常，服务器返回为空！")
    }
    async RequestRecommendInfo() {
        var e;
        ModelManager_1.ModelManager.WheelTowerModel.ActivityData.IsRequestedRecommendLineUp || (e =
            new Protocol_1.Aki.Protocol.GnC, (e = await Net_1.Net.CallAsync(16580, e)) ? (e.Q4n !==
                Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController
                .OpenErrorCodeTipView(e.Q4n, 28175), e.QnC && ModelManager_1.ModelManager.WheelTowerModel
                .ActivityData.UpdateRecommendLineUp(e.QnC.XnC)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "WheelTower", 71, "请求推荐阵容，返回为空！"))
    }
    async RequestLastCycleReviewInfo() {
        var e = new Protocol_1.Aki.Protocol.xnC,
            e = await Net_1.Net.CallAsync(28047, e);
        if (e) {
            if (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) return e.cmC
        } else Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 71, "请求上期回顾信息，返回为空！")
    }
    RequestEndChallenge(o) {
        var e = new Protocol_1.Aki.Protocol.Oif;
        Net_1.Net.Call(20054, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25863) : o())
        })
    }
    OpenSeasonMedalView(e, o) {
        var r = void 0 !== UiManager_1.UiManager.GetViewByName("WheelTowerSeasonMedalView"),
            e = {
                SeasonId: e ?? ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCurrentSeasonId(),
                HideAllSeasonBtn: r,
                AutoShare: o
            };
        UiManager_1.UiManager.OpenView("WheelTowerSeasonMedalView", e)
    }
}
exports.WheelTowerController = WheelTowerController;
//# sourceMappingURL=WheelTowerController.js.map
