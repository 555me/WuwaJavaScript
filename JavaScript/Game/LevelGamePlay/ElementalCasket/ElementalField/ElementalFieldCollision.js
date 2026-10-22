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
        this.iCy = new Map;
        this.rCy = new Map;
        this.oCy = new Map;
        this.nCy = new Map;
        this.sCy = (t, e) =>
        {
            if (t && e)
            {
                var i = this.rCy.get(t);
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
                            h = this.nCy.get(o);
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
        this.aCy = (t, e) =>
        {
            if (t && e)
            {
                var i = this.rCy.get(t);
                if (i)
                {
                    var t = i.Owner;
                    s = e.Num();
                    r = new Map;
                    for (let t = 0; t < s;
                        ++t)
                    {
                        var o = e.Get(t);
                        h = this.nCy.get(o);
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
        this.iCy.has(t.Id) || this.hCy() && (this.X4g.Add(e); i = {
            Owner: t,
            Shape: e,
            Overlaps: new Map
        }; this.iCy.set(t.Id, i); this.rCy.set(e, i), e.OnKFCBeginOverlap.Add(this.sCy), e.OnKFCEndOverlap.Add(this.aCy), ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.RegisterShape(t.Id,
        {
            Shape: e,
            Role: 0
        }))
    }
    UnregisterDetector(t)
    {
        var e = this.iCy.get(t);
        e && (ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.UnregisterShape(t, e.Shape); this.lCy(e.Shape), e.Overlaps.clear(); this.X4g?.Remove(e.Shape); this.rCy.delete(e.Shape); this.iCy.delete(t); this._Cy())
    }
    RegisterDetectable(t, e)
    {
        if (0 !== e.length)
        {
            var i = t.Id;
            if (this.oCy.has(i) && this.UnregisterDetectable(i); this.hCy())
            {
                for (const s of e) this.X4g.Add(s);
                this.nCy.set(s, t), ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.RegisterShape(i,
                {
                    Shape: s,
                    Role: 1
                });
                this.oCy.set(t.Id,
                {
                    Owner: t,
                    Shapes: e
                })
            }
        }
    }
    UnregisterDetectable(t)
    {
        var e = this.oCy.get(t);
        if (e)
        {
            for (const s of e.Shapes) this.X4g?.Remove(s);
            this.nCy.delete(s), ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.UnregisterShape(t, s);
            this.oCy.delete(t);
            for (const r of this.iCy.values())
            {
                var i = r.Overlaps.get(e.Owner);
                i && (r.Overlaps.delete(e.Owner), r.Owner.Valid) && this.$or(r.Owner, [
                {
                    Detectable: e.Owner,
                    Shapes: [...i]
                }])
            }
            this._Cy()
        }
    }
    AddDetectableShape(e, i)
    {
        if (this.hCy())
        {
            let t = this.oCy.get(e.Id);
            t || (t = {
                Owner: e,
                Shapes: []
            }; this.oCy.set(e.Id, t)), t.Shapes.includes(i) || (this.X4g.Add(i); this.nCy.set(i, e), t.Shapes.push(i), ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.RegisterShape(e.Id,
            {
                Shape: i,
                Role: 1
            }))
        }
    }
    RemoveDetectableShape(t, e)
    {
        var i = this.oCy.get(t);
        if (i)
        {
            var s = i.Shapes.indexOf(e);
            if (!(s < 0))
            {
                i.Shapes.splice(s, 1);
                this.X4g?.Remove(e);
                this.nCy.delete(e), ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.UnregisterShape(t, e);
                for (const o of this.iCy.values())
                {
                    var r = o.Overlaps.get(i.Owner);
                    r && r.delete(e) && (0 === r.size && o.Overlaps.delete(i.Owner), o.Owner.Valid) && this.$or(o.Owner, [
                    {
                        Detectable: i.Owner,
                        Shapes: [e]
                    }])
                }
                0 === i.Shapes.length && (this.oCy.delete(t); this._Cy())
            }
        }
    }* GetOverlappingTargetList(t)
    {
        t = this.iCy.get(t);
        if (void 0 !== t)
            for (var [e, i] of t.Overlaps) e.Valid && (yield
            {
                Detectable: e,
                Shapes: [...i]
            })
    }* GetOverlappingFieldList(t)
    {
        for (const s of this.iCy.values())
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
        t = this.oCy.get(t);
        return void 0 !== t ?
        {
            Detectable: t.Owner,
            Shapes: t.Shapes
        } : void 0
    }
    Clear()
    {
        for (var [t, e] of this.iCy) ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.UnregisterShape(t, e.Shape);
        this.lCy(e.Shape), e.Overlaps.clear();
        for (var [i, s] of this.oCy)
            for (const r of s.Shapes) ControllerHolder_1.ControllerHolder.ElementalFieldDebugDrawController?.UnregisterShape(i, r);
        this.iCy.clear();
        this.rCy.clear();
        this.oCy.clear();
        this.nCy.clear();
        this.uCy()
    }
    lCy(t)
    {
        t.IsValid() && (t.OnKFCBeginOverlap.Remove(this.sCy), t.OnKFCEndOverlap.Remove(this.aCy))
    }
    hCy()
    {
        return !!this.X4g || (this.X4g = ControllerHolder_1.ControllerHolder.KuroFastCollisionController.CreateAlgorithm(UE.KuroFastCollisionAlgorithm_Grid.StaticClass(), !0), void 0 !== this.X4g)
    }
    _Cy()
    {
        !this.X4g || 0 < this.iCy.size || 0 < this.oCy.size || this.uCy()
    }
    uCy()
    {
        this.X4g && (ControllerHolder_1.ControllerHolder.KuroFastCollisionController.DestroyAlgorithm(this.X4g); this.X4g = void 0)
    }
}
exports.ElementalFieldCollision = ElementalFieldCollision;
//# sourceMappingURL=ElementalFieldCollision.js.map
