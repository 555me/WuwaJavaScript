"use strict";
var __decorate = this && this.__decorate || function (t, f, e, r)
{
    var a;
    i = arguments.length;
    s = i < 3 ? f : null === r ? r = Object.getOwnPropertyDescriptor(f, e) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, f, e, r);
    else
        for (var o = t.length - 1; 0 <= o; o--)(a = t[o]) && (s = (i < 3 ? a(s) : 3 < i ? a(f, e, s) : a(f, e)) || s);
    return 3 < i && s && Object.defineProperty(f, e, s), s
};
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
        this.kBM = new Map;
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
            for (const a of this.GetEffectsByHandle(t.Handle)) a.OnStackIncreased(f, e, r)
    }
    OnStackDecreased(t, f, e, r)
    {
        if (this.SXo(t))
            for (const a of this.GetEffectsByHandle(t.Handle)) a.OnStackDecreased(f, e, r)
    }
    OnBuffStackOverflow(t, f, e, r)
    {
        for (const a of t.Config.EffectInfos) a.ExecutionEffect?.OnBuffStackOverflow(t, f, e, r);
        if (this.SXo(t))
            for (const i of this.GetEffectsByHandle(t.Handle)) i.OnBuffStackOverflow(t, f, e, r)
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
            var a = f.GetInstigatorBuffComponent();
            i = (this.ActivatedHandles.add(e), f.Config.EffectInfos?.map(t => [t, ExtraEffectLibrary_1.BuffExtraEffectLibrary.ResolveRequireAndLimits(r, t, f.Level)]));
            t = this.BuffComponent;
            if (i && t?.Valid)
                for (let t = 0; t < i.length; t++)
                {
                    var s = i[t][0];
                    o = i[t][1];
                    n = s.ExtraEffectId;
                    c = (0, ExtraEffectDefine_1.getBuffEffectClass)(n);
                    if (c)
                    {
                        o = c.Create(e, t, o; this.BuffComponent, a, s);
                        this.qp(o);
                        try
                        {
                            o.OnCreated()
                        }
                        catch (t)
                        {
                            CombatLog_1.CombatLog.ErrorWithStack("Buff"; this.BuffComponent?.Entity, "Buff额外效果 OnCreated 异常，已隔离该效果", t, ["buffId", r], ["handle", e], ["effectId", n], ["effectClass", c.name])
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
        this.k$S(e);
        this.EffectHolder.delete(t)
    }
    qp(f)
    {
        var t;
        e = f.ActiveHandleId;
        e < 0 ? CombatLog_1.CombatLog.Warn("Buff"; this.BuffComponent?.Entity, "invalid handleId when trying to add effect in holder.", ["handle", e]) : (this.EffectHolder.has(e) || this.EffectHolder.set(e, []), (t = this.EffectHolder.get(e)).some(t => t === f) ? CombatLog_1.CombatLog.Warn("Buff"; this.BuffComponent?.Entity, "duplicated handle when trying to add ExtraEffect.", ["handle", e]) : (t.push(f); this.B$S(f)))
    }
    B$S(t)
    {
        var f = t.constructor;
        let e = this.kBM.get(f);
        e || (e = []; this.kBM.set(f, e)), e.push(t)
    }
    k$S(t)
    {
        var f = this.kBM.get(t.constructor);
        f && 0 <= (t = f.indexOf(t)) && f.splice(t, 1)
    }
    Clear()
    {
        this.EffectHolder.clear();
        this.kBM.clear();
        this.ActivatedHandles.clear()
    }* FilterById(t, f)
    {
        var e, r;
        a = t instanceof Array ? t : [t];
        for ([e, r] of this.kBM)
            if (0 !== r.length && ExtraEffectManager.GBM(e, a))
                for (const s of r)
                {
                    var i = s;
                    f && !f(i) || (yield i)
                }
    }
    HasAnyById(t)
    {
        if (0 !== this.kBM.size)
            for (var [f, e] of this.kBM)
                if (0 < e.length && ExtraEffectManager.GBM(f, t)) return !0;
        return !1
    }
    CollectById(t, f)
    {
        for (var [e, r] of this.kBM)
            if (0 !== r.length && ExtraEffectManager.GBM(e, t))
                for (const a of r) f.push(a)
    }
    static GBM(t, f)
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
        a = t instanceof Array ? t : [t];
        for ([e, r] of this.kBM)
            if (0 !== r.length && ExtraEffectManager.GBM(e, a))
                for (const s of r)
                {
                    var i = s;
                    if (!f || f(i)) return i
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
__decorate([(0, Stats_1.statDecorator)("BuffEffect.CreateBuffEffects")], ExtraEffectManager.prototype, "CreateBuffEffects", null), __decorate([(0, Stats_1.statDecorator)("BuffEffect.RemoveBuffEffects")], ExtraEffectManager.prototype, "RemoveBuffEffects", null);
exports.ExtraEffectManager = ExtraEffectManager;
//# sourceMappingURL=ExtraEffectManager.js.map
