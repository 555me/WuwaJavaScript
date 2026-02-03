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
    WheelTowerSubView_1 = require("./View/WheelTowerSubView"),
    WheelTowerData_1 = require("./WheelTowerData"),
    TAG_WAIT = "WheelTower",
    wheelTowerViewNameList = ["WheelTowerModeSelectView", "WheelTowerRoundSelectView", "WheelTowerBuffSelectView"];
class WheelTowerController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.Y3g = () => {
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
        }, this.Hzf = e => {
            var o, r = ModelManager_1.ModelManager.WheelTowerModel;
            r.EndlessMode && r.CachedRoundInProgress !== (o = e.UJ_) && (r.CachedRoundInProgress = o, UiManager_1.UiManager.OpenView("WheelTowerRoundTipsView", e.UJ_))
        }, this.gof = o => {
            const r = ModelManager_1.ModelManager.WheelTowerModel;
            var t = r.SelectedRound,
                e = r.IsRoundChallenged(t),
                n = r.GetIsEndlessUnlockedInInstance(),
                a = (n || (e ? (e = {
                    BeforeData: {
                        ScoreRecord: o.Udf,
                        RoundScore: o.Bdf,
                        TotalScore: r.GetRoundTotalScore(t),
                        TeamRoleIdList: r.GetRoundSelectRoleIdList(t),
                        BuffId: r.GetRoundSelectBuffList(t)[0]
                    },
                    AfterData: {
                        ScoreRecord: o.xdf,
                        RoundScore: o.kdf,
                        TotalScore: o.xdf,
                        TeamRoleIdList: o.zif.Xif.map(e => e.Q6n),
                        BuffId: o.zif.$As[0]
                    },
                    IsEndless: r.EndlessMode,
                    Round: t + 1
                }, r.SetRecordPopupData(e)) : r.ActivityData.OnAddNewRecord(o)), []),
                l = o.Jif.length;
            for (let e = 0; e < l; e++) {
                var i = o.Jif[e],
                    _ = 0 === e ? r.GetRecordPrevBossHpPercentage(t - 1, i.Wif, i.UJ_) : 100;
                a.push({
                    BossInfo: {
                        WaveConfigId: i.Wif,
                        Round: i.UJ_,
                        HpPercentage: r.GetBossHpPercentage(i)
                    },
                    StartPercent: _
                })
            }
            var e = {
                    EndlessMode: r.EndlessMode,
                    TotalRound: r.GetLastChallengeRound() + 1,
                    CurrentRound: r.SelectedRound + 1,
                    CurrentScore: o.kdf,
                    TotalScore: o.xdf,
                    BossInfoList: a,
                    LeftButtonData: {
                        Name: "WheelTower_Result_Back",
                        OnClick: () => {
                            UiManager_1.UiManager.OpenView("WheelTowerRoundSelectView", r.SelectedRound)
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
                d = {
                    Name: "WheelTower_Result_Next",
                    OnClick: () => {
                        UiManager_1.UiManager.OpenView("WheelTowerRoundSelectView", r.SelectedRound + 1)
                    }
                },
                M = {
                    Name: "WheelTower_Result_Endless",
                    OnClick: () => {
                        r.SetEndlessMode(!0), UiManager_1.UiManager.OpenView("WheelTowerModeSelectView")
                    }
                };
            r.EndlessMode ? (e.CenterButtonData = s, e.RightButtonData = d) : n ? (e.CenterButtonData = s, e.RightButtonData = M, e.ShowEndlessUnlockTips = !0) : (n = o.zif.Yif, r.GetBossHpPercentage(n) <= 0 || r.IsLastRoundCheckLimit(o.gG_, t) ? e.RightButtonData = s : (e.CenterButtonData = s, e.RightButtonData = d)), UiManager_1.UiManager.OpenView("WheelTowerResultView", e), this.SetBanTimeStop(!1), r.CachedRoundInProgress = -1
        }, this.QVf = e => {
            var e = e.dM_;
            e && (e = e.gG_, 0 < ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e).Diff) && (ModelManager_1.ModelManager.WheelTowerModel.BlockEndlessUnlockTips ? ModelManager_1.ModelManager.WheelTowerModel.SetIsEndlessUnlockedInInstance(!0) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("WheelTower_EndlessModeUnlockTips"))
        }, this.KVf = e => {
            ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnTaskUpdateNotify(e.E$s)
        }, this.XVf = e => {
            e.dM_ && ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnLevelRecordUpdateNotify(e.dM_)
        }
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_WheelTowerActivity"
    }
    OnCreateSubPageComponent(e) {
        return new WheelTowerSubView_1.WheelTowerSubView
    }
    OnCreateActivityData(e) {
        return new WheelTowerData_1.WheelTowerData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WheelTowerCycleChange, this.Y3g)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WheelTowerCycleChange, this.Y3g)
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
        Net_1.Net.Register(21490, this.gof), Net_1.Net.Register(16153, this.QVf), Net_1.Net.Register(20260, this.KVf), Net_1.Net.Register(19169, this.XVf), Net_1.Net.Register(19641, this.Hzf)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(21490), Net_1.Net.UnRegister(16153), Net_1.Net.UnRegister(20260), Net_1.Net.UnRegister(19169), Net_1.Net.UnRegister(19641)
    }
    TryOpenOverridePopupView(e) {
        var o = ModelManager_1.ModelManager.WheelTowerModel.GetRecordPopupData();
        o && (ModelManager_1.ModelManager.WheelTowerModel.DeleteRecordPopupData(), o.OnClickConfirm = () => {
            this.TryOverrideLevelRecord(() => {
                e?.()
            })
        }, UiManager_1.UiManager.OpenView("WheelTowerRecordPopup", o))
    }
    async TryOverrideLevelRecord(e) {
        var o = ModelManager_1.ModelManager.WheelTowerModel,
            r = new Protocol_1.Aki.Protocol.Aif,
            o = (r.gG_ = o.GetCurrentLevelRecord().gG_, await Net_1.Net.CallAsync(28134, r));
        o && (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 28441) : e())
    }
    RequestSelectedRoundChallenge() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.GetCurrentLevelRecord().gG_,
            o = ModelManager_1.ModelManager.WheelTowerModel.SelectedRound,
            r = [ModelManager_1.ModelManager.WheelTowerModel.SelectedBuff],
            t = ModelManager_1.ModelManager.WheelTowerModel.SelectedRoleList;
        this.RequestChallenge(e, o, r, t)
    }
    RequestChallenge(e, o, r, t) {
        var n = new Protocol_1.Aki.Protocol.nrf;
        n.gG_ = e, n.c5n = o, n.$As = r, n.Xif = [];
        for (const i of t) {
            var a, l = new Protocol_1.Aki.Protocol.orf;
            ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(i) ? l.Q6n = i : (a = ModelManager_1.ModelManager.WheelTowerModel.GetRoleInfo(i), l.Q6n = i, l.Qtm = a.Weapon, l.Kif = a.Phantom), n.Xif.push(l)
        }
        o = new Protocol_1.Aki.Protocol.trf, o.K4s = n, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.trf = o, r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e);
        ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(r.InstId, t), ModelManager_1.ModelManager.WheelTowerModel.BlockEndlessUnlockTips = !0, ModelManager_1.ModelManager.WheelTowerModel.DeleteRecordPopupData()
    }
    async RequestRoleEnergyUpdate() {
        var e = new Protocol_1.Aki.Protocol.qif,
            e = (e.bN_ = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.CycleId, await Net_1.Net.CallAsync(24635, e));
        e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26897) : ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnRoleEnergyUpdateNotify(e.erf))
    }
    async RequestTaskReceive(e) {
        var o, e = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCanReceiveRewardId(e ? 2 : 1);
        0 === e.length ? Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90, "没有可领取的奖励，但意外点击到了领取奖励按钮！") : ((o = new Protocol_1.Aki.Protocol.Uif).Zif = e, (o = await Net_1.Net.CallAsync(19199, o)) ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 29634) : ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnTaskClaim(e) : Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90, "领取奖励请求异常，服务器返回为空！"))
    }
    async RequestResetLevelRecord(e) {
        var o = new Protocol_1.Aki.Protocol.Ldf,
            e = (o.gG_ = e, await Net_1.Net.CallAsync(23999, o));
        e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16016) : Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90, "重置关卡请求异常，服务器返回为空！")
    }
}
exports.WheelTowerController = WheelTowerController;
//# sourceMappingURL=WheelTowerController.js.map