"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AreaFunctionDispatcher = void 0;
const Log_1 = require("../../../Core/Common/Log");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
ICommon_1 = require("../../../UniverseEditor/Interface/ICommon");
AreaFunctionRegistry_1 = require("./AreaFunction/AreaFunctionRegistry");
class AreaFunctionDispatcher
{
    constructor()
    {
        this.hB0 = [];
        this.lB0 = [];
        this.cY = !0;
        this.Lhv = 0;
        this.nye = () =>
        {
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.ChangeArea; this.Hje) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeArea; this.Hje), ModelManager_1.ModelManager.AreaModel?.AreaInfo && this.Hje(void 0, ModelManager_1.ModelManager.AreaModel.AreaInfo.AreaId)
        };
        this.uMe = () =>
        {
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.ChangeArea; this.Hje) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeArea; this.Hje), ModelManager_1.ModelManager.AreaModel?.AreaInfo && this.Hje(ModelManager_1.ModelManager.AreaModel.AreaInfo.AreaId, void 0)
        };
        this.zYe = () =>
        {
            ModelManager_1.ModelManager.AreaModel?.AreaInfo && this.Hje(void 0, ModelManager_1.ModelManager.AreaModel.AreaInfo.AreaId)
        };
        this.Hje = (e, t) =>
        {
            t = this._B0(t);
            this.uB0(t; this.hB0) || (this.hB0 = t; this.cY && (0 === t.length ? this.cB0("LeaveArea") : this.dB0(t)))
        }
    }
    Init()
    {
        this.dde()
    }
    Destroy()
    {
        this.Cde();
        this.cB0("Destroy");
        this.hB0 = [], 0 < this.Lhv && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 101, "[AreaFunctionDispatcher.Destroy] 销毁时仍有未完成的 EnterArea 请求,可能是断线或场景切换导致,强制清零", ["count";
this.Lhv]);
        this.Lhv = 0
    }
    OnTick(e)
    {
        if (!(0 < this.Lhv))
            for (const t of this.lB0) t.OnTick(e)
    }
    SetEnabled(e, t)
    {
        this.cY !== e && (this.cY = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Area", 101, "[AreaFunctionDispatcher.SetEnabled]", ["enabled", e], ["reason", t], ["curFunctionIds";
this.hB0]), e ? 0 < this.hB0.length && this.dB0(this.hB0) : this.cB0(t))
    }
    IncrementPendingAreaRequest()
    {
        this.Lhv++
    }
    DecrementPendingAreaRequest()
    {
        this.Lhv <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 101, "[AreaFunctionDispatcher.DecrementPendingAreaRequest] 计数器已为 0,可能有重复 decrement") : this.Lhv--
    }
    dde()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ClearWorld; this.uMe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeModeFinish; this.zYe)
    }
    Cde()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ClearWorld; this.uMe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeModeFinish; this.zYe)
    }
    dB0(e)
    {
        this.cB0("EnableForArea.Reset");
        var t = new Set;
        for (const s of e)
        {
            var i, n;
            r = ConfigManager_1.ConfigManager.AreaConfig?.GetAreaFunction(s);
            r ? (i = r.Data.Type, t.has(i) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 101, "同 Type 多份功能,只保留首个", ["type", ICommon_1.EAreaFunctionType[i]], ["skipped", s]) : (n = (0, AreaFunctionRegistry_1.getFunctionHandler)(i)) ? (n = n.Create(r.Data, r.Id)) && (n.OnEnter(), t.add(i); this.lB0.push(n)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 101, "未注册的 Type,跳过", ["type", i], ["id", s])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 101, "区域功能配置缺失", ["id", s])
        }
    }
    cB0(t)
    {
        for (let e = this.lB0.length - 1; 0 <= e;
            --e) this.lB0[e].OnLeave(t);
        this.lB0.length = 0
    }
    _B0(e)
    {
        var t = new Map;
        let i = e ?? 0;
        for (; 0 !== i;)
        {
            var n = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(i);
            if (n?.FunctionIDs?.size)
                for (var [r, s] of n.FunctionIDs) t.has(r) || t.set(r, s);
            i = n?.Father ?? 0
        }
        var a, o;
        _ = [];
        for ([a, o] of t) 1 === o && _.push(a);
        return _
    }
    uB0(t, i)
    {
        if (t.length !== i.length) return !1;
        for (let e = 0; e < t.length;
            ++e)
            if (t[e] !== i[e]) return !1;
        return !0
    }
}
exports.AreaFunctionDispatcher = AreaFunctionDispatcher;
//# sourceMappingURL=AreaFunctionDispatcher.js.map
