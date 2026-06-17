"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelPlayReportController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiDefine_1 = require("../../Ui/Define/UiDefine");
class LevelPlayReportController extends UiControllerBase_1.UiControllerBase {
        static OnRegisterNetEvent() {
            Net_1.Net.Register(28349, LevelPlayReportController.kgg)
        }
        static OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(28349)
        }
        static async RequestSimpleTrackReportAsync() {
            var e = Protocol_1.Aki.Protocol.Lp_.create(),
                e = await Net_1.Net.CallAsync(19720, e, UiDefine_1.UI_REQUEST_TIMEOUT);
            return !!e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27467), !1) : (ModelManager_1.ModelManager
                .LevelPlayReportModel.UpdateSimpleReportMsg(e.Gb_), !0))
        }
        static async CheckAndRequestLevelPlayVarAsync(e, o) {
            ModelManager_1.ModelManager.LevelPlayReportModel.HasRequestDetail(e, o) ||
                await LevelPlayReportController.RequestLevelPlayVarAsync(e, o)
        }
        static async RequestLevelPlayVarAsync(e, o) {
            var t = Protocol_1.Aki.Protocol.Gp_.create(),
                t = (t.r6n = e, t._ps = o, await Net_1.Net.CallAsync(28285, t));
            t && (ModelManager_1.ModelManager.LevelPlayReportModel.SetRequestDetailFlag(e, o), t.Q4n !== Protocol_1
                .Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController
                .OpenErrorCodeTipView(t.Q4n, 16969) : ModelManager_1.ModelManager.LevelPlayReportModel
                .UpdateDetailReportMsg(e, o, t.hEs))
        }
        static async RequestPlayPointStateAsync(e, o) {
            var t = Protocol_1.Aki.Protocol.y0_.create(),
                o = (t.xNl = e, t.r6n = o, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 69,
                        "LevelPlayReportController.RequestPlayPointStateAsync"), Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("Map", 69, "y0_", ["", t]), await Net_1.Net.CallAsync(20710, t, UiDefine_1
                        .UI_REQUEST_TIMEOUT));
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 69, "S0_", ["", o]), o && (o.Q4n !== Protocol_1.Aki
                .Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController
                .OpenErrorCodeTipView(o.Q4n, 25501) : ModelManager_1.ModelManager.ExploreProgressModel
                .UpdatePlayPointState(e, o.qb_))
        }
        static async RequestSingleLevelPlayStateListAsync(e, o) {
            var t = new Protocol_1.Aki.Protocol.xR_;
            t.r6n = e, t.Uxs = [o], await this.RequestLevelPlayStateListAsync([t])
        }
        static async RequestLevelPlayStateListAsync(e) {
            var o = Protocol_1.Aki.Protocol.Av_.create(),
                o = (o._Wl = e, await Net_1.Net.CallAsync(26311, o));
            o && (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log.CheckError() && Log_1.Log.Error(
                    "LevelPlayReport", 63, "请求玩法点状态返回失败:", ["ErrorCode:", o.Q4n]) : ModelManager_1.ModelManager
                .LevelPlayReportModel.UpdateLevelPlayStateMsg(e, o.kb_))
        }
        static async RequestLevelPlayRewardsAsync(e, o) {
            var t = Protocol_1.Aki.Protocol.tgf.create(),
                t = (t.r6n = e, t._ps = o, await Net_1.Net.CallAsync(16546, t));
            t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log.CheckError() && Log_1.Log.Error(
                    "LevelPlayReport", 86, "请求玩法点奖励返回失败:", ["ErrorCode:", t.Q4n]) : ModelManager_1.ModelManager
                .LevelPlayReportModel.UpdateLevelPlayRewardsMsg(e, o, t.ogf, t.ngf))
        }
    }(exports.LevelPlayReportController = LevelPlayReportController)
    .kgg = e => {
        ModelManager_1.ModelManager.LevelPlayReportModel.UpdateLevelPlayRewardMsgByNotify(e)
    };
//# sourceMappingURL=LevelPlayReportController.js.map
