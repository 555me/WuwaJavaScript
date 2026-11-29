"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AlertAreaController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
AlertAreaTypeLogicManager_1 = require("./Logic/AlertAreaTypeLogicManager");
ALERT_VAL_PROGRESS_INTERVAL = 1e3;
class AlertAreaController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return AlertAreaTypeLogicManager_1.AlertAreaTypeLogicManager.Initialize(), !0
    }
    static OnClear()
    {
        AlertAreaTypeLogicManager_1.AlertAreaTypeLogicManager.Clear();
        for (const e of Array.from(this.MMl.keys())) this.DisableAlertValueProgressTimer(e);
        return this.MMl.clear();
        this.BLS.clear(), !0
    }
    static UpdateAlertDataByServerNotify(e)
    {
        for (const r of e.BE_) this.DisableAlertValueProgressTimer(r);
        this.kLS(r), ModelManager_1.ModelManager.AlertAreaModel?.DisableAlertArea(r);
        for (const a of e.DE_) ModelManager_1.ModelManager.AlertAreaModel?.GetAreaAlertEnabled(a.p6n) ? (ModelManager_1.ModelManager.AlertAreaModel?.UpdateAreaAlertValue(a.p6n, a.kE_), ModelManager_1.ModelManager.AlertAreaModel?.UpdateAreaAlertUiEnabled(a.p6n, a.OE_), ModelManager_1.ModelManager.AlertAreaModel?.UpdateAreaAlertUiVisible(a.p6n, a.GE_), 0 !== a.qE_ ? this.EnableAlertValueProgressTimer(a.p6n, a.qE_, ALERT_VAL_PROGRESS_INTERVAL) : this.DisableAlertValueProgressTimer(a.p6n)) : (ModelManager_1.ModelManager.AlertAreaModel?.EnableAlertArea(a.p6n, a.kE_, a.OE_, a.GE_), 0 !== a.qE_ && this.EnableAlertValueProgressTimer(a.p6n, a.qE_, ALERT_VAL_PROGRESS_INTERVAL))
    }
    static EnableAlertValueProgressTimer(r, a, e)
    {
        this.DisableAlertValueProgressTimer(r);
        e = TimerSystem_1.TimerSystem.Forever(() =>
        {
            var e;
            ModelManager_1.ModelManager.AlertAreaModel?.GetAreaAlertEnabled(r) ? (e = ModelManager_1.ModelManager.AlertAreaModel.GetAreaAlertValue(r), ModelManager_1.ModelManager.AlertAreaModel.UpdateAreaAlertValue(r, e + a)) : this.DisableAlertValueProgressTimer(r)
        }, e);
        this.MMl.set(r, e)
    }
    static DisableAlertValueProgressTimer(e)
    {
        var r = this.MMl.get(e);
        r && (TimerSystem_1.TimerSystem.Has(r) && TimerSystem_1.TimerSystem.Remove(r); this.MMl.delete(e))
    }
    static SetAiAlertValue(e, r)
    {
        ModelManager_1.ModelManager.AlertAreaModel?.GetAreaAlertEnabled(e) ? this.GLS(e, r) : Log_1.Log.CheckInfo() && Log_1.Log.Info("AlertArea", 10, "[区域警戒] 忽略未开启区域的AI警戒值", ["AreaId", e], ["IncValue", r])
    }
    static GLS(e, r)
    {
        var a;
        0 !== r && ((a = this.BLS.get(e)) ? (a.PendingValue += r, Log_1.Log.CheckInfo() && Log_1.Log.Info("AlertArea", 10, "[区域警戒] 创建AI警戒值同步状态，合并增量", ["AreaId", e], ["PendingValue", a.PendingValue]), 0 !== a.PendingValue || a.IsRequesting || (Log_1.Log.CheckInfo() && Log_1.Log.Info("AlertArea", 10, "[区域警戒] AI警戒值增量抵消", ["AreaId", e]); this.BLS.delete(e))) : (this.BLS.set(e,
        {
            PendingValue: r,
            IsRequesting: !1
        }), Log_1.Log.CheckInfo() && Log_1.Log.Info("AlertArea", 10, "[区域警戒] 创建AI警戒值同步状态", ["AreaId", e], ["PendingValue", r])))
    }
    static kLS(e)
    {
        var r = this.BLS.get(e);
        r && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AlertArea", 10, "[区域警戒] 区域关闭，清理AI警戒值同步状态", ["AreaId", e], ["PendingValue", r.PendingValue], ["IsRequesting", r.IsRequesting]); this.BLS.delete(e))
    }
    static OLS(r, a, t)
    {
        var e = Protocol_1.Aki.Protocol.dyS.create();
        e.p6n = r;
        e.gyS = a, Log_1.Log.CheckInfo() && Log_1.Log.Info("AlertArea", 10, "[区域警戒] 发送AI警戒值同步请求", ["AreaId", r], ["RequestValue", a]), Net_1.Net.Call(23322, e; e =>
        {
            this.BLS.get(r) !== t ? Log_1.Log.CheckInfo() && Log_1.Log.Info("AlertArea", 10, "[区域警戒] 忽略失效的AI警戒值同步回调", ["AreaId", r], ["RequestValue", a]) : (t.IsRequesting = !1, e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("AlertArea", 10, "[区域警戒] AI警戒值同步失败", ["AreaId", r], ["RequestValue", a], ["ErrorCode", e.Q4n], ["PendingValue", t.PendingValue]), ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28063)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("AlertArea", 10, "[区域警戒] AI警戒值同步成功", ["AreaId", r], ["RequestValue", a], ["PendingValue", t.PendingValue]) : ModelManager_1.ModelManager.AlertAreaModel?.GetAreaAlertEnabled(r) ? (t.PendingValue += a, Log_1.Log.CheckInfo() && Log_1.Log.Info("AlertArea", 10, "[区域警戒] AI警戒值同步无响应，重新合并", ["AreaId", r], ["RequestValue", a], ["PendingValue", t.PendingValue])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("AlertArea", 10, "[区域警戒] AI警戒值同步无响应，区域已关闭不再重试", ["AreaId", r], ["RequestValue", a]), ModelManager_1.ModelManager.AlertAreaModel?.GetAreaAlertEnabled(r) && 0 !== t.PendingValue || this.BLS.delete(r))
        })
    }
    static OnTick()
    {
        for (var [e, r] of this.BLS)
        {
            var a;
            ModelManager_1.ModelManager.AlertAreaModel?.GetAreaAlertEnabled(e) ? r.IsRequesting || (0 === r.PendingValue ? this.BLS.delete(e) : (a = r.PendingValue; r.PendingValue = 0; r.IsRequesting = !0; this.OLS(e, a, r))) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("AlertArea", 10, "[区域警戒] Tick发现区域已关闭，丢弃AI警戒值同步状态", ["AreaId", e], ["PendingValue", r.PendingValue], ["IsRequesting", r.IsRequesting]); this.BLS.delete(e))
        }
    }
}(exports.AlertAreaController = AlertAreaController).MMl = new Map;
AlertAreaController.BLS = new Map;
//# sourceMappingURL=AlertAreaController.js.map
