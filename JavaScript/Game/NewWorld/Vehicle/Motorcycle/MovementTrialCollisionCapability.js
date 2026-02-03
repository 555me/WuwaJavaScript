"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MovementTrailCollisionCapability = exports.iceRiderPositionName = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    Pool_1 = require("../../../../Core/Container/Pool"),
    PriorityQueue_1 = require("../../../../Core/Container/PriorityQueue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RenderDataManager_1 = require("../../../Render/Data/RenderDataManager"),
    ActorUtils_1 = require("../../../Utils/ActorUtils"),
    ColorUtils_1 = require("../../../Utils/ColorUtils"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    MAX_DISTANCE = 1700,
    DEBUG_KEY = "MovementTrailCollision";
exports.iceRiderPositionName = FNameUtil_1.FNameUtil.GetDynamicFName("IceRiderPosition");
class BoxComponentProxy {
    constructor(t = void 0) {
        this.BoxComponent = t
    }
}
class TrailSegment {
    constructor() {
        this.Box = void 0, this.SpawnTime = 0, this.Start = Vector_1.Vector.ZeroVectorProxy, this.End = Vector_1.Vector.ZeroVectorProxy
    }
}
class MovementTrailCollisionCapability {
    constructor(t = void 0, i = void 0, e = void 0) {
        this.Invoker = t, this.Owner = i, this.KuroTrailCollisionAsset = e, this.IgnoreInvoker = !0, this.f$g = void 0, this.g$g = void 0, this.C$g = void 0, this.p$g = !1, this.v$g = !1, this.TDe = void 0, this.AZl = Vector_1.Vector.Create(), this.y$g = Vector_1.Vector.Create(), this.Pln = -1, this.TickActive = t => {
            this.S$g(Time_1.Time.WorldTime)
        }, this.$cg = () => {
            this.p$g = !1, this.v$g = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 72, DEBUG_KEY + " OnMotorcycleWaterDetectedStart")
        }, this.Kcg = () => {
            this.v$g ? (this.v$g = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 72, DEBUG_KEY + " OnMotorcycleWaterDetectedEnd"), UE.KismetMaterialLibrary.SetVectorParameterValue(this.Invoker, RenderDataManager_1.RenderDataManager.Get().GetGlobalShaderParameters(), exports.iceRiderPositionName, void 0 === this.f$g || 0 === this.f$g.size ? ColorUtils_1.ColorUtils.LinearClear : ColorUtils_1.ColorUtils.LinearBlack)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 72, "检查BroadcastWaterDetectedTick逻辑，未调用Start就开始End")
        }, this.Ycg = (t, i, e) => {
            var s;
            this.v$g ? this.KuroTrailCollisionAsset?.IsValid() ? this.Invoker?.IsValid() ? (0 < ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 72, "OnMotorcycleWaterDetectedTick", ["location", i], ["normal", e]), this.AZl.DeepCopy(i), this.p$g ? (s = Vector_1.Vector.DistSquared(this.AZl, this.y$g), this.KuroTrailCollisionAsset.TeleportDistance > MathCommon_1.MathCommon.KindaSmallNumber && s > this.KuroTrailCollisionAsset.TeleportDistance * this.KuroTrailCollisionAsset.TeleportDistance ? this.ResetTrail() : this.KuroTrailCollisionAsset.StepDistance > MathCommon_1.MathCommon.KindaSmallNumber && s < this.KuroTrailCollisionAsset.StepDistance * this.KuroTrailCollisionAsset.StepDistance || this.M$g(this.y$g, this.AZl, e)) : (this.p$g = !0, this.y$g.DeepCopy(i), s = Vector_1.Vector.Create(this.Invoker.GetActorForwardVector()), this.M$g(this.AZl.Subtraction(s, Vector_1.Vector.Create()), this.AZl.Addition(s, Vector_1.Vector.Create()), e))) : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 72, DEBUG_KEY + " HandleWaterDetectedTick Invoker无效") : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 72, DEBUG_KEY + " HandleWaterDetectedTick KuroTrailCollisionAsset无效") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 72, DEBUG_KEY + " 检查BroadcastWaterDetectedTick逻辑，未调用Start就开始Tick")
        }
    }
    ResetTrail() {
        if (this.p$g = !1, this.y$g.Reset(), this.AZl.Reset(), this.f$g)
            for (const t of this.f$g) this.E$g(t);
        this.f$g?.clear(), this.g$g?.Clear()
    }
    Activate() {
        var t;
        this.KuroTrailCollisionAsset?.IsValid() ? (this.C$g = new Pool_1.Pool(this.KuroTrailCollisionAsset.MaxSegments, () => {
            var t;
            return this.Owner?.IsValid() && this.KuroTrailCollisionAsset?.IsValid() && (t = this.Owner.D_AddComponentByClass(UE.BoxComponent.StaticClass(), !1, void 0, !1))?.IsValid() ? (t.SetHiddenInGame(!0), this.I$g(t), t.K2_DetachFromComponent(1, 1, 1, !1), new BoxComponentProxy(t)) : MovementTrailCollisionCapability.T$g
        }, t => {
            t.BoxComponent?.IsValid() && t.BoxComponent.SetCollisionEnabled(0)
        }), this.f$g = new Set, this.g$g = new PriorityQueue_1.PriorityQueue((t, i) => t.SpawnTime - i.SpawnTime), this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(this.TickActive, this.KuroTrailCollisionAsset.StepInterval), this.Invoker?.IsValid() && (t = ActorUtils_1.ActorUtils.GetEntityByActor(this.Invoker))?.Valid && t.Entity?.Valid && (EventSystem_1.EventSystem.AddWithTarget(t.Entity, EventDefine_1.EEventName.MotorcycleWaterDetectedStart2, this.$cg), EventSystem_1.EventSystem.AddWithTarget(t.Entity, EventDefine_1.EEventName.MotorcycleWaterDetectedEnd2, this.Kcg), EventSystem_1.EventSystem.AddWithTarget(t.Entity, EventDefine_1.EEventName.MotorcycleWaterDetectedTick2, this.Ycg))) : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 72, DEBUG_KEY + " 没有配置KuroTrailCollisionAsset")
    }
    Deactivate() {
        var t;
        this.ResetTrail(), this.TDe && TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.Invoker?.IsValid() && (t = ActorUtils_1.ActorUtils.GetEntityByActor(this.Invoker))?.Valid && t.Entity?.Valid && (EventSystem_1.EventSystem.RemoveWithTarget(t.Entity, EventDefine_1.EEventName.MotorcycleWaterDetectedStart2, this.$cg), EventSystem_1.EventSystem.RemoveWithTarget(t.Entity, EventDefine_1.EEventName.MotorcycleWaterDetectedEnd2, this.Kcg), EventSystem_1.EventSystem.RemoveWithTarget(t.Entity, EventDefine_1.EEventName.MotorcycleWaterDetectedTick2, this.Ycg))
    }
    ShouldTickActive() {
        return !!this.f$g && 0 < this.f$g.size
    }
    M$g(t, i, e) {
        var s;
        this.KuroTrailCollisionAsset?.IsValid() ? this.f$g && this.C$g ? Time_1.Time.WorldTime - this.Pln < this.KuroTrailCollisionAsset.StepInterval || (this.Pln = Time_1.Time.WorldTime, i.Subtraction(t, Vector_1.Vector.Create()).Normalize() && (this.f$g.size >= this.KuroTrailCollisionAsset.MaxSegments && (s = this.g$g?.Top) && this.E$g(s), (s = this.C$g.Get() ?? this.C$g.Create())?.BoxComponent?.IsValid()) && (this.R$g(s.BoxComponent, t, i, e), this.b$g(s, t, i), UE.KismetMaterialLibrary.SetVectorParameterValue(this.Invoker, RenderDataManager_1.RenderDataManager.Get().GetGlobalShaderParameters(), exports.iceRiderPositionName, ColorUtils_1.ColorUtils.LinearBlack), this.y$g.DeepCopy(this.AZl))) : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 72, DEBUG_KEY + " SpawnOrExtendSegment Segments 或BoxPool 无效") : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 72, DEBUG_KEY + " SpawnOrExtendSegment KuroTrailCollisionAsset 无效")
    }
    R$g(t, i, e, s) {
        var o;
        t?.IsValid() ? (e.Subtraction(i, MathUtils_1.MathUtils.CommonTempVector), o = MathUtils_1.MathUtils.CommonTempVector.Size(), MathUtils_1.MathUtils.CommonTempVector.Normalize() ? s.Normalize() ? (i.Addition(e, MathUtils_1.MathUtils.CommonTempVector2), MathUtils_1.MathUtils.CommonTempVector2.MultiplyEqual(.5), i = Vector_1.Vector.Create(), MathUtils_1.MathUtils.CommonTempVector.Subtraction(s.Multiply(MathUtils_1.MathUtils.CommonTempVector.DotProduct(s), Vector_1.Vector.Create()), i), i.Normalize() ? (Vector_1.Vector.CrossProduct(s, i, MathUtils_1.MathUtils.CommonTempVector), e = UE.KismetMathLibrary.MakeRotationFromAxes(i.ToUeVectorOld(), MathUtils_1.MathUtils.CommonTempVector.ToUeVectorOld(), s.ToUeVectorOld()), this.L$g(t, MathUtils_1.MathUtils.CommonTempVector2.ToUeVector(), e, o)) : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 72, DEBUG_KEY + " UpdateBoxSegment 水面法线和移动方向平行")) : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 72, DEBUG_KEY + " UpdateBoxSegment normal 无效") : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 72, DEBUG_KEY + " UpdateBoxSegment dir 无效")) : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 72, DEBUG_KEY + " UpdateBoxSegment Box无效")
    }
    L$g(t, i, e, s) {
        t?.IsValid() && this.KuroTrailCollisionAsset?.IsValid() ? (t.K2_DetachFromComponent(1, 1, 1, !0), t.D_K2_SetWorldLocation(i, !1, void 0, !1), t.K2_SetWorldRotation(e, !1, void 0, !1), t.SetBoxExtent(new UE.Vector(.5 * s + this.KuroTrailCollisionAsset.PaddingAlong, this.KuroTrailCollisionAsset.HalfWidth, this.KuroTrailCollisionAsset.HalfHeight), !0), t.SetCollisionEnabled(1)) : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 72, DEBUG_KEY + " UpdateBoxShapeAndCollision Box或者KuroTrailCollisionAsset无效")
    }
    E$g(t) {
        return 0 < ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 72, DEBUG_KEY + " Recycle", ["segment", t]), t.Box?.BoxComponent?.IsValid() && (t.Box.BoxComponent.SetCollisionEnabled(0), this.C$g?.Put(t.Box)), t.Box = void 0, !(!this.f$g || !this.g$g) && (t = this.f$g.delete(t) && this.g$g.Remove(t), 0 === this.f$g.size && UE.KismetMaterialLibrary.SetVectorParameterValue(this.Invoker, RenderDataManager_1.RenderDataManager.Get().GetGlobalShaderParameters(), exports.iceRiderPositionName, ColorUtils_1.ColorUtils.LinearClear), t)
    }
    b$g(t, i, e) {
        var s;
        t?.BoxComponent?.IsValid() ? ((s = new TrailSegment).SpawnTime = Time_1.Time.WorldTime, s.Start = Vector_1.Vector.Create(i), s.End = Vector_1.Vector.Create(e), s.Box = t, this.f$g?.add(s), this.g$g?.Push(s), 0 < ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 72, DEBUG_KEY + " SpawnSegment", ["segment", s], ["segments", this.f$g])) : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 72, DEBUG_KEY + " SpawnSegment BoxComponent无效")
    }
    I$g(t) {
        t?.IsValid() && this.KuroTrailCollisionAsset?.IsValid() ? (t.SetMobility(this.KuroTrailCollisionAsset.Mobility), t.SetCollisionProfileName(this.KuroTrailCollisionAsset.CollisionProfileName.Name), t.SetGenerateOverlapEvents(this.KuroTrailCollisionAsset.bGenerateOverlapEvents), t.bKuroOverlapNotify = this.KuroTrailCollisionAsset.bKuroOverlapNotify, t.bKuroPassiveCollisionUpdateOverlapsWhenEnterOverlap = this.KuroTrailCollisionAsset.bKuroPassiveCollisionUpdateOverlapsWhenEnterOverlap, t.bKuroPassiveCollision = this.KuroTrailCollisionAsset.bKuroPassiveCollision, this.KuroTrailCollisionAsset.bIgnoreOwner && this.Owner?.IsValid() && t.IgnoreActorWhenMoving(this.Owner, !0), this.IgnoreInvoker && this.Invoker?.IsValid() && t.IgnoreActorWhenMoving(this.Invoker, !0)) : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 72, DEBUG_KEY + " ApplyCollisionSetup Box或者KuroTrailCollisionAsset无效")
    }
    S$g(t) {
        if (this.KuroTrailCollisionAsset?.IsValid() && !(this.KuroTrailCollisionAsset.TTLSeconds < MathCommon_1.MathCommon.KindaSmallNumber) && this.f$g && !(this.f$g.size <= 0) && this.Invoker?.IsValid() && this.Owner?.IsValid()) {
            var i = ActorUtils_1.ActorUtils.GetEntityByActor(this.Invoker);
            if (i?.Valid && i.Entity?.Valid) {
                var e = i.Entity.CheckGetComponent(1);
                if (e) {
                    MathUtils_1.MathUtils.CommonTempVector.FromUeVector(this.Owner.D_K2_GetActorLocation()), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(e, MathUtils_1.MathUtils.CommonTempVector);
                    var s, o = MAX_DISTANCE * MAX_DISTANCE,
                        h = this.KuroTrailCollisionAsset.StepDistance * this.KuroTrailCollisionAsset.StepDistance;
                    for (const r of this.f$g) r.Box?.BoxComponent?.IsValid() ? (0 < ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(DEBUG_KEY) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 72, DEBUG_KEY + " TrimByTTL", ["segment", r]), UE.KismetSystemLibrary.DrawDebugBox(this.Owner, r.Box.BoxComponent.K2_GetComponentLocation(), r.Box.BoxComponent.BoxExtent, ColorUtils_1.ColorUtils.LinearGreen, r.Box.BoxComponent.K2_GetComponentRotation())), MathUtils_1.MathUtils.CommonTempVector2.DeepCopy(r.End), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(e, MathUtils_1.MathUtils.CommonTempVector2), o < (s = Vector_1.Vector.DistSquared(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempVector2)) ? this.E$g(r) : this.v$g && !this.Invoker.bHidden && s < h ? r.SpawnTime = t : t - r.SpawnTime > this.KuroTrailCollisionAsset.TTLSeconds * MathUtils_1.MathUtils.SecondToMillisecond && this.E$g(r)) : this.E$g(r)
                }
            }
        }
    }
}(exports.MovementTrailCollisionCapability = MovementTrailCollisionCapability).T$g = new BoxComponentProxy(void 0);
//# sourceMappingURL=MovementTrialCollisionCapability.js.map