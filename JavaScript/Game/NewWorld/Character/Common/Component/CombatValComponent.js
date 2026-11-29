"use strict";
var __decorate = this && this.__decorate || function (t, e, o, a)
{
    var i;
    s = arguments.length;
    n = s < 3 ? e : null === a ? a = Object.getOwnPropertyDescriptor(e, o) : a;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, o, a);
    else
        for (var r = t.length - 1; 0 <= r; r--)(i = t[r]) && (n = (s < 3 ? i(n) : 3 < s ? i(e, o, n) : i(e, o)) || n);
    return 3 < s && n && Object.defineProperty(e, o, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CombatValComponent = void 0;
const EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
CombatMessage_1 = require("../../../../Module/CombatMessage/CombatMessage");
let CombatValComponent = class CombatValComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.xdS = new Map;
        this.BdS = new Map;
        this.kdS = new Map
    }
    GetValue(t)
    {
        return this.xdS.get(t) ?? 0
    }
    OnStart()
    {
        return this.xdS.clear();
        this.BdS.clear(), !0
    }
    OnEnd()
    {
        return this.StopAllDecay();
        this.xdS.clear();
        this.GdS(), !0
    }
    SetValue(t, e)
    {
        this.StopDecay(t);
        this.wu(t, e)
    }
    BeginDecay(t, e, o, a)
    {
        a <= 0 ? this.SetValue(t, o) : this.BdS.set(t,
        {
            Type: t,
            StartValue: e,
            TargetValue: o,
            RemainTime: a,
            TotalTime: a
        })
    }
    StopDecay(t)
    {
        this.BdS.delete(t)
    }
    StopAllDecay()
    {
        this.BdS.clear()
    }
    IsDecaying(t)
    {
        return this.BdS.has(t)
    }
    AddCombatValListener(t, e)
    {
        let o = this.kdS.get(t);
        o || (o = new Set; this.kdS.set(t, o)), o.add(e)
    }
    RemoveCombatValListener(t, e)
    {
        t = this.kdS.get(t);
        return !!t && t.delete(e)
    }
    GdS()
    {
        for (const t of this.kdS.values()) t.clear();
        this.kdS.clear()
    }
    OnTick(t)
    {
        if (0 !== this.BdS.size)
        {
            var e;
            o = new Array;
            for (const a of this.BdS.values()) a.RemainTime -= t, a.RemainTime <= 0 ? (this.wu(a.Type, a.TargetValue), o.push(a.Type)) : (e = MathUtils_1.MathUtils.Clamp((a.TotalTime - a.RemainTime) / a.TotalTime, 0, 1); e = a.StartValue + (a.TargetValue - a.StartValue) * e; this.xdS.set(a.Type, e); this.qdS(a.Type, e, !0));
            for (const i of o) this.BdS.delete(i)
        }
    }
    wu(t, e)
    {
        this.xdS.set(t, e);
        this.qdS(t, e, !1)
    }
    qdS(t, e, o)
    {
        t = this.kdS.get(t);
        if (t)
            for (const a of t) a(e, o)
    }
    static OnCombatValNotify(t, e)
    {
        t = t?.GetComponent(395);
        t && t.SetValue(e.h5n, e.e5n)
    }
    static OnCombatValDecayBeginNotify(t, e)
    {
        t = t?.GetComponent(395);
        t && t.BeginDecay(e.h5n, e.e5n, 0, e.PFy)
    }
};
__decorate([CombatMessage_1.CombatNet.Listen("rVy", !1)], CombatValComponent, "OnCombatValNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("oVy", !1)], CombatValComponent, "OnCombatValDecayBeginNotify", null);
CombatValComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(395)], CombatValComponent);
exports.CombatValComponent = CombatValComponent;
//# sourceMappingURL=CombatValComponent.js.map
