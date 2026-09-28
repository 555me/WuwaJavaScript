"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalFieldCollision = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
class ElementalFieldCollision
{
    constructor(t, e)
    {
        this.w_e = t;
        this.$or = e;
        this.X4g = void 0;
        this.hmy = new Map;
        this.lmy = new Map;
        this._my = new Map;
        this.umy = new Map;
        this.cmy = (t, e) =>
        {
            if (t && e)
            {
                var i = this.lmy.get(t);
                if (i)
                {
                    t = i.Owner;
                    if (t.Valid)
                    {
                        var s = e.Num();
                        r = new Map;
                        for (let t = 0; t < s;
                            ++t)
                        {
                            var o = e.Get(t);
                            h = this.umy.get(o);
                            if (h && h.Valid)
                            {
                                var l = h.Id;
                                let t = i.Overlaps.get(h);
                                e = (t || (t = new Set, i.Overlaps.set(h, t)), t.add(o), r.get(l));
                                e || (e = {
                                    Detectable: h,
                                    Shapes: []
                                }, r.set(l, e)), e.Shapes.push(o)
                            }
                        }
                        0 < r.size && this.w_e(t, [...r.values()])
                    }
                }
            }
        };
        this.dmy = (t, e) =>
        {
            if (t && e)
            {
                var i = this.lmy.get(t);
                if (i)
                {
                    var t = i.Owner;
                    s = e.Num();
                    r = new Map;
                    for (let t = 0; t < s;
                        ++t)
                    {
                        var o = e.Get(t);
                        h = this.umy.get(o);
                        if (h)
                        {
                            var l = h.Id;
                            a = i.Overlaps.get(h);
                            if (a && a.delete(o))
                            {
                                0 === a.size && i.Overlaps.delete(h);
                                let t = r.get(l);
                                t || (t = {
                                    Detectable: h,
                                    Shapes: []
                                }, r.set(l, t)), t.Shapes.push(o)
                            }
                        }
                    }
                    0 < r.size && t.Valid && this.$or(t, [...r.values()])
                }
            }
        }
    }
    RegisterDetector(t, e)
    {
        var i;
        this.hmy.has(t.Id) || this.mmy() && (this.X4g.Add(e); i = {
            Owner: t,
            Shape: e,
            Overlaps: new Map
        }; this.hmy.set(t.Id, i); this.lmy.set(e, i), e.OnKFCBeginOverlap.Add(this.cmy), e.OnKFCEndOverlap.Add(this.dmy), ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.RegisterShape(t.Id,
        {
            Shape: e,
            Role: 0
        }))
    }
    UnregisterDetector(t)
    {
        var e = this.hmy.get(t);
        e && (ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.UnregisterShape(t, e.Shape); this.gmy(e.Shape), e.Overlaps.clear(); this.X4g?.Remove(e.Shape); this.lmy.delete(e.Shape); this.hmy.delete(t); this.fmy())
    }
    RegisterDetectable(t, e)
    {
        if (0 !== e.length)
        {
            var i = t.Id;
            if (this._my.has(i) && this.UnregisterDetectable(i); this.mmy())
            {
                for (const s of e) this.X4g.Add(s);
                this.umy.set(s, t), ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.RegisterShape(i,
                {
                    Shape: s,
                    Role: 1
                });
                this._my.set(t.Id,
                {
                    Owner: t,
                    Shapes: e
                })
            }
        }
    }
    UnregisterDetectable(t)
    {
        var e = this._my.get(t);
        if (e)
        {
            for (const s of e.Shapes) this.X4g?.Remove(s);
            this.umy.delete(s), ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.UnregisterShape(t, s);
            this._my.delete(t);
            for (const r of this.hmy.values())
            {
                var i = r.Overlaps.get(e.Owner);
                i && (r.Overlaps.delete(e.Owner), r.Owner.Valid) && this.$or(r.Owner, [
                {
                    Detectable: e.Owner,
                    Shapes: [...i]
                }])
            }
            this.fmy()
        }
    }
    AddDetectableShape(e, i)
    {
        if (this.mmy())
        {
            let t = this._my.get(e.Id);
            t || (t = {
                Owner: e,
                Shapes: []
            }; this._my.set(e.Id, t)), t.Shapes.includes(i) || (this.X4g.Add(i); this.umy.set(i, e), t.Shapes.push(i), ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.RegisterShape(e.Id,
            {
                Shape: i,
                Role: 1
            }))
        }
    }
    RemoveDetectableShape(t, e)
    {
        var i = this._my.get(t);
        if (i)
        {
            var s = i.Shapes.indexOf(e);
            if (!(s < 0))
            {
                i.Shapes.splice(s, 1);
                this.X4g?.Remove(e);
                this.umy.delete(e), ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.UnregisterShape(t, e);
                for (const o of this.hmy.values())
                {
                    var r = o.Overlaps.get(i.Owner);
                    r && r.delete(e) && (0 === r.size && o.Overlaps.delete(i.Owner), o.Owner.Valid) && this.$or(o.Owner, [
                    {
                        Detectable: i.Owner,
                        Shapes: [e]
                    }])
                }
                0 === i.Shapes.length && (this._my.delete(t); this.fmy())
            }
        }
    }* GetOverlappingTargetList(t)
    {
        t = this.hmy.get(t);
        if (void 0 !== t)
            for (var [e, i] of t.Overlaps) e.Valid && (yield
            {
                Detectable: e,
                Shapes: [...i]
            })
    }* GetOverlappingFieldList(t)
    {
        for (const s of this.hmy.values())
            if (s.Owner.Valid)
                for (var [e, i] of s.Overlaps) e.Id === t && e.Valid && (yield
                {
                    Detector: s.Owner,
                    Target:
                    {
                        Detectable: e,
                        Shapes: [...i]
                    }
                })
    }
    GetDetectable(t)
    {
        t = this._my.get(t);
        return void 0 !== t ?
        {
            Detectable: t.Owner,
            Shapes: t.Shapes
        } : void 0
    }
    Clear()
    {
        for (var [t, e] of this.hmy) ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.UnregisterShape(t, e.Shape);
        this.gmy(e.Shape), e.Overlaps.clear();
        for (var [i, s] of this._my)
            for (const r of s.Shapes) ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.UnregisterShape(i, r);
        this.hmy.clear();
        this.lmy.clear();
        this._my.clear();
        this.umy.clear();
        this.Cmy()
    }
    gmy(t)
    {
        t.IsValid() && (t.OnKFCBeginOverlap.Remove(this.cmy), t.OnKFCEndOverlap.Remove(this.dmy))
    }
    mmy()
    {
        return !!this.X4g || (this.X4g = ControllerHolder_1.ControllerHolder.KuroFastCollisionController.CreateAlgorithm(UE.KuroFastCollisionAlgorithm_Grid.StaticClass(), !0), void 0 !== this.X4g)
    }
    fmy()
    {
        !this.X4g || 0 < this.hmy.size || 0 < this._my.size || this.Cmy()
    }
    Cmy()
    {
        this.X4g && (ControllerHolder_1.ControllerHolder.KuroFastCollisionController.DestroyAlgorithm(this.X4g); this.X4g = void 0)
    }
}
exports.ElementalFieldCollision = ElementalFieldCollision;
//# sourceMappingURL=ElementalFieldCollision.js.map
