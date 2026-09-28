"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WeekCardController = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../Core/Net/Net");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase");
class WeekCardController extends UiControllerBase_1.UiControllerBase
{
    static OnInit()
    {
        return !0
    }
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(16179; this.dLg)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(16179)
    }
    static async RequestWeekCardInfo(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 96, "[周卡] 发送 WeekCardInfoRequest", ["WeekCardIds", e]);
        var r = Protocol_1.Aki.Protocol.akf.create();
        e = (r.fA0 = [e], await Net_1.Net.CallAsync(15779, r));
        r = e?.gA0 ?? [];
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 96, "[周卡] WeekCardInfoResponse 返回", ["ErrorCode", e?.Q4n ?? -1], ["卡片数量", r.length], ["WeekCardIds", r.map(e => e.ukf).join(",")]), !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 19836) && (ModelManager_1.ModelManager.WeekCardModel.SetWeekCardInfos(r), !0)
    }
    static async RequestWeekCardReward(e)
    {
        var r = Protocol_1.Aki.Protocol.lkf.create();
        e = (r.mkf = e, await Net_1.Net.CallAsync(15854, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 21630)
    }
}(exports.WeekCardController = WeekCardController).dLg = e =>
{
    e = e?.gA0 ?? [];
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 96, "[周卡] 收到 EffectiveWeekCardInfoNotify", ["卡片数量", e.length], ["WeekCardIds", e.map(e => e.ukf).join(",")]), ModelManager_1.ModelManager.WeekCardModel.SetWeekCardInfos(e)
};
//# sourceMappingURL=WeekCardController.js.map
