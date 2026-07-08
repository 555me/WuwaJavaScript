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
        this.Lx0 = [];
        this.wx0 = [];
        this.cY = !0;
        this.nav = 0;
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
            t = this.bx0(t);
            this.Px0(t; this.Lx0) || (this.Lx0 = t; this.cY && (0 === t.length ? this.Ax0("LeaveArea") : this.Ux0(t)))
        }
    }
    Init()
    {
        this.dde()
    }
    Destroy()
    {
        this.Cde();
        this.Ax0("Destroy");
        this.Lx0 = [], 0 < this.nav && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 100, "[AreaFunctionDispatcher.Destroy] 销毁时仍有未完成的 EnterArea 请求,可能是断线或场景切换导致,强制清零", ["count";
this.nav]);
        this.nav = 0
    }
    OnTick(e)
    {
        if (!(0 < this.nav))
            for (const t of this.wx0) t.OnTick(e)
    }
    SetEnabled(e, t)
    {
        this.cY !== e && (this.cY = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Area", 100, "[AreaFunctionDispatcher.SetEnabled]", ["enabled", e], ["reason", t], ["curFunctionIds";
this.Lx0]), e ? 0 < this.Lx0.length && this.Ux0(this.Lx0) : this.Ax0(t))
    }
    IncrementPendingAreaRequest()
    {
        this.nav++
    }
    DecrementPendingAreaRequest()
    {
        this.nav <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 100, "[AreaFunctionDispatcher.DecrementPendingAreaRequest] 计数器已为 0,可能有重复 decrement") : this.nav--
    }
    dde()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ClearWorld; this.uMe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeModeFinish; this.zYe)
    }
    Cde()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ClearWorld; this.uMe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeModeFinish; this.zYe)
    }
    Ux0(e)
    {
        this.Ax0("EnableForArea.Reset");
        var t = new Set;
        for (const s of e)
        {
            var i, n;
            r = ConfigManager_1.ConfigManager.AreaConfig?.GetAreaFunction(s);
            r ? (i = r.Data.Type, t.has(i) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 100, "同 Type 多份功能,只保留首个", ["type", ICommon_1.EAreaFunctionType[i]], ["skipped", s]) : (n = (0, AreaFunctionRegistry_1.getFunctionHandler)(i)) ? (n = n.Create(r.Data, r.Id)) && (n.OnEnter(), t.add(i); this.wx0.push(n)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 100, "未注册的 Type,跳过", ["type", i], ["id", s])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 100, "区域功能配置缺失", ["id", s])
        }
    }
    Ax0(t)
    {
        for (let e = this.wx0.length - 1; 0 <= e;
            --e) this.wx0[e].OnLeave(t);
        this.wx0.length = 0
    }
    bx0(e)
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
    Px0(t, i)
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
