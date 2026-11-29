"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InteractBoxQueryManager = void 0;
const Quat_1 = require("../../../Core/Utils/Math/Quat");
Vector_1 = require("../../../Core/Utils/Math/Vector");
class SolidBox
{
    constructor()
    {
        this.RefCount = 0;
        this.Position = Vector_1.Vector.Create();
        this.Rotation = Quat_1.Quat.Create();
        this.LocationOffset = Vector_1.Vector.Create();
        this.HalfExtent = Vector_1.Vector.Create();
        this.WorldPosition = Vector_1.Vector.Create();
        this.WorldAabbMin = Vector_1.Vector.Create();
        this.WorldAabbMax = Vector_1.Vector.Create()
    }
}
class InteractBoxQueryManager
{
    constructor()
    {
        this.BcS = 1;
        this.kcS = new Map;
        this.gme = Vector_1.Vector.Create();
        this.fz = Vector_1.Vector.Create();
        this.pz = Vector_1.Vector.Create()
    }
    static get Instance()
    {
        return void 0 === this.cj && (this.cj = new InteractBoxQueryManager);
        this.cj
    }
    RegisterSnapshot(t, s, e)
    {
        var r = [];
        for (const a of e)
        {
            var h = new SolidBox;
            i = (this.GcS(h, t, s, a); h.RefCount = 1; this.BcS++);
            this.kcS.set(i, h), r.push(i)
        }
        return r
    }
    AddRef(t)
    {
        t = this.kcS.get(t);
        t && t.RefCount++
    }
    Release(t)
    {
        var s = this.kcS.get(t);
        s && (s.RefCount--, s.RefCount <= 0) && this.kcS.delete(t)
    }
    QueryAll(t, s)
    {
        for (var [e, r] of this.kcS) this.qcS(r, t) && s.add(e)
    }
    GetBoxSnapshot(t)
    {
        return this.kcS.get(t)
    }
    Clear()
    {
        this.kcS.clear();
        this.BcS = 1
    }
    GcS(t, s, e, r)
    {
        t.Position.DeepCopy(s), t.Rotation.DeepCopy(e), t.LocationOffset.DeepCopy(r.LocationOffset), t.HalfExtent.DeepCopy(r.HalfExtent);
        var s = this.gme;
        e = (t.Rotation.RotateVector(t.LocationOffset, s), t.Position.Addition(s, t.WorldPosition); this.gme);
        r = this.fz;
        s = this.pz;
        h = (t.Rotation.GetAxisX(e), t.Rotation.GetAxisY(r), t.Rotation.GetAxisZ(s), t.HalfExtent);
        i = Math.abs(e.X) * h.X + Math.abs(r.X) * h.Y + Math.abs(s.X) * h.Z;
        a = Math.abs(e.Y) * h.X + Math.abs(r.Y) * h.Y + Math.abs(s.Y) * h.Z;
        e = Math.abs(e.Z) * h.X + Math.abs(r.Z) * h.Y + Math.abs(s.Z) * h.Z;
        r = t.WorldPosition;
        s = t.WorldAabbMin;
        h = t.WorldAabbMax;
        s.X = r.X - i;
        s.Y = r.Y - a;
        s.Z = r.Z - e;
        h.X = r.X + i;
        h.Y = r.Y + a;
        h.Z = r.Z + e
    }
    qcS(t, s)
    {
        var e = t.WorldAabbMin;
        r = t.WorldAabbMax;
        return !(s.X < e.X || s.X > r.X || s.Y < e.Y || s.Y > r.Y || s.Z < e.Z || s.Z > r.Z) && (e = this.gme, s.Subtraction(t.WorldPosition, e); r = this.fz, t.Rotation.UnRotateVector(e, r); s = r; e = Math.abs(s.X); r = Math.abs(s.Y); s = Math.abs(s.Z), e <= (e = t.HalfExtent).X) && r <= e.Y && s <= e.Z
    }
}(exports.InteractBoxQueryManager = InteractBoxQueryManager).cj = void 0;
//# sourceMappingURL=InteractBoxQueryManager.js.map
