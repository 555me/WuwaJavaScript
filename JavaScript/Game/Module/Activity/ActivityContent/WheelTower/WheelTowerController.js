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
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    WheelTowerSubView_1 = require("./View/WheelTowerSubView"),
    WheelTowerData_1 = require("./WheelTowerData"),
    TAG_WAIT = "WheelTower";
class WheelTowerController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.nye = () => {
            ModelManager_1.ModelManager.WheelTowerModel.CheckInInstanceDungeon() && this.SetBanTimeStop(!0)
        }, this.b6f = e => {
            var o, r = ModelManager_1.ModelManager.WheelTowerModel;
            r.EndlessMode && r.CachedRoundInProgress !== (o = e.UJ_) && (r.CachedRoundInProgress = o, UiManager_1.UiManager.OpenView("WheelTowerRoundTipsView", e.UJ_))
        }, this.lif = o => {
            const r = ModelManager_1.ModelManager.WheelTowerModel;
            var t = r.SelectedRound,
                e = r.IsRoundChallenged(t),
                a = r.GetIsEndlessUnlockedInInstance(),
                n = (a || (e ? (e = {
                    BeforeData: {
                        ScoreRecord: o.kuf,
                        RoundScore: o.Ouf,
                        TotalScore: r.GetRoundTotalScore(t),
                        TeamRoleIdList: r.GetRoundSelectRoleIdList(t),
                        BuffId: r.GetRoundSelectBuffList(t)[0]
                    },
                    AfterData: {
                        ScoreRecord: o.quf,
                        RoundScore: o.Guf,
                        TotalScore: o.quf,
                        TeamRoleIdList: o.jef.Vef.map(e => e.Q6n),
                        BuffId: o.jef.$As[0]
                    },
                    IsEndless: r.EndlessMode,
                    Round: t + 1
                }, r.SetRecordPopupData(e)) : r.ActivityData.OnAddNewRecord(o)), []),
                l = o.$ef.length;
            for (let e = 0; e < l; e++) {
                var i = o.$ef[e],
                    _ = 0 === e ? r.GetRecordPrevBossHpPercentage(t - 1, i.Gef, i.UJ_) : 100;
                n.push({
                    BossInfo: {
                        WaveConfigId: i.Gef,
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
                    CurrentScore: o.Guf,
                    TotalScore: o.quf,
                    BossInfoList: n,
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
            r.EndlessMode ? (e.CenterButtonData = s, e.RightButtonData = d) : a ? (e.CenterButtonData = s, e.RightButtonData = M, e.ShowEndlessUnlockTips = !0) : (a = o.jef.Hef, r.GetBossHpPercentage(a) <= 0 || r.IsLastRoundCheckLimit(o.gG_, t) ? e.RightButtonData = s : (e.CenterButtonData = s, e.RightButtonData = d)), UiManager_1.UiManager.OpenView("WheelTowerResultView", e), this.SetBanTimeStop(!1), r.CachedRoundInProgress = -1
        }, this.Fqf = e => {
            var e = e.dM_;
            e && (e = e.gG_, 0 < ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e).Diff) && (ModelManager_1.ModelManager.WheelTowerModel.BlockEndlessUnlockTips ? ModelManager_1.ModelManager.WheelTowerModel.SetIsEndlessUnlockedInInstance(!0) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("WheelTower_EndlessModeUnlockTips"))
        }, this.Nqf = e => {
            ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnTaskUpdateNotify(e.E$s)
        }, this.Vqf = e => {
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
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    SetBanTimeStop(e) {
        var o = ModelManager_1.ModelManager.WheelTowerModel;
        o.IsTimeStopBanned !== e && ((o.IsTimeStopBanned = e) ? UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag(TAG_WAIT) : UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag(TAG_WAIT))
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(29682, this.lif), Net_1.Net.Register(29243, this.Fqf), Net_1.Net.Register(27676, this.Nqf), Net_1.Net.Register(26958, this.Vqf), Net_1.Net.Register(17354, this.b6f)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(29682), Net_1.Net.UnRegister(29243), Net_1.Net.UnRegister(27676), Net_1.Net.UnRegister(26958), Net_1.Net.UnRegister(17354)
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
            r = new Protocol_1.Aki.Protocol.Mef,
            o = (r.gG_ = o.GetCurrentLevelRecord().gG_, await Net_1.Net.CallAsync(16135, r));
        o && (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 19289) : e())
    }
    RequestSelectedRoundChallenge() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.GetCurrentLevelRecord().gG_,
            o = ModelManager_1.ModelManager.WheelTowerModel.SelectedRound,
            r = [ModelManager_1.ModelManager.WheelTowerModel.SelectedBuff],
            t = ModelManager_1.ModelManager.WheelTowerModel.SelectedRoleList;
        this.RequestChallenge(e, o, r, t)
    }
    RequestChallenge(e, o, r, t) {
        var a = new Protocol_1.Aki.Protocol.Jef;
        a.gG_ = e, a.c5n = o, a.$As = r, a.Vef = [];
        for (const i of t) {
            var n, l = new Protocol_1.Aki.Protocol.zef;
            ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(i) ? l.Q6n = i : (n = ModelManager_1.ModelManager.WheelTowerModel.GetRoleInfo(i), l.Q6n = i, l.Qtm = n.Weapon, l.Nef = n.Phantom), a.Vef.push(l)
        }
        o = new Protocol_1.Aki.Protocol.Kef, o.K4s = a, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.Kef = o, r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e);
        ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(r.InstId, t), ModelManager_1.ModelManager.WheelTowerModel.BlockEndlessUnlockTips = !0, ModelManager_1.ModelManager.WheelTowerModel.DeleteRecordPopupData()
    }
    async RequestRoleEnergyUpdate() {
        var e = new Protocol_1.Aki.Protocol.Lef,
            e = (e.bN_ = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.CycleId, await Net_1.Net.CallAsync(25752, e));
        e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18349) : ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnRoleEnergyUpdateNotify(e.Qef))
    }
    async RequestTaskReceive(e) {
        var o, e = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCanReceiveRewardId(e ? 2 : 1);
        0 === e.length ? Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90, "没有可领取的奖励，但意外点击到了领取奖励按钮！") : ((o = new Protocol_1.Aki.Protocol.Ief).Wef = e, (o = await Net_1.Net.CallAsync(25657, o)) ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 27714) : ModelManager_1.ModelManager.WheelTowerModel.ActivityData.OnTaskClaim(e) : Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90, "领取奖励请求异常，服务器返回为空！"))
    }
    async RequestResetLevelRecord(e) {
        var o = new Protocol_1.Aki.Protocol.Duf,
            e = (o.gG_ = e, await Net_1.Net.CallAsync(23187, o));
        e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27513) : Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90, "重置关卡请求异常，服务器返回为空！")
    }
}
exports.WheelTowerController = WheelTowerController;
//# sourceMappingURL=WheelTowerController.js.map