"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlayerExtraEffectManager = exports.ExtraEffectManager = exports.BaseExtraEffectManager = void 0;
const Stats_1 = require("../../../../../../../Core/Common/Stats"),
    CombatLog_1 = require("../../../../../../Utils/CombatLog"),
    ExtraEffectDefine_1 = require("./ExtraEffectDefine"),
    ExtraEffectLibrary_1 = require("./ExtraEffectLibrary");
class BaseExtraEffectManager {
    constructor(t) {
        this.BuffComponent = t, this.EffectHolder = new Map, this.ActivatedHandles = new Set
    }
    OnBuffAdded(t) {
        this.SXo(t) && (t?.Config ? t.IsActive() && this.CreateBuffEffects(t) : CombatLog_1.CombatLog.Error("Buff", this.BuffComponent?.Entity, "正在添加的buff额外效果未加载对应的buffRef", ["buffId", t?.Id], ["handle", t?.Handle], ["持有者", t?.GetOwnerDebugName()]))
    }
    OnBuffRemoved(t, f) {
        var e = t.Handle;
        this.SXo(t) && t.IsActive() && this.RemoveBuffEffects(e, f)
    }
    OnStackIncreased(t, f, e, r) {
        if (this.SXo(t))
            for (const s of this.GetEffectsByHandle(t.Handle)) s.OnStackIncreased(f, e, r)
    }
    OnStackDecreased(t, f, e, r) {
        if (this.SXo(t))
            for (const s of this.GetEffectsByHandle(t.Handle)) s.OnStackDecreased(f, e, r)
    }
    OnBuffStackOverflow(t, f, e, r) {
        for (const s of t.Config.EffectInfos) s.ExecutionEffect?.OnBuffStackOverflow(t, f, e, r);
        if (this.SXo(t))
            for (const a of this.GetEffectsByHandle(t.Handle)) a.OnBuffStackOverflow(t, f, e, r)
    }
    OnBuffInhibitedChanged(t, f) {
        var e = t.Handle;
        this.SXo(t) && (f ? this.RemoveBuffEffects(e, !0) : this.CreateBuffEffects(t))
    }
    SXo(t) {
        var f = t?.Config;
        return f ? !!f.HasBuffEffect : (CombatLog_1.CombatLog.Error("Buff", this.BuffComponent?.Entity, "处理buff额外效果逻辑时找不到对应的buffRef", ["buffId", t?.Id], ["handleId", t?.Handle], ["持有者", t?.GetOwnerDebugName()]), !1)
    }
    CreateBuffEffects(f) {
        var e = f.Handle;
        const r = f.Id;
        if (this.ActivatedHandles.has(e)) CombatLog_1.CombatLog.Error("Buff", this.BuffComponent?.Entity, "重复创建Buff额外效果", ["buffId", r], ["handle", e]);
        else {
            var s = f.GetInstigatorBuffComponent(),
                a = (this.ActivatedHandles.add(e), f.Config.EffectInfos?.map(t => [t, ExtraEffectLibrary_1.BuffExtraEffectLibrary.ResolveRequireAndLimits(r, t, f.Level)])),
                t = this.BuffComponent;
            if (a && t?.Valid)
                for (let t = 0; t < a.length; t++) {
                    var i = a[t][0],
                        o = a[t][1],
                        n = i.ExtraEffectId,
                        n = (0, ExtraEffectDefine_1.getBuffEffectClass)(n);
                    n && (n = n.Create(e, t, o, this.BuffComponent, s, i), this.qp(n), n.OnCreated())
                }
        }
    }
    RemoveBuffEffects(t, f) {
        this.ActivatedHandles.has(t) || CombatLog_1.CombatLog.Warn("Buff", this.BuffComponent?.Entity, "尝试移除不存在的buff额外效果实例", ["handleId", t], ["entity", this.BuffComponent?.Entity?.Id]), this.ActivatedHandles.delete(t);
        for (const e of this.GetEffectsByHandle(t)) e.OnRemoved(f);
        this.EffectHolder.delete(t)
    }
    qp(f) {
        var t, e = f.ActiveHandleId;
        e < 0 ? CombatLog_1.CombatLog.Warn("Buff", this.BuffComponent?.Entity, "invalid handleId when trying to add effect in holder.", ["handle", e]) : (this.EffectHolder.has(e) || this.EffectHolder.set(e, []), (t = this.EffectHolder.get(e)).some(t => t === f) ? CombatLog_1.CombatLog.Warn("Buff", this.BuffComponent?.Entity, "duplicated handle when trying to add ExtraEffect.", ["handle", e]) : t.push(f))
    }
    Clear() {
        this.EffectHolder.clear(), this.ActivatedHandles.clear()
    }* FilterById(t, f) {
        var e = [];
        if (t instanceof Array)
            for (const s of t) {
                var r = (0, ExtraEffectDefine_1.getBuffEffectClass)(s);
                r && e.push(r)
            } else {
                t = (0, ExtraEffectDefine_1.getBuffEffectClass)(t);
                t && e.push(t)
            }
        if (0 <= e.length)
            for (const a of this.EffectHolder.values())
                if (a)
                    for (const i of a)
                        for (const o of e)
                            if (i instanceof o && (!f || f(i))) {
                                yield i;
                                break
                            }
    }
    FilterFirstById(t, f) {
        var e = [];
        if (t instanceof Array)
            for (const s of t) {
                var r = (0, ExtraEffectDefine_1.getBuffEffectClass)(s);
                r && e.push(r)
            } else {
                t = (0, ExtraEffectDefine_1.getBuffEffectClass)(t);
                t && e.push(t)
            }
        if (0 <= e.length)
            for (const a of this.EffectHolder.values())
                if (a)
                    for (const i of a)
                        for (const o of e)
                            if (i instanceof o && (!f || f(i))) return i
    }* GetAllEffects() {
        for (const t of this.EffectHolder.values())
            if (t)
                for (const f of t) yield f
    }
    GetEffectsByHandle(t) {
        return this.EffectHolder.get(t)?.values() ?? []
    }
}
class ExtraEffectManager extends(exports.BaseExtraEffectManager = BaseExtraEffectManager) {}
exports.ExtraEffectManager = ExtraEffectManager;
class PlayerExtraEffectManager extends BaseExtraEffectManager {}
exports.PlayerExtraEffectManager = PlayerExtraEffectManager;
//# sourceMappingURL=ExtraEffectManager.js.map