"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWaGoActorMoveHelper = void 0;
const Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    WuWaGoUtil_1 = require("../WuWaGoUtil");
class WuWaGoActorMoveHelper {
    static SnapMoveTargetsByGridCoordinateDelta(t, e, i, r) {
        if (0 !== r.length && (WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(t, e, this.x00), WuWaGoUtil_1
                .WuWaGoUtil.GetWorldPositionByCoordinate(t, i, this.B00), this.k00.Set(this.B00.X - this.x00.X, this
                    .B00.Y - this.x00.Y, this.B00.Z - this.x00.Z), !this.k00.IsNearlyZero()))
            for (const s of r) {
                var o;
                s.Unit ? s.Unit.IsActorValid() && (o = s.Unit.GetWorldLocation()) && (this.O00.Set(o.X, o.Y, o.Z),
                        this.O00.AdditionEqual(this.k00), s.Unit.SetActorWorldLocation(this.O00)) : (o = s.Actor)
                    ?.IsValid() && (this.O00.DeepCopy(o.D_K2_GetActorLocation()), this.O00.AdditionEqual(this.k00),
                        o.D_K2_SetActorLocation(this.O00.ToUeVector(), !1, void 0, !1))
            }
    }
    static BuildGridMoveTargets(t, e, i, r) {
        var o = [],
            s = new Set,
            a = new Set;
        if (this.yz0(o, s, t), this.N00(o, a, t.Applique), this.yz0(o, s, e), this.yz0(o, s, i), r)
            for (const c of r) this.pk0(o, s, a, c);
        return o
    }
    static BuildEntityMoveTargets(t) {
        var e = [];
        return this.yz0(e, new Set, t), e
    }
    static BuildRoleMoveTargets(t) {
        var e = [];
        return this.yz0(e, new Set, t), e
    }
    static yz0(t, e, i) {
        i && i.IsActorValid() && !e.has(i) && (e.add(i), t.push({
            Unit: i
        }))
    }
    static N00(t, e, i) {
        i?.IsValid() && !e.has(i) && (e.add(i), t.push({
            Actor: i
        }))
    }
    static pk0(t, e, i, r) {
        if (r.Unit) return !r.Unit.IsActorValid() || e.has(r.Unit) ? void 0 : (e.add(r.Unit), void t.push(r));
        r.Actor?.IsValid() && !i.has(r.Actor) && (i.add(r.Actor), t.push(r))
    }
}(exports.WuWaGoActorMoveHelper = WuWaGoActorMoveHelper)
.O00 = Vector_1.Vector.Create(), WuWaGoActorMoveHelper.x00 = Vector_1.Vector.Create(), WuWaGoActorMoveHelper.B00 =
    Vector_1.Vector.Create(), WuWaGoActorMoveHelper.k00 = Vector_1.Vector.Create();
//# sourceMappingURL=WuWaGoActorMoveHelper.js.map
