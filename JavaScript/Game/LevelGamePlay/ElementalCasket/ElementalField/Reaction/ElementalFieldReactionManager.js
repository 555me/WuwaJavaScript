"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalFieldReactionManager = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
ElementalFieldBlockReaction_1 = require("./ElementalFieldBlockReaction");
ElementalFieldTagReaction_1 = require("./ElementalFieldTagReaction");
ElementalFieldTimeStopReaction_1 = require("./ElementalFieldTimeStopReaction");
ElementalFieldWoodProliferationReaction_1 = require("./ElementalFieldWoodProliferationReaction");
class ElementalFieldReactionManager
{
    constructor()
    {
        this.Xpy = new Map;
        this.Ypy = new Map;
        this.zpy = new Set;
        this.X9y = new Set;
        this.ZNy = new Map;
        this.e3y = new Map;
        this.t3y = new Set;
        this.Ft = (e, t) =>
        {
            var i = t.PbDataId;
            if (this.t3y.has(i))
                if (this.i3y(i))
                    for (var [r, n] of this.ZNy) 0 < (n.get(i) ?? 0) && this.r3y(r, i, !0);
                else this.o3y()
        };
        this.$7u = (e, t) =>
        {
            for (var [i, r] of this.Ypy) r.delete(t) && this.n3y(i, t.Id);
            this.e3y.delete(t.Id);
            this.zpy.delete(t);
            this.X9y.delete(t.Id), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this.$7u)
        }
    }
    Clear()
    {
        for (const e of this.zpy) EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.$7u);
        this.zpy.clear();
        this.Xpy.clear();
        this.Ypy.clear();
        this.X9y.clear();
        this.ZNy.clear();
        this.e3y.clear(), 0 < this.t3y.size && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.Ft); this.t3y.clear())
    }
    SetFieldReactions(e, t)
    {
        var i = [];
        for (const n of t)
        {
            var r = this.Jpy(n);
            r && i.push(r)
        }
        this.Xpy.set(e, i)
    }
    ClearFieldReactions(e)
    {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        i = this.Ypy.get(e);
        if (t && t.Valid && i)
        {
            var r, n;
            s = this.Xpy.get(e);
            o = [];
            for ([r, n] of i) r.Valid && 0 < n.size && (this.r5y(t, r, s, [...n], !0); this.n3y(e, r.Id), o.push(r));
            0 < o.length && ControllerHolder_1.ControllerHolder.ElementalCasketController.RequestAccessField(t, o, !1)
        }
        if (this.s3y(e); this.Xpy.delete(e); this.o3y(); this.Ypy.delete(e), i)
            for (const a of i.keys()) this.evy(a)
    }
    TryExecuteEnter(r, e)
    {
        if (r.Valid)
        {
            var n = r.Id;
            let i = void 0;
            var t = r.Entity;
            s = t.GetComponent(0);
            if (void 0 !== (i = s.IsPlayer() ? t.GetComponent(381).FieldElementType : t.GetComponent(382)?.GetElementalType()))
            {
                var o = this.Xpy.get(n);
                let t = this.Ypy.get(n);
                var a = [];
                for (const _ of e)
                {
                    var h = _.Detectable;
                    if (h.Valid)
                    {
                        var l = h.Id;
                        if (!this.X9y.has(l))
                        {
                            var f = h.Entity;
                            v = f.GetComponent(0);
                            if (v.IsMonster())
                            {
                                if (i !== ModelManager_1.ModelManager.ElementalCasketModel.MonsterDetectableMap.get(l)?.GetElementalType()) continue
                            }
                            else if ((v.IsSceneItem() || v.IsNpc()) && i !== f.GetComponent(383)?.GetElementalType()) continue;
                            t || (t = new Map; this.Ypy.set(n, t));
                            let e = t.get(h);
                            var l = !e || 0 === e.size;
                            c = (e || (e = new Set, t.set(h, e)), []);
                            for (const d of _.Shapes) e.has(d) || (e.add(d), c.push(d));
                            0 !== c.length && (this.o5y(r, h, o, c, l), l) && (this.a3y(r, h), a.push(h); this.zpy.has(h) || (this.zpy.add(h), EventSystem_1.EventSystem.AddWithTarget(h, EventDefine_1.EEventName.RemoveEntity; this.$7u)))
                        }
                    }
                }
                0 < a.length && ControllerHolder_1.ControllerHolder.ElementalCasketController.RequestAccessField(r, a, !0)
            }
        }
    }
    TryExecuteLeave(e, t)
    {
        if (e.Valid)
        {
            var i = e.Id;
            r = this.Xpy.get(i);
            n = this.Ypy.get(i);
            if (n)
            {
                var s = [];
                for (const f of t)
                {
                    var o = f.Detectable;
                    if (o.Valid)
                    {
                        var a = n.get(o);
                        if (a)
                        {
                            var h;
                            l = [];
                            for (const v of f.Shapes) a.delete(v) && l.push(v);
                            0 !== l.length && (h = 0 === a.size; this.r5y(e, o, r, l, h), h) && (n.delete(o); this.n3y(e.Id, o.Id); this.evy(o), s.push(o))
                        }
                    }
                }
                0 === n.size && this.Ypy.delete(i), 0 < s.length && ControllerHolder_1.ControllerHolder.ElementalCasketController.RequestAccessField(e, s, !1)
            }
        }
    }
    o5y(e, t, i, r, n)
    {
        var s = t.Entity.GetComponent(385);
        o = s?.GetDynamicActorSource();
        if (o && 0 < (s = s.ResolveActorsByShapes(r)).length && o.OnActorsEnterField(s), n && i)
            for (const a of i) a.ExecuteEnter(e, t)
    }
    r5y(e, t, i, r, n)
    {
        if (t.Valid)
        {
            var s = t.Entity.GetComponent(385);
            o = s?.GetDynamicActorSource();
            if (o && 0 < (s = s.ResolveActorsByShapes(r)).length && o.OnActorsLeaveField(s), n && i)
                for (const a of i) a.ExecuteLeave(e, t)
        }
    }
    Zpy(e, t, i, r)
    {
        if (r)
            for (const n of i) n.ExecuteEnter(e, t);
        else
            for (const s of i) s.ExecuteLeave(e, t)
    }
    r3y(e, t, i)
    {
        var r = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        e = this.Xpy.get(e);
        t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t);
        r?.Valid && e && t?.Valid && this.Zpy(r, t, e, i)
    }
    a3y(t, i)
    {
        var r = i.Entity?.GetComponent(385)?.GetAffectPbDataId();
        if (r)
        {
            this.e3y.set(i.Id, r);
            let e = this.ZNy.get(t.Id);
            e || (e = new Map; this.ZNy.set(t.Id, e));
            i = e.get(r) ?? 0;
            e.set(r, i + 1), 0 < i || (this.h3y(r); this.r3y(t.Id, r, !0))
        }
    }
    n3y(e, t)
    {
        var i, r;
        t = this.e3y.get(t);
        void 0 === t || (r = (i = this.ZNy.get(e))?.get(t) ?? 0) <= 0 || (1 < r ? i.set(t, r - 1) : (i.delete(t); 0 === i.size && this.ZNy.delete(e); this.r3y(e, t, !1); this.o3y()))
    }
    s3y(e)
    {
        var t = this.ZNy.get(e);
        if (t)
        {
            for (var [i, r] of t) 0 < r && this.r3y(e, i, !1);
            this.ZNy.delete(e)
        }
    }
    i3y(e)
    {
        for (const t of this.ZNy.values())
            if (0 < (t.get(e) ?? 0)) return !0;
        return !1
    }
    h3y(e)
    {
        this.t3y.has(e) || (0 === this.t3y.size && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.Ft); this.t3y.add(e))
    }
    o3y()
    {
        if (0 !== this.t3y.size)
        {
            for (const e of [...this.t3y]) this.i3y(e) || this.t3y.delete(e);
            0 === this.t3y.size && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.Ft)
        }
    }
    StartImmuneReaction(e)
    {
        this.X9y.has(e) || (this.X9y.add(e), (e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e))?.Valid && this.l3y(e))
    }
    StopImmuneReaction(e)
    {
        if (this.X9y.delete(e))
            for (var
                {
                    Detector: t,
                    Target: i
                }
                of ControllerHolder_1.ControllerHolder.ElementalCasketController.GetOverlappingFieldList(e)) this.TryExecuteEnter(t, [i])
    }
    l3y(e)
    {
        for (var [t, i] of this.Ypy)
        {
            i = i.get(e);
            i && (t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t))?.Valid && this.TryExecuteLeave(t, [
            {
                Detectable: e,
                Shapes: [...i]
            }])
        }
    }
    evy(e)
    {
        if (this.zpy.has(e))
        {
            for (const t of this.Ypy.values())
                if (t.has(e)) return;
            this.zpy.delete(e);
            this.e3y.delete(e.Id), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.$7u)
        }
    }
    Jpy(e)
    {
        switch (e)
        {
            case 0:
                return new ElementalFieldTimeStopReaction_1.ElementalFieldTimeStopReaction;
            case 1:
                return new ElementalFieldBlockReaction_1.ElementalFieldBlockReactionForFire;
            case 2:
                return new ElementalFieldTagReaction_1.ElementalFieldTagReaction;
            case 3:
                return new ElementalFieldWoodProliferationReaction_1.ElementalFieldWoodProliferationReaction
        }
    }
}
exports.ElementalFieldReactionManager = ElementalFieldReactionManager;
//# sourceMappingURL=ElementalFieldReactionManager.js.map
