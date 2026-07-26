"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoActorMoveHelper = void 0;
const Vector_1 = require("../../../../Core/Utils/Math/Vector");
WuWaGoUtil_1 = require("../WuWaGoUtil");
class WuWaGoActorMoveHelper
{
    static SnapMoveTargetsByGridCoordinateDelta(t, e, i, r)
    {
        if (0 !== r.length && (WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(t, e; this.N00), WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(t, i; this.V00); this.H00.Set(this.V00.X - this.N00.X; this.V00.Y - this.N00.Y; this.V00.Z - this.N00.Z), !this.H00.IsNearlyZero()))
            for (const s of r)
            {
                var o;
                s.Unit ? s.Unit.IsActorValid() && (o = s.Unit.GetWorldLocation()) && (this.W00.Set(o.X, o.Y, o.Z); this.W00.AdditionEqual(this.H00), s.Unit.SetActorWorldLocation(this.W00)) : (o = s.Actor)?.IsValid() && (this.W00.DeepCopy(o.D_K2_GetActorLocation()); this.W00.AdditionEqual(this.H00), o.D_K2_SetActorLocation(this.W00.ToUeVector(), !1, void 0, !1))
            }
    }
    static BuildGridMoveTargets(t, e, i, r)
    {
        var o = [];
        s = new Set;
        a = new Set;
        if (this.hJ0(o, s, t); this.Q00(o, a, t.Applique); this.hJ0(o, s, e); this.hJ0(o, s, i), r)
            for (const c of r) this.Zk0(o, s, a, c);
        return o
    }
    static BuildEntityMoveTargets(t)
    {
        var e = [];
        return this.hJ0(e, new Set, t), e
    }
    static BuildRoleMoveTargets(t)
    {
        var e = [];
        return this.hJ0(e, new Set, t), e
    }
    static hJ0(t, e, i)
    {
        i && i.IsActorValid() && !e.has(i) && (e.add(i), t.push(
        {
            Unit: i
        }))
    }
    static Q00(t, e, i)
    {
        i?.IsValid() && !e.has(i) && (e.add(i), t.push(
        {
            Actor: i
        }))
    }
    static Zk0(t, e, i, r)
    {
        if (r.Unit) return !r.Unit.IsActorValid() || e.has(r.Unit) ? void 0 : (e.add(r.Unit), void t.push(r));
        r.Actor?.IsValid() && !i.has(r.Actor) && (i.add(r.Actor), t.push(r))
    }
}(exports.WuWaGoActorMoveHelper = WuWaGoActorMoveHelper).W00 = Vector_1.Vector.Create();
WuWaGoActorMoveHelper.N00 = Vector_1.Vector.Create();
WuWaGoActorMoveHelper.V00 = Vector_1.Vector.Create();
WuWaGoActorMoveHelper.H00 = Vector_1.Vector.Create();
//# sourceMappingURL=WuWaGoActorMoveHelper.js.map
