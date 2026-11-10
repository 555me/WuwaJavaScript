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
        this.hIy = new Map;
        this.lIy = new Map;
        this._Iy = new Set;
        this.iZy = new Set;
        this.ojy = new Map;
        this.njy = new Map;
        this.sjy = new Set;
        this.Ft = (e, t) =>
        {
            var i = t.PbDataId;
            if (this.sjy.has(i))
                if (this.ajy(i))
                    for (var [r, n] of this.ojy) 0 < (n.get(i) ?? 0) && this.hjy(r, i, !0);
                else this.ljy()
        };
        this.$7u = (e, t) =>
        {
            for (var [i, r] of this.lIy) r.delete(t) && this._jy(i, t.Id);
            this.njy.delete(t.Id);
            this._Iy.delete(t);
            this.iZy.delete(t.Id), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this.$7u)
        }
    }
    Clear()
    {
        for (const e of this._Iy) EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.$7u);
        this._Iy.clear();
        this.hIy.clear();
        this.lIy.clear();
        this.iZy.clear();
        this.ojy.clear();
        this.njy.clear(), 0 < this.sjy.size && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.Ft); this.sjy.clear())
    }
    SetFieldReactions(e, t)
    {
        var i = [];
        for (const n of t)
        {
            var r = this.uIy(n);
            r && i.push(r)
        }
        this.hIy.set(e, i)
    }
    ClearFieldReactions(e)
    {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        i = this.lIy.get(e);
        if (t && t.Valid && i)
        {
            var r, n;
            s = this.hIy.get(e);
            o = [];
            for ([r, n] of i) r.Valid && 0 < n.size && (this.PKy(t, r, s, [...n], !0); this._jy(e, r.Id), o.push(r));
            0 < o.length && ControllerHolder_1.ControllerHolder.ElementalCasketController.RequestAccessField(t, o, !1)
        }
        if (this.ujy(e); this.hIy.delete(e); this.ljy(); this.lIy.delete(e), i)
            for (const a of i.keys()) this.dIy(a)
    }
    TryExecuteEnter(r, e)
    {
        if (r.Valid)
        {
            var n = r.Id;
            let i = void 0;
            var t = r.Entity;
            s = t.GetComponent(0);
            if (void 0 !== (i = s.IsPlayer() ? t.GetComponent(383).FieldElementType : t.GetComponent(384)?.GetElementalType()))
            {
                var o = this.hIy.get(n);
                let t = this.lIy.get(n);
                var a = [];
                for (const _ of e)
                {
                    var h = _.Detectable;
                    if (h.Valid)
                    {
                        var l = h.Id;
                        if (!this.iZy.has(l))
                        {
                            var f = h.Entity;
                            v = f.GetComponent(0);
                            if (v.IsMonster())
                            {
                                if (i !== ModelManager_1.ModelManager.ElementalCasketModel.MonsterDetectableMap.get(l)?.GetElementalType()) continue
                            }
                            else if ((v.IsSceneItem() || v.IsNpc()) && i !== f.GetComponent(385)?.GetElementalType()) continue;
                            t || (t = new Map; this.lIy.set(n, t));
                            let e = t.get(h);
                            var l = !e || 0 === e.size;
                            c = (e || (e = new Set, t.set(h, e)), []);
                            for (const d of _.Shapes) e.has(d) || (e.add(d), c.push(d));
                            0 !== c.length && (this.DKy(r, h, o, c, l), l) && (this.cjy(r, h), a.push(h); this._Iy.has(h) || (this._Iy.add(h), EventSystem_1.EventSystem.AddWithTarget(h, EventDefine_1.EEventName.RemoveEntity; this.$7u)))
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
            r = this.hIy.get(i);
            n = this.lIy.get(i);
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
                            0 !== l.length && (h = 0 === a.size; this.PKy(e, o, r, l, h), h) && (n.delete(o); this._jy(e.Id, o.Id); this.dIy(o), s.push(o))
                        }
                    }
                }
                0 === n.size && this.lIy.delete(i), 0 < s.length && ControllerHolder_1.ControllerHolder.ElementalCasketController.RequestAccessField(e, s, !1)
            }
        }
    }
    DKy(e, t, i, r, n)
    {
        var s = t.Entity.GetComponent(387);
        o = s?.GetDynamicActorSource();
        if (o && 0 < (s = s.ResolveActorsByShapes(r)).length && o.OnActorsEnterField(s), n && i)
            for (const a of i) a.ExecuteEnter(e, t)
    }
    PKy(e, t, i, r, n)
    {
        if (t.Valid)
        {
            var s = t.Entity.GetComponent(387);
            o = s?.GetDynamicActorSource();
            if (o && 0 < (s = s.ResolveActorsByShapes(r)).length && o.OnActorsLeaveField(s), n && i)
                for (const a of i) a.ExecuteLeave(e, t)
        }
    }
    cIy(e, t, i, r)
    {
        if (r)
            for (const n of i) n.ExecuteEnter(e, t);
        else
            for (const s of i) s.ExecuteLeave(e, t)
    }
    hjy(e, t, i)
    {
        var r = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        e = this.hIy.get(e);
        t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t);
        r?.Valid && e && t?.Valid && this.cIy(r, t, e, i)
    }
    cjy(t, i)
    {
        var r = i.Entity?.GetComponent(387)?.GetAffectPbDataId();
        if (r)
        {
            this.njy.set(i.Id, r);
            let e = this.ojy.get(t.Id);
            e || (e = new Map; this.ojy.set(t.Id, e));
            i = e.get(r) ?? 0;
            e.set(r, i + 1), 0 < i || (this.djy(r); this.hjy(t.Id, r, !0))
        }
    }
    _jy(e, t)
    {
        var i, r;
        t = this.njy.get(t);
        void 0 === t || (r = (i = this.ojy.get(e))?.get(t) ?? 0) <= 0 || (1 < r ? i.set(t, r - 1) : (i.delete(t); 0 === i.size && this.ojy.delete(e); this.hjy(e, t, !1); this.ljy()))
    }
    ujy(e)
    {
        var t = this.ojy.get(e);
        if (t)
        {
            for (var [i, r] of t) 0 < r && this.hjy(e, i, !1);
            this.ojy.delete(e)
        }
    }
    ajy(e)
    {
        for (const t of this.ojy.values())
            if (0 < (t.get(e) ?? 0)) return !0;
        return !1
    }
    djy(e)
    {
        this.sjy.has(e) || (0 === this.sjy.size && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.Ft); this.sjy.add(e))
    }
    ljy()
    {
        if (0 !== this.sjy.size)
        {
            for (const e of [...this.sjy]) this.ajy(e) || this.sjy.delete(e);
            0 === this.sjy.size && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.Ft)
        }
    }
    StartImmuneReaction(e)
    {
        this.iZy.has(e) || (this.iZy.add(e), (e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e))?.Valid && this.mjy(e))
    }
    StopImmuneReaction(e)
    {
        if (this.iZy.delete(e))
            for (var
                {
                    Detector: t,
                    Target: i
                }
                of ControllerHolder_1.ControllerHolder.ElementalCasketController.GetOverlappingFieldList(e)) this.TryExecuteEnter(t, [i])
    }
    mjy(e)
    {
        for (var [t, i] of this.lIy)
        {
            i = i.get(e);
            i && (t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t))?.Valid && this.TryExecuteLeave(t, [
            {
                Detectable: e,
                Shapes: [...i]
            }])
        }
    }
    dIy(e)
    {
        if (this._Iy.has(e))
        {
            for (const t of this.lIy.values())
                if (t.has(e)) return;
            this._Iy.delete(e);
            this.njy.delete(e.Id), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.$7u)
        }
    }
    uIy(e)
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
