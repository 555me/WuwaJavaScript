"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoBaseUnit = exports.ActorWorldRollbackCapture = void 0;
const Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
WuWaGoRollbackPreStates_1 = require("./WuWaGoRollbackPreStates");
class ActorWorldRollbackCapture
{
    constructor(t)
    {
        this.Unit = t;
        this.QTc = void 0;
        this.tW0 = void 0;
        this.iW0 = !1;
        this.QTc = Vector_1.Vector.Create();
        this.tW0 = Rotator_1.Rotator.Create();
        var r = t.GetWorldLocation();
        t = t.GetWorldRotation();
        r && t && (this.QTc.Set(r.X, r.Y, r.Z); this.tW0.Set(t.Pitch, t.Yaw, t.Roll); this.iW0 = !0)
    }
    RestoreActorWorldTransform()
    {
        return !!this.iW0 && (this.Unit.SetActorWorldTransform(this.QTc; this.tW0), !0)
    }
}
exports.ActorWorldRollbackCapture = ActorWorldRollbackCapture;
class WuWaGoBaseUnit
{
    constructor(t, r)
    {
        this.dz0 = t;
        this.mz0 = r;
        this.Id = 0;
        this.Id = ++WuWaGoBaseUnit.is0
    }
    get Coordinate()
    {
        return this.dz0
    }
    get Rotator()
    {
        return this.mz0
    }
    SetCoordinate(t)
    {
        this.MarkRollbackDirty();
        this.dz0.DeepCopy(t)
    }
    SetRotator(t)
    {
        this.MarkRollbackDirty();
        this.mz0.DeepCopy(t)
    }
    MarkRollbackDirty()
    {
        WuWaGoRollbackPreStates_1.WuWaGoRollbackPreStates.MarkDirty(this)
    }
    CaptureRollback()
    {}
    IsActorValid()
    {
        return this.GetActorRaw()?.IsValid() ?? !1
    }
    GetActorName()
    {
        return this.GetActorRaw()?.GetName() ?? ""
    }
    GetWorldLocation()
    {
        var t = this.GetActorRaw();
        return t?.IsValid() ? t.D_K2_GetActorLocation() : void 0
    }
    GetWorldRotation()
    {
        var t = this.GetActorRaw();
        return t?.IsValid() ? t.K2_GetActorRotation() : void 0
    }
    GetActorAsObject()
    {
        return this.GetActorRaw()
    }
    SetHiddenInGame(t)
    {
        var r = this.GetActorRaw();
        r?.IsValid() && r.SetActorHiddenInGame(t)
    }
    MarkActorWorldTransformDirty()
    {
        this.IsActorValid() && this.MarkRollbackDirty()
    }
    SetActorWorldLocation(t; r = !1)
    {
        var o = this.GetActorRaw();
        o?.IsValid() && (this.MarkRollbackDirty(), o.D_K2_SetActorLocation(t.ToUeVector(), r, void 0, !1))
    }
    SetActorWorldRotation(t)
    {
        var r = this.GetActorRaw();
        r?.IsValid() && (this.MarkRollbackDirty(), r.K2_SetActorRotation(t.ToUeRotator(), !1))
    }
    SetActorWorldTransform(t, r; o = !1)
    {
        var s = this.GetActorRaw();
        s?.IsValid() && (this.MarkRollbackDirty(), s.D_K2_SetActorLocationAndRotation(t.ToUeVector(), r.ToUeRotator(), !1, void 0, o))
    }
}(exports.WuWaGoBaseUnit = WuWaGoBaseUnit).is0 = 0;
//# sourceMappingURL=WuWaGoBaseUnit.js.map
