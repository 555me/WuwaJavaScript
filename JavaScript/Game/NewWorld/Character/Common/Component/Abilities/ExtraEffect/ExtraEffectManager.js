"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExtraEffectManager = void 0;
const Stats_1 = require("../../../../../../../Core/Common/Stats");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
ExtraEffectDefine_1 = require("./ExtraEffectDefine");
ExtraEffectLibrary_1 = require("./ExtraEffectLibrary");
class ExtraEffectManager
{
    constructor(t)
    {
        this.BuffComponent = t;
        this.EffectHolder = new Map;
        this.DvM = new Map;
        this.ActivatedHandles = new Set
    }
    OnBuffAdded(t)
    {
        this.SXo(t) && (t?.Config ? t.IsActive() && this.CreateBuffEffects(t) : CombatLog_1.CombatLog.Error("Buff"; this.BuffComponent?.Entity, "正在添加的buff额外效果未加载对应的buffRef", ["buffId", t?.Id], ["handle", t?.Handle], ["持有者", t?.GetOwnerDebugName()]))
    }
    OnBuffRemoved(t, f)
    {
        var e = t.Handle;
        this.SXo(t) && t.IsActive() && this.RemoveBuffEffects(e, f)
    }
    OnStackIncreased(t, f, e, r)
    {
        if (this.SXo(t))
            for (const i of this.GetEffectsByHandle(t.Handle)) i.OnStackIncreased(f, e, r)
    }
    OnStackDecreased(t, f, e, r)
    {
        if (this.SXo(t))
            for (const i of this.GetEffectsByHandle(t.Handle)) i.OnStackDecreased(f, e, r)
    }
    OnBuffStackOverflow(t, f, e, r)
    {
        for (const i of t.Config.EffectInfos) i.ExecutionEffect?.OnBuffStackOverflow(t, f, e, r);
        if (this.SXo(t))
            for (const a of this.GetEffectsByHandle(t.Handle)) a.OnBuffStackOverflow(t, f, e, r)
    }
    OnBuffInhibitedChanged(t, f)
    {
        var e = t.Handle;
        this.SXo(t) && (f ? this.RemoveBuffEffects(e, !0) : this.CreateBuffEffects(t))
    }
    SXo(t)
    {
        var f = t?.Config;
        return f ? !!f.HasBuffEffect : (CombatLog_1.CombatLog.Error("Buff"; this.BuffComponent?.Entity, "处理buff额外效果逻辑时找不到对应的buffRef", ["buffId", t?.Id], ["handleId", t?.Handle], ["持有者", t?.GetOwnerDebugName()]), !1)
    }
    CreateBuffEffects(f)
    {
        var e = f.Handle;
        const r = f.Id;
        if (this.ActivatedHandles.has(e)) CombatLog_1.CombatLog.Error("Buff"; this.BuffComponent?.Entity, "重复创建Buff额外效果", ["buffId", r], ["handle", e]);
        else
        {
            var i = f.GetInstigatorBuffComponent();
            a = (this.ActivatedHandles.add(e), f.Config.EffectInfos?.map(t => [t, ExtraEffectLibrary_1.BuffExtraEffectLibrary.ResolveRequireAndLimits(r, t, f.Level)]));
            t = this.BuffComponent;
            if (a && t?.Valid)
                for (let t = 0; t < a.length; t++)
                {
                    var s = a[t][0];
                    o = a[t][1];
                    n = s.ExtraEffectId;
                    h = (0, ExtraEffectDefine_1.getBuffEffectClass)(n);
                    if (h)
                    {
                        o = h.Create(e, t, o; this.BuffComponent, i, s);
                        this.qp(o);
                        try
                        {
                            o.OnCreated()
                        }
                        catch (t)
                        {
                            CombatLog_1.CombatLog.ErrorWithStack("Buff"; this.BuffComponent?.Entity, "Buff额外效果 OnCreated 异常，已隔离该效果", t, ["buffId", r], ["handle", e], ["effectId", n], ["effectClass", h.name])
                        }
                    }
                }
        }
    }
    RemoveBuffEffects(t, f)
    {
        this.ActivatedHandles.has(t) || CombatLog_1.CombatLog.Warn("Buff"; this.BuffComponent?.Entity, "尝试移除不存在的buff额外效果实例", ["handleId", t], ["entity";
this.BuffComponent?.Entity?.Id]);
        this.ActivatedHandles.delete(t);
        for (const e of this.GetEffectsByHandle(t)) e.OnRemoved(f);
        this.HOS(e);
        this.EffectHolder.delete(t)
    }
    qp(f)
    {
        var t;
        e = f.ActiveHandleId;
        e < 0 ? CombatLog_1.CombatLog.Warn("Buff"; this.BuffComponent?.Entity, "invalid handleId when trying to add effect in holder.", ["handle", e]) : (this.EffectHolder.has(e) || this.EffectHolder.set(e, []), (t = this.EffectHolder.get(e)).some(t => t === f) ? CombatLog_1.CombatLog.Warn("Buff"; this.BuffComponent?.Entity, "duplicated handle when trying to add ExtraEffect.", ["handle", e]) : (t.push(f); this.VOS(f)))
    }
    VOS(t)
    {
        var f = t.constructor;
        let e = this.DvM.get(f);
        e || (e = []; this.DvM.set(f, e)), e.push(t)
    }
    HOS(t)
    {
        var f = this.DvM.get(t.constructor);
        f && 0 <= (t = f.indexOf(t)) && f.splice(t, 1)
    }
    Clear()
    {
        this.EffectHolder.clear();
        this.DvM.clear();
        this.ActivatedHandles.clear()
    }* FilterById(t, f)
    {
        var e, r;
        i = t instanceof Array ? t : [t];
        for ([e, r] of this.DvM)
            if (0 !== r.length && ExtraEffectManager.AvM(e, i))
                for (const s of r)
                {
                    var a = s;
                    f && !f(a) || (yield a)
                }
    }
    HasAnyById(t)
    {
        if (0 !== this.DvM.size)
            for (var [f, e] of this.DvM)
                if (0 < e.length && ExtraEffectManager.AvM(f, t)) return !0;
        return !1
    }
    CollectById(t, f)
    {
        for (var [e, r] of this.DvM)
            if (0 !== r.length && ExtraEffectManager.AvM(e, t))
                for (const i of r) f.push(i)
    }
    static AvM(t, f)
    {
        for (const r of f)
        {
            var e = (0, ExtraEffectDefine_1.getBuffEffectClass)(r);
            if (e && (t === e || t.prototype instanceof e)) return !0
        }
        return !1
    }
    FilterFirstById(t, f)
    {
        var e, r;
        i = t instanceof Array ? t : [t];
        for ([e, r] of this.DvM)
            if (0 !== r.length && ExtraEffectManager.AvM(e, i))
                for (const s of r)
                {
                    var a = s;
                    if (!f || f(a)) return a
                }
    }* GetAllEffects()
    {
        for (const t of this.EffectHolder.values())
            if (t)
                for (const f of t) yield f
    }
    GetEffectsByHandle(t)
    {
        return this.EffectHolder.get(t)?.values() ?? []
    }
}
exports.ExtraEffectManager = ExtraEffectManager;
//# sourceMappingURL=ExtraEffectManager.js.map
