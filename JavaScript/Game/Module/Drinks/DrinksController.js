"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksController = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    UiManager_1 = require("../../Ui/UiManager"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine");
class DrinksController extends UiControllerBase_1.UiControllerBase {
    static OpenMainView(e) {
        UiManager_1.UiManager.OpenView("DrinksSelectRoleView", e)
    }
    static async SelectRoleAndPlaySeq(e, r, o) {
        var a, t = ModelManager_1.ModelManager.DrinksModel,
            n = (t.GameplayIsMainQuest = void 0 !== o, await this.RequestMixDrinkRoleInvite(e));
        return n ? (a = ModelManager_1.ModelManager.DrinksModel.GetSceneController(), t.GameplayOpenWay = r, t
            .InitGame(e, o), a.UpdateCupActor(void 0, 0)) : UiLayer_1.UiLayer.SetShowMaskLayer(
            "DrinksSelectRoleView", !1), n
    }
    static OpenPlayView() {
        UiManager_1.UiManager.OpenView("DrinksGameplayView")
    }
    static async RequestMixDrinkSettle() {
        var e = ModelManager_1.ModelManager.DrinksModel,
            r = e.GetCurrentPlayData(),
            o = Protocol_1.Aki.Protocol.w7f.create(),
            [a] = (o.E7f = r.RequireId, o.I7f = r.DrinkBase, o.b7f = r.Ornament, e.GetRoleState()),
            o = (o.R7f = a, r.Batching && (o.T7f = r.Batching), await Net_1.Net.CallAsync(24912, o));
        return !!o && (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 27136), Log_1.Log.CheckError() && Log_1.Log
            .Error("Drinks", 77, "Error LikenessScore", ["data", r], ["like", a]), !1) : (o = e
            .GetRoleId(), r = e.GetLikenessMax(), this.ReportDrinksGameplayResult(), e.SetUnlockConfig(
                o, 0 < a, r <= a), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnDrinksUnlockClickedNotify), !0))
    }
    static async RequestMixDrinkRoleInvite(e) {
        var r = Protocol_1.Aki.Protocol.vGg.create(),
            r = (r.Q6n = e, await Net_1.Net.CallAsync(27075, r));
        return !!r && (r.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(r.Q4n, 17998), !1) : (ModelManager_1.ModelManager
            .DrinksModel.GameplayStamp = TimeUtil_1.TimeUtil.GetServerTimeStamp(), this
            .ReportDrinksGameplayInvite(), ModelManager_1.ModelManager.DrinksModel.SetUnlockConfig(e,
                void 0, void 0), !0))
    }
    static async RequestMixDrinkRoleReward(e, r) {
        var o = Protocol_1.Aki.Protocol.A4g.create(),
            e = (o.k4g = e, await Net_1.Net.CallAsync(16103, o));
        return !!e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27052), !1) : (ModelManager_1.ModelManager
            .DrinksModel.SetRewardReceived(r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnDrinksUnlockClickedNotify), !0))
    }
    static async GmTestScoreCheck() {
        var o = [...ConfigManager_1.ConfigManager.DrinksConfig.GetRequireListByRole(1207), ...ConfigManager_1
                .ConfigManager.DrinksConfig.GetRequireListByRole(1409), ...ConfigManager_1.ConfigManager
                .DrinksConfig.GetRequireListByRole(1209)
            ],
            a = ConfigManager_1.ConfigManager.DrinksConfig.GetAllDrinkBase(),
            t = ConfigManager_1.ConfigManager.DrinksConfig.GetAllBatching(),
            n = ConfigManager_1.ConfigManager.DrinksConfig.GetAllOrnament();
        for (let r = 0; r < a.length; r++) {
            var i = {
                RequireId: 0,
                DrinkBase: [],
                Ornament: 0,
                Batching: []
            };
            for (let e = r; e < a.length; e++) {
                i.DrinkBase = [a[r].Id, a[e].Id];
                for (let r = -1; r < t.length; r++) {
                    var l = []; - 1 !== r && l.push(t[r].Id);
                    for (let e = r; e < t.length; e++) {
                        var _ = [...l];
                        e !== r && _.push(t[e].Id), i.Batching = _;
                        for (const s of n) {
                            i.Ornament = s.Id;
                            for (const g of o) i.RequireId = g.Id, ModelManager_1.ModelManager.DrinksModel
                                .GmTestCode(i, g.RoleId), await DrinksController.RequestMixDrinkSettle()
                        }
                    }
                }
            }
        }
    }
    static GmTestCupActor(e) {
        var r = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("Cups"), 0);
        r && ModelManager_1.ModelManager.DrinksModel.GetSceneController()
            .UpdateWaterById(r, e, [], 1207, !1, !0)
    }
    static ReportDrinksGameplayInvite() {
        var e = new LogReportDefine_1.DrinksGameplayInviteLogEvent,
            r = ModelManager_1.ModelManager.DrinksModel,
            o = ModelManager_1.ModelManager.SpringManorModel.ActivityData,
            a = r.GetRoleId();
        e.i_activity_id = o.Id, e.i_role_id = a, e.i_inst_id = r.GameplayOpenWay, r.GameplayIsMainQuest ? e
            .i_first_pass = 0 : (o = o.GetDrinksProgressMap())
            .has(a) ? (e.i_first_pass = o.get(a)
                .FirstPass ? 3 : 2, r.GameplayFirstInvite = !1) : (e.i_first_pass = 1, r.GameplayFirstInvite = !
                0), e.s_trace_id = String(r.GameplayStamp), ControllerHolder_1.ControllerHolder
            .LogReportController.LogReport(e)
    }
    static ReportDrinksGameplayResult() {
        var e = new LogReportDefine_1.DrinksGameplayResultLogEvent,
            r = ModelManager_1.ModelManager.DrinksModel,
            o = ModelManager_1.ModelManager.SpringManorModel.ActivityData,
            a = r.GetRoleId(),
            t = r.GetCurrentPlayData(),
            o = (e.i_activity_id = o.Id, e.i_role_id = a, e.i_inst_id = r.GameplayOpenWay, o
                .GetDrinksProgressMap()),
            [n, i] = r.GetRoleState(),
            l = r.GetLikenessMax(),
            o = (r.GameplayIsMainQuest ? e.i_first_pass = 0 : r.GameplayFirstInvite ? e.i_first_pass = 1 : e
                .i_first_pass = o.get(a)
                .FirstPass ? 3 : 2, e.i_result = n <= 0 ? 1 : l <= n ? 3 : 2, ConfigManager_1.ConfigManager
                .DrinksConfig.GetDrinkBase(t.DrinkBase[0])),
            a = (e.i_first_tab = o.DrinkId, e.i_first_count = o.QTENum, ConfigManager_1.ConfigManager
                .DrinksConfig.GetDrinkBase(t.DrinkBase[1]));
        e.i_second_tab = a.DrinkId, e.i_second_count = a.QTENum, e.i_third_tab = t.Batching && 0 < t.Batching
            .length ? t.Batching[0] : -1, e.i_fourth_tab = t.Batching && 1 < t.Batching.length ? t.Batching[1] :
            -1, e.i_fifth_tab = 0 === t.Ornament ? -1 : t.Ornament, e.i_cost_time = (TimeUtil_1.TimeUtil
                .GetServerTimeStamp() - r.GameplayStamp) * TimeUtil_1.TimeUtil.Millisecond, e.i_require_id = t
            .RequireId, e.o_score_buff = [];
        for (const _ of i) e.o_score_buff.push(_.Completed ? 1 : 0);
        e.s_trace_id = String(r.GameplayStamp), ControllerHolder_1.ControllerHolder.LogReportController
            .LogReport(e)
    }
}
exports.DrinksController = DrinksController;
//# sourceMappingURL=DrinksController.js.map
