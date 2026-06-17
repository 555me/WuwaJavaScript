"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaController = void 0;
const Json_1 = require("../../../Core/Common/Json"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../Activity/ActivityControllerBase"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    PhantomArenaActivityData_1 = require("./PhantomArenaActivityData"),
    PhantomArenaDefine_1 = require("./PhantomArenaDefine"),
    PhantomArenaSubView_1 = require("./Prepare/Entrance/PhantomArenaSubView");
class PhantomArenaController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.nye = () => {
            PhantomArenaController.PostUnlockView()
        }, this.TA1 = e => {
            e && ModelManager_1.ModelManager.PhantomArenaModel.UpdateChallengeInfoByNotify(e)
        }, this.jau = e => {
            if (e) {
                var o = e.e8n,
                    r = e.CMs,
                    t = e.Sg1,
                    n = e.lpf;
                ModelManager_1.ModelManager.PhantomArenaModel.UpdateChallengeInfoBySettleResult(o, r, t, n);
                for (const a of e.mPc) ModelManager_1.ModelManager.PhantomArenaModel
                    .GetPermanentPhantomArenaActivityData()
                    ?.UpdateChallengeFinishConditions(a.yg1, a.qS_)
            }
        }, this.RA1 = e => {
            e && ModelManager_1.ModelManager.PhantomArenaModel.UpdateMasterInfoByNotify(e)
        }, this.LA1 = e => {
            if (e) {
                ModelManager_1.ModelManager.PhantomArenaModel.AddBadgeListByNotify(e);
                for (const o of e.mg1) ModelManager_1.ModelManager.PhantomArenaModel.BadgeUnlockQueue.push(o
                    .Ig1);
                ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ||
                    PhantomArenaController.PostUnlockView()
            }
        }, this.wA1 = e => {
            e && ModelManager_1.ModelManager.PhantomArenaModel.UpdateBadgeRewardByNotify(e)
        }, this.AA1 = e => {
            e && ModelManager_1.ModelManager.PhantomArenaModel.UpdateCardRewardByNotify(e)
        }, this.PA1 = e => {
            if (e) {
                if (ModelManager_1.ModelManager.PhantomArenaModel.AddRoleByNotify(e), !ControllerHolder_1
                    .ControllerHolder.GameModeController.IsInInstance() || PhantomArenaController
                    .CheckInPhantomArenaDungeon())
                    for (const o of e.pg1) ConfigManager_1.ConfigManager.PhantomArenaConfig
                        .GetPhantomBattleCardRole(o.xg1)
                        .IsTrail || ModelManager_1.ModelManager.PhantomArenaModel.RoleUnlockQueue.push(o
                            .xg1);
                ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ||
                    PhantomArenaController.PostUnlockView()
            }
        }, this.yV1 = e => {
            if (e) {
                if (!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance())
                    for (const n of e.gg1) {
                        var o = n.wg1,
                            r = ModelManager_1.ModelManager.PhantomArenaModel.IsCardUnlock(o),
                            t = n.K6n,
                            r = (!r && t && ModelManager_1.ModelManager.PhantomArenaModel.CardUnlockQueue
                                .push(o), ModelManager_1.ModelManager.PhantomArenaModel.IsCardOutlookUnlock(
                                    o)),
                            t = n.Ag1;
                        !r && t && ModelManager_1.ModelManager.PhantomArenaModel.CardOutlookUnlockQueue
                            .push(o)
                    }
                ModelManager_1.ModelManager.PhantomArenaModel.AddCardListByNotify(e), PhantomArenaController
                    .PostUnlockView()
            }
        }, this.Pou = e => {
            e && ModelManager_1.ModelManager.PhantomArenaModel.UpdateTaskInfo(e)
        }
    }
    OnGetIsOpeningActivityRelativeView() {
        throw new Error("Method not implemented.")
    }
    OnOpenView(e) {
        e.GetPreGuideQuestFinishState() ? ControllerHolder_1.ControllerHolder.PhantomArenaBattleController
            .OpenPhantomArenaMapEntrance() : UiManager_1.UiManager.OpenView("QuestView", e
                .GetUnFinishPreGuideQuestId())
    }
    async OnOpenSubView(e, o) {
        return "PhantomArenaEntranceView" === e ? (ModelManager_1.ModelManager.PhantomArenaModel
            .EntranceOpenQueue = !0, PhantomArenaController.u5g = o, PhantomArenaController
        .PostUnlockView(), Promise.resolve(!0)) : Promise.resolve(!1)
    }
    OnGetActivityResource(e) {
        return "UiItem_SoundRemnantArenaMain"
    }
    OnCreateSubPageComponent(e) {
        return new PhantomArenaSubView_1.PhantomArenaSubView
    }
    OnCreateActivityData(e) {
        return new PhantomArenaActivityData_1.PhantomArenaActivityData
    }
    OnRegisterNetEvent() {
        PhantomArenaController.jSf || (Net_1.Net.Register(28377, this.TA1), Net_1.Net.Register(26166, this.jau),
            Net_1.Net.Register(23661, this.RA1), Net_1.Net.Register(25734, this.LA1), Net_1.Net.Register(
                20518, this.wA1), Net_1.Net.Register(26040, this.AA1), Net_1.Net.Register(18999, this.PA1),
            Net_1.Net.Register(29189, this.yV1), Net_1.Net.Register(19838, this.Pou), PhantomArenaController
            .jSf = !0)
    }
    OnUnRegisterNetEvent() {
        PhantomArenaController.jSf && (Net_1.Net.UnRegister(28377), Net_1.Net.UnRegister(26166), Net_1.Net
            .UnRegister(23661), Net_1.Net.UnRegister(25734), Net_1.Net.UnRegister(20518), Net_1.Net
            .UnRegister(26040), Net_1.Net.UnRegister(18999), Net_1.Net.UnRegister(29189), Net_1.Net
            .UnRegister(19838), PhantomArenaController.jSf = !1)
    }
    OnAddEvents() {
        PhantomArenaController.bJd || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this
            .nye), PhantomArenaController.bJd = !0)
    }
    OnRemoveEvents() {
        PhantomArenaController.bJd && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this
            .nye), PhantomArenaController.bJd = !1)
    }
    OnShowActivityFirstUnlockView(e) {
        ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(34)
    }
    static CheckInPhantomArenaDungeon() {
        var e;
        return !!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && (e = ModelManager_1
            .ModelManager.CreatureModel.GetInstanceId(), 36 === ConfigManager_1.ConfigManager
            .InstanceDungeonConfig.GetConfig(e)
            ?.InstSubType)
    }
    static TaskRewardRequest(o) {
        var e = new Protocol_1.Aki.Protocol.ff1;
        e.gps = o, Net_1.Net.Call(17570, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28825) : ModelManager_1
                .ModelManager.PhantomArenaModel.UpdateTaskByIds([o]))
        })
    }
    static TaskAllRewardRequest(e) {
        e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetTaskConfigById(e);
        if (e) {
            const o = ModelManager_1.ModelManager.PhantomArenaModel.GetAllCanReceiveTaskIdsByTabId(e.ActivityId,
                e.TaskType);
            e = new Protocol_1.Aki.Protocol.KJm;
            e.gps = o, Net_1.Net.Call(22592, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16125) : ModelManager_1
                    .ModelManager.PhantomArenaModel.UpdateTaskByIds(o))
            })
        }
    }
    static MasterLevelMultiRewardRequest(o, r) {
        var e = new Protocol_1.Aki.Protocol.d8u;
        e.Mg1 = o, e.w6n = r, Net_1.Net.Call(15285, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18480) : ModelManager_1
                .ModelManager.PhantomArenaModel.UpdateMasterLevelByConfigIds(o, r))
        })
    }
    static BadgeRewardRequest(o, e) {
        var r = new Protocol_1.Aki.Protocol.Mf1;
        r.w6n = e, r.Lg1 = o, Net_1.Net.Call(26707, r, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28825) : ModelManager_1
                .ModelManager.PhantomArenaModel.UpdateBadgeRewardByIds(o))
        })
    }
    static CardOutLookUpRequest(o, r) {
        var e = new Protocol_1.Aki.Protocol.Tf1;
        e.J7n = o, Net_1.Net.Call(29120, e, e => {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager
                    .PhantomArenaModel.OnCardOutlookUnlock(o), ModelManager_1.ModelManager
                    .PhantomArenaModel.CardOutlookUnlockQueue.push(o), PhantomArenaController
                    .PostUnlockView(), r?.(o)) : ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21589))
        })
    }
    static CardRewardRequest(o, e) {
        var r = new Protocol_1.Aki.Protocol.Lf1;
        r.w6n = e, r.I51 = o, Net_1.Net.Call(16429, r, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28825) : ModelManager_1
                .ModelManager.PhantomArenaModel.UpdateCardRewardByIds(o))
        })
    }
    static RoleRewardRequest(o, r) {
        var e = new Protocol_1.Aki.Protocol.Pf1;
        e.xg1 = o, Net_1.Net.Call(20890, e, e => {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager
                    .PhantomArenaModel.OnRoleReward(o), r?.(o)) : ControllerHolder_1
                .ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21589))
        })
    }
    static CardGroupAddRequest(e, o, r, t) {
        var n = new Protocol_1.Aki.Protocol.Df1;
        n.H8n = e, n.Ug1 = o, n.w6n = r, Net_1.Net.Call(15874, n, e => {
            var o;
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? e.OC1 ? (o = e.OC1, ModelManager_1
                    .ModelManager.PhantomArenaModel.AddProtocolDeckInfo(o, r), t?.(o.c5n)) : Log_1
                .Log.CheckError() && Log_1.Log.Error("PhantomArena", 43, "创建卡组时服务器返回数据为空") :
                ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n,
                    21169))
        })
    }
    static CardGroupDeleteRequest(o, r, t) {
        var e = new Protocol_1.Aki.Protocol.$41;
        e.c5n = o, e.w6n = r, Net_1.Net.Call(26537, e, e => {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager
                    .PhantomArenaModel.UpdateDeckList(e.OC1, r), ModelManager_1.ModelManager
                    .PhantomArenaModel.SetLastUsedCardDeckServerId(e.dK1, r), t?.(o)) :
                ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n,
                    15343))
        })
    }
    static CardGroupUpdateRequest(r, e, t, n) {
        var o = new Protocol_1.Aki.Protocol.kf1;
        o.c5n = r, o.Ug1 = e, o.w6n = t, Net_1.Net.Call(19541, o, e => {
            var o;
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (o = e.OC1) ? (ModelManager_1.ModelManager
                    .PhantomArenaModel.UpdateProtocolDeckInfo(o, t), n?.(r)) : Log_1.Log
                .CheckError() && Log_1.Log.Error("PhantomArena", 43, "更新卡组时服务器返回数据为空") :
                ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n,
                    24255))
        })
    }
    static CardUnlockRequest(o, r) {
        var e = new Protocol_1.Aki.Protocol.Q41;
        e.J7n = o, Net_1.Net.Call(24705, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16804) : r?.(o))
        })
    }
    static async ReChallengeRequestAsync(e) {
        var o = new Protocol_1.Aki.Protocol.p1u,
            e = (o.e8n = e, await Net_1.Net.CallAsync(23158, o));
        if (e) return e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21242), e
    }
    static PostUnlockView() {
        var e;
        return !(UiManager_1.UiManager.IsViewOpen("PhantomArenaRoleUnlockView") || UiManager_1.UiManager
            .IsViewOpen("PhantomArenaBadgeUnlockView") || UiManager_1.UiManager.IsViewOpen(
                "PhantomArenaCardsRewardView") || UiManager_1.UiManager.IsViewOpen(
                "PhantomArenaCardOutlookRewardView") || ControllerHolder_1.ControllerHolder
            .GameModeController.IsInInstance() || (0 < ModelManager_1.ModelManager.PhantomArenaModel
                .RoleUnlockQueue.length ? (UiManager_1.UiManager.OpenView("PhantomArenaRoleUnlockView"),
                0) : 0 < (e = ModelManager_1.ModelManager.PhantomArenaModel.CardUnlockQueue)
                .length ? (ControllerHolder_1.ControllerHolder.PhantomArenaBattleController
                    .PhantomBattleResultShowCards(e, () => {
                        PhantomArenaController.PostUnlockView()
                    }), 0) : 0 < ModelManager_1.ModelManager.PhantomArenaModel.CardOutlookUnlockQueue
                .length ? (UiManager_1.UiManager.OpenView("PhantomArenaCardOutlookRewardView"), 0) : 0 <
                ModelManager_1.ModelManager.PhantomArenaModel.BadgeUnlockQueue.length ? (UiManager_1
                    .UiManager.OpenView("PhantomArenaBadgeUnlockView"), 0) : ModelManager_1.ModelManager
                .PhantomArenaModel.EntranceOpenQueue && 0 !== PhantomArenaController.u5g && (UiManager_1
                    .UiManager.OpenView("PhantomArenaEntranceView", PhantomArenaController.u5g),
                    ModelManager_1.ModelManager.PhantomArenaModel.EntranceOpenQueue = !1,
                    PhantomArenaController.u5g = 0)))
    }
    static OpenPhantomArenaConfirmBoxView(e, o = !1) {
        e.CustomPopType = 10, e.CustomResourceId = o ? "UiItem_SoundRemnantArenaTipsInfo_New" :
            "UiItem_SoundRemnantArenaTipsInfo", ControllerHolder_1.ControllerHolder.ConfirmBoxController
            .ShowConfirmBoxNew(e)
    }
    static UpdateCardDetailLockState(e) {
        var o, r, t, n;
        e.IsUnLocked ? (e.UnlockBtnItem.SetActive(!1), e.TipText.SetUIActive(!1), e.LockTipItem.SetUIActive(!
            1)) : (o = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e.CardId))
            .EnableBuy ? (t = ModelManager_1.ModelManager.PhantomArenaModel.IsNewPhantomArenaActivity(o
                .ActivityId) ? 10138 : 10091, ModelManager_1.ModelManager.FunctionModel.IsOpen(t) ? (t = o
                .UnlockConsumeItems[0].ItemId, n = (r = o.UnlockConsumeItems[0].Count) <= ModelManager_1
                .ModelManager.InventoryModel.GetItemCountByConfigId(t), e.TipText.SetUIActive(!0), e
                .LockTipItem.SetUIActive(!1), e.UnlockBtnItem.SetActive(!0), e.UnlockBtnItem.SetEnableClick(
                    n), e.UnlockBtnItem.SetRedDotVisible(e.ShowUnlockRedDotWhenCanUnlock && n), e
                .UnlockBtnItem.SetLocalTextNew("PhantomBattle_1010"), t = ConfigManager_1.ConfigManager
                .ItemConfig.GetConfig(t)
                .IconSmall, n = n ? "PhantomBattle_1012" : "PhantomBattle_1011", LguiUtil_1.LguiUtil
                .SetLocalTextNew(e.TipText, n, t, r)) : (e.TipText.SetUIActive(!1), e.LockTipItem
                .SetUIActive(!1), e.UnlockBtnItem.SetActive(!0), e.UnlockBtnItem.SetEnableClick(!1), e
                .UnlockBtnItem.SetLocalTextNew("GenericPrompt_Unlocked_TipsText"))) : (e.LockTipItem
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(e.LockTipText, o.ConditionDesc), e.TipText
                .SetUIActive(!1), e.UnlockBtnItem.SetActive(!1))
    }
    static ReportDeckUpdate(e) {
        var o = new LogReportDefine_1.PhantomArenaDeckUpdateEvent,
            r = e.DeckInfo,
            t = (o.i_activity_id = e.ActivityId, o.i_deck_order = r.GetDeckServerId() + 1, o.s_deck_name = r
                .GetDeckName(), o.i_operation = e.Operation, r.GetCardSlotList()),
            n = new Map;
        for (const M of t) {
            var a = M.CardId,
                l = M.Cost;
            let o = n.get(l);
            o || (o = new PhantomArenaDefine_1.PhantomArenaReportCardInfo(l), n.set(l, o));
            for (let e = 0; e < M.Count; e++) o.CardIdList.push(a)
        }
        o.o_deck_info = [...n.values()], o.i_build_id = e.LastQuicklyBuildId;
        var _, i, d = [];
        for ([_, i] of e.QuicklyBuildDeckUseTimes) 0 < i && d.push(_ + ":" + i);
        o.o_build_click = d.join(), o.i_deck_status = r.GetCanUse() ? 1 : 0;
        t = r.GetFieldCardConditionCurNum(), e = r.GetFieldCardConditionTargetNum();
        o.i_special_effect = 0 !== e && e <= t ? 1 : 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LogReport",
                43, "卡组构筑埋点：", ["logData", Json_1.Json.Stringify(o) ?? ""]), ControllerHolder_1.ControllerHolder
            .LogReportController.LogReport(o)
    }
    static OpenDeckBuilderCardInfoViewWithoutOutlookTab(e) {
        e = {
            CurCardId: e,
            NeedOutlookTab: !1
        };
        UiManager_1.UiManager.OpenView("DeckBuilderCardInfoView", e)
    }
    static RequestCheckCardSkillUnlock(o, r) {
        var e, t;
        o.GetFieldCardSlot() && (e = new Protocol_1.Aki.Protocol.aGm, t = o.GetCardIdList(), e.mGm = t, Net_1
            .Net.Call(15200, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21375) : (o
                        .SetFieldCardConditionProgress(e.cGm, e.uGm), r(e)))
            }))
    }
    static CreateTempActivityData() {
        var e = new Protocol_1.Aki.Protocol.fks;
        e.s5n = 105200001, e.h5n = 52, e.cg1 = new Protocol_1.Aki.Protocol.cg1, ModelManager_1.ModelManager
            .ActivityModel.OnActivityUpdate([e])
    }
}
exports.PhantomArenaController = PhantomArenaController, (_a = PhantomArenaController)
    .bJd = !1, PhantomArenaController.jSf = !1, PhantomArenaController.u5g = 0, PhantomArenaController
    .CardGroupNameRequest = async (e, o, r) => {
        var t = new Protocol_1.Aki.Protocol.qf1,
            e = (t.H8n = e, t.c5n = o, t.w6n = r, await Net_1.Net.CallAsync(28826, t));
        return e ? (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23945) : (o = e.OC1) ? ModelManager_1.ModelManager
            .PhantomArenaModel.UpdateProtocolDeckInfo(o, r) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "PhantomArena", 43, "卡组重命名时服务器返回数据为空"), e.Q4n) : Protocol_1.Aki.Protocol.Q4n.Proto_UnKnownError
    };
//# sourceMappingURL=PhantomArenaController.js.map
