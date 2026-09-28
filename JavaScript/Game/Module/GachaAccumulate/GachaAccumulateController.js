"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaAccumulateController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
GachaAccumulateDefine_1 = require("./GachaAccumulateDefine");
class GachaAccumulateController extends UiControllerBase_1.UiControllerBase
{
    static OnInit()
    {
        return !0
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnOpenGachaChanged; this.Rqp)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnOpenGachaChanged; this.Rqp)
    }
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(19571, GachaAccumulateController.Lqp)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(19571)
    }
    static async RequestAccumulateInfoAsync(e)
    {
        var t = ModelManager_1.ModelManager.GachaAccumulateModel.CheckAccumulateIfNeedRequest(e);
        0 !== e && t && ((t = Protocol_1.Aki.Protocol.QEp.create()).iIp = e, (t = await Net_1.Net.CallAsync(22393, t)) ? t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 20853) : (t = t.aIp) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 96, "[通用卡池累抽] 主动拉取成功", ["累抽组", e], ["奖励档位数", t.rIp?.nIp?.length ?? 0]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 28, "[GachaAccumulateController] 累抽信息请求成功", ["AccumulateId", e]), ModelManager_1.ModelManager.GachaAccumulateModel.UpdateAccumulateInfo(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GachaAccumulateDataUpdate, t.iIp ?? 0)) : Log_1.Log.CheckError() && Log_1.Log.Error("Gacha", 28, "[GachaAccumulateController] Response 中 Proto_GachaAccumulateInfo 为空") : Log_1.Log.CheckError() && Log_1.Log.Error("Gacha", 28, "[GachaAccumulateController] 请求累抽信息失败，响应为空"))
    }
    static async ClaimAccumulateRewardAsync(e, t; a = [])
    {
        var o;
        return 0 === t.length ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Gacha", 28, "[GachaAccumulateController] 领取奖励 rewardIds 为空"), !1) : ((o = Protocol_1.Aki.Protocol.zEp.create()).iIp = e; o.N6n = t; o.N9n = a, (a = await Net_1.Net.CallAsync(29657, o)) ? a.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(a.Q4n, 19810), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 28, "[GachaAccumulateController] 累抽奖励领取成功", ["AccumulateId", e], ["RewardIds", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GachaAccumulateRewardClaimed, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GachaAccumulateRedDot), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Gacha", 28, "[GachaAccumulateController] 领取累抽奖励失败，响应为空"), !1))
    }
    static async GetResonantChainOptionLimitInfoAsync()
    {
        var e = Protocol_1.Aki.Protocol.PB0.create();
        e = await Net_1.Net.CallAsync(18010, e);
        if (e) return new GachaAccumulateDefine_1.ResonantChainOptionLimitInfo(e.UB0, e);
        Log_1.Log.CheckError() && Log_1.Log.Error("Gacha", 28, "[GachaAccumulateController] 获取共鸣链选项限制信息失败，响应为空")
    }
}
exports.GachaAccumulateController = GachaAccumulateController, (_a = GachaAccumulateController).Rqp = async () =>
{
    var e = ModelManager_1.ModelManager.GachaModel.GachaInfoArray;
    if (e)
    {
        var t = new Array;
        for (const a of e) !t.includes(a.GachaAccumulateId) && 0 < a.GachaAccumulateId && t.push(a.GachaAccumulateId);
        for (const o of t) await _a.RequestAccumulateInfoAsync(o)
    }
};
GachaAccumulateController.Lqp = e =>
{
    e = e.aIp;
    e ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 96, "[通用卡池累抽] 收到服务端推送", ["累抽组", e.iIp ?? 0], ["奖励档位数", e.rIp?.nIp?.length ?? 0]), ModelManager_1.ModelManager.GachaAccumulateModel.UpdateAccumulateInfo(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GachaAccumulateRedDot), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GachaAccumulateDataUpdate, e.iIp ?? 0)) : Log_1.Log.CheckError() && Log_1.Log.Error("Gacha", 28, "[GachaAccumulateController] Notify 中 Proto_GachaAccumulateInfo 为空")
};
//# sourceMappingURL=GachaAccumulateController.js.map
