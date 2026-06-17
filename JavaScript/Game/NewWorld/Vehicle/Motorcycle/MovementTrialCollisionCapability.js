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
        this.Box = void 0, this.SpawnTime = 0, this.Start = Vector_1.Vector.ZeroVectorProxy, this.End = Vector_1
            .Vector.ZeroVectorProxy
    }
}
class MovementTrailCollisionCapability {
    constructor(t = void 0, i = void 0, e = void 0) {
        this.Invoker = t, this.Owner = i, this.KuroTrailCollisionAsset = e, this.IgnoreInvoker = !0, this.xuC =
            void 0, this.BuC = void 0, this.kuC = void 0, this.quC = !1, this.OuC = !1, this.TDe = void 0, this
            .AZl = Vector_1.Vector.Create(), this.GuC = Vector_1.Vector.Create(), this.Pln = -1, this.TickActive =
            t => {
                this.FuC(Time_1.Time.WorldTime)
            }
    }
    ResetTrail() {
        if (this.quC = !1, this.GuC.Reset(), this.AZl.Reset(), this.xuC)
            for (const t of this.xuC) this.VuC(t);
        this.xuC?.clear(), this.BuC?.Clear()
    }
    Activate() {
        this.KuroTrailCollisionAsset?.IsValid() ? (this.kuC = new Pool_1.Pool(this.KuroTrailCollisionAsset
            .MaxSegments, () => {
                var t;
                return this.Owner?.IsValid() && this.KuroTrailCollisionAsset?.IsValid() && (t = this.Owner
                        .D_AddComponentByClass(UE.BoxComponent.StaticClass(), !1, void 0, !1))
                    ?.IsValid() ? (t.SetHiddenInGame(!0), this.HuC(t), t.K2_DetachFromComponent(1, 1, 1, !
                        1), new BoxComponentProxy(t)) : MovementTrailCollisionCapability.juC
            }, t => {
                t.BoxComponent?.IsValid() && t.BoxComponent.SetCollisionEnabled(0)
            }), this.xuC = new Set, this.BuC = new PriorityQueue_1.PriorityQueue((t, i) => t.SpawnTime - i
            .SpawnTime), this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(this.TickActive, this
            .KuroTrailCollisionAsset.StepInterval)) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 72,
            DEBUG_KEY + " 没有配置KuroTrailCollisionAsset")
    }
    Deactivate() {
        this.ResetTrail(), this.TDe && TimerSystem_1.GameplayTimerSystem.Remove(this.TDe)
    }
    ShouldTickActive() {
        return !!this.xuC && 0 < this.xuC.size
    }
    NuC(t, i, e) {
        var o;
        this.KuroTrailCollisionAsset?.IsValid() ? this.xuC && this.kuC ? Time_1.Time.WorldTime - this.Pln < this
            .KuroTrailCollisionAsset.StepInterval || (this.Pln = Time_1.Time.WorldTime, i.Subtraction(t, Vector_1
                    .Vector.Create())
                .Normalize() && (this.xuC.size >= this.KuroTrailCollisionAsset.MaxSegments && (o = this.BuC?.Top) &&
                    this.VuC(o), (o = this.kuC.Get() ?? this.kuC.Create())
                    ?.BoxComponent?.IsValid()) && (this.$uC(o.BoxComponent, t, i, e), this.WuC(o, t, i), UE
                    .KismetMaterialLibrary.SetVectorParameterValue(this.Invoker, RenderDataManager_1
                        .RenderDataManager.Get()
                        .GetGlobalShaderParameters(), exports.iceRiderPositionName, ColorUtils_1.ColorUtils
                        .LinearBlack), this.GuC.DeepCopy(this.AZl))) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "Movement", 72, DEBUG_KEY + " SpawnOrExtendSegment Segments 或BoxPool 无效") : Log_1.Log
        .CheckError() && Log_1.Log.Error("Movement", 72, DEBUG_KEY +
                " SpawnOrExtendSegment KuroTrailCollisionAsset 无效")
    }
    $uC(t, i, e, o) {
        var s;
        t?.IsValid() ? (e.Subtraction(i, MathUtils_1.MathUtils.CommonTempVector), s = MathUtils_1.MathUtils
                .CommonTempVector.Size(), MathUtils_1.MathUtils.CommonTempVector.Normalize() ? o.Normalize() ? (i
                    .Addition(e, MathUtils_1.MathUtils.CommonTempVector2), MathUtils_1.MathUtils.CommonTempVector2
                    .MultiplyEqual(.5), i = Vector_1.Vector.Create(), MathUtils_1.MathUtils.CommonTempVector
                    .Subtraction(o.Multiply(MathUtils_1.MathUtils.CommonTempVector.DotProduct(o), Vector_1.Vector
                        .Create()), i), i.Normalize() ? (Vector_1.Vector.CrossProduct(o, i, MathUtils_1.MathUtils
                        .CommonTempVector), e = UE.KismetMathLibrary.MakeRotationFromAxes(i.ToUeVectorOld(),
                        MathUtils_1.MathUtils.CommonTempVector.ToUeVectorOld(), o.ToUeVectorOld()), this.KuC(t,
                        MathUtils_1.MathUtils.CommonTempVector2.ToUeVector(), e, s)) : Log_1.Log.CheckError() &&
                    Log_1.Log.Error("Movement", 72, DEBUG_KEY + " UpdateBoxSegment 水面法线和移动方向平行")) : Log_1.Log
                .CheckError() && Log_1.Log.Error("Movement", 72, DEBUG_KEY + " UpdateBoxSegment normal 无效") : Log_1
                .Log.CheckError() && Log_1.Log.Error("Movement", 72, DEBUG_KEY + " UpdateBoxSegment dir 无效")) :
            Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 72, DEBUG_KEY + " UpdateBoxSegment Box无效")
    }
    KuC(t, i, e, o) {
        t?.IsValid() && this.KuroTrailCollisionAsset?.IsValid() ? (t.K2_DetachFromComponent(1, 1, 1, !0), t
                .D_K2_SetWorldLocation(i, !1, void 0, !1), t.K2_SetWorldRotation(e, !1, void 0, !1), t.SetBoxExtent(
                    new UE.Vector(.5 * o + this.KuroTrailCollisionAsset.PaddingAlong, this.KuroTrailCollisionAsset
                        .HalfWidth, this.KuroTrailCollisionAsset.HalfHeight), !0), t.SetCollisionEnabled(1)) : Log_1
            .Log.CheckError() && Log_1.Log.Error("Movement", 72, DEBUG_KEY +
                " UpdateBoxShapeAndCollision Box或者KuroTrailCollisionAsset无效")
    }
    VuC(t) {
        return 0 < ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(DEBUG_KEY) && Log_1.Log
        .CheckInfo() && Log_1.Log.Info("Movement", 72, DEBUG_KEY + " Recycle", ["segment", t]), t.Box?.BoxComponent
            ?.IsValid() && (t.Box.BoxComponent.SetCollisionEnabled(0), this.kuC?.Put(t.Box)), t.Box = void 0, !(!
                this.xuC || !this.BuC) && (t = this.xuC.delete(t) && this.BuC.Remove(t), 0 === this.xuC.size && UE
                .KismetMaterialLibrary.SetVectorParameterValue(this.Invoker, RenderDataManager_1.RenderDataManager
                    .Get()
                    .GetGlobalShaderParameters(), exports.iceRiderPositionName, ColorUtils_1.ColorUtils.LinearClear
                    ), t)
    }
    WuC(t, i, e) {
        var o;
        t?.BoxComponent?.IsValid() ? ((o = new TrailSegment)
                .SpawnTime = Time_1.Time.WorldTime, o.Start = Vector_1.Vector.Create(i), o.End = Vector_1.Vector
                .Create(e), o.Box = t, this.xuC?.add(o), this.BuC?.Push(o), 0 < ModelManager_1.ModelManager
                .SundryModel.GetModuleDebugLevel(DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement",
                    72, DEBUG_KEY + " SpawnSegment", ["segment", o], ["segments", this.xuC])) : Log_1.Log
            .CheckError() && Log_1.Log.Error("Movement", 72, DEBUG_KEY + " SpawnSegment BoxComponent无效")
    }
    HuC(t) {
        t?.IsValid() && this.KuroTrailCollisionAsset?.IsValid() ? (t.SetMobility(this.KuroTrailCollisionAsset
                    .Mobility), t.SetCollisionProfileName(this.KuroTrailCollisionAsset.CollisionProfileName.Name), t
                .SetGenerateOverlapEvents(this.KuroTrailCollisionAsset.bGenerateOverlapEvents), t
                .bKuroOverlapNotify = this.KuroTrailCollisionAsset.bKuroOverlapNotify, t
                .bKuroPassiveCollisionUpdateOverlapsWhenEnterOverlap = this.KuroTrailCollisionAsset
                .bKuroPassiveCollisionUpdateOverlapsWhenEnterOverlap, t.bKuroPassiveCollision = this
                .KuroTrailCollisionAsset.bKuroPassiveCollision, this.KuroTrailCollisionAsset.bIgnoreOwner && this
                .Owner?.IsValid() && t.IgnoreActorWhenMoving(this.Owner, !0), this.IgnoreInvoker && this.Invoker
                ?.IsValid() && t.IgnoreActorWhenMoving(this.Invoker, !0)) : Log_1.Log.CheckError() && Log_1.Log
            .Error("Movement", 72, DEBUG_KEY + " ApplyCollisionSetup Box或者KuroTrailCollisionAsset无效")
    }
    FuC(t) {
        if (this.KuroTrailCollisionAsset?.IsValid() && !(this.KuroTrailCollisionAsset.TTLSeconds < MathCommon_1
                .MathCommon.KindaSmallNumber) && this.xuC && !(this.xuC.size <= 0) && this.Invoker?.IsValid() &&
            this.Owner?.IsValid()) {
            var i = ActorUtils_1.ActorUtils.GetEntityByActor(this.Invoker);
            if (i?.Valid && i.Entity?.Valid) {
                var e = i.Entity.CheckGetComponent(1);
                if (e) {
                    MathUtils_1.MathUtils.CommonTempVector.FromUeVector(this.Owner.D_K2_GetActorLocation()),
                        GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(e, MathUtils_1.MathUtils
                            .CommonTempVector);
                    var o, s = MAX_DISTANCE * MAX_DISTANCE,
                        r = this.KuroTrailCollisionAsset.StepDistance * this.KuroTrailCollisionAsset.StepDistance;
                    for (const h of this.xuC) h.Box?.BoxComponent?.IsValid() ? (0 < ModelManager_1.ModelManager
                        .SundryModel.GetModuleDebugLevel(DEBUG_KEY) && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                "Movement", 72, DEBUG_KEY + " TrimByTTL", ["segment", h]), UE
                            .KismetSystemLibrary.DrawDebugBox(this.Owner, h.Box.BoxComponent
                                .K2_GetComponentLocation(), h.Box.BoxComponent.BoxExtent, ColorUtils_1
                                .ColorUtils.LinearGreen, h.Box.BoxComponent.K2_GetComponentRotation())),
                        MathUtils_1.MathUtils.CommonTempVector2.DeepCopy(h.End), GravityUtils_1.GravityUtils
                        .ConvertToPlanarVectorForActor(e, MathUtils_1.MathUtils.CommonTempVector2), s < (o =
                            Vector_1.Vector.DistSquared(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1
                                .MathUtils.CommonTempVector2)) ? this.VuC(h) : this.OuC && !this.Invoker
                        .bHidden && o < r ? h.SpawnTime = t : t - h.SpawnTime > this.KuroTrailCollisionAsset
                        .TTLSeconds * MathUtils_1.MathUtils.SecondToMillisecond && this.VuC(h)) : this.VuC(h)
                }
            }
        }
    }
    OnWaterDetectedStart() {
        this.quC = !1, this.OuC = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 72, DEBUG_KEY +
            " OnWaterDetectedStart")
    }
    OnWaterDetectedEnd() {
        this.OuC ? (this.OuC = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 72, DEBUG_KEY +
                " OnWaterDetectedEnd"), UE.KismetMaterialLibrary.SetVectorParameterValue(this.Invoker,
                RenderDataManager_1.RenderDataManager.Get()
                .GetGlobalShaderParameters(), exports.iceRiderPositionName, void 0 === this.xuC || 0 === this
                .xuC.size ? ColorUtils_1.ColorUtils.LinearClear : ColorUtils_1.ColorUtils.LinearBlack)) : Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("Movement", 72, "检查BroadcastWaterDetectedTick逻辑，未调用Start就开始End")
    }
    OnWaterDetectedTick(t, i, e) {
        var o;
        this.OuC ? this.KuroTrailCollisionAsset?.IsValid() ? this.Invoker?.IsValid() ? (0 < ModelManager_1
                .ModelManager.SundryModel.GetModuleDebugLevel(DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "Movement", 72, "OnWaterDetectedTick", ["location", i], ["normal", e]), this.AZl.DeepCopy(i),
                this.quC ? (o = Vector_1.Vector.DistSquared(this.AZl, this.GuC), this.KuroTrailCollisionAsset
                    .TeleportDistance > MathCommon_1.MathCommon.KindaSmallNumber && o > this.KuroTrailCollisionAsset
                    .TeleportDistance * this.KuroTrailCollisionAsset.TeleportDistance ? this.ResetTrail() : this
                    .KuroTrailCollisionAsset.StepDistance > MathCommon_1.MathCommon.KindaSmallNumber && o < this
                    .KuroTrailCollisionAsset.StepDistance * this.KuroTrailCollisionAsset.StepDistance || this.NuC(
                        this.GuC, this.AZl, e)) : (this.quC = !0, this.GuC.DeepCopy(i), o = Vector_1.Vector.Create(
                    this.Invoker.GetActorForwardVector()), this.NuC(this.AZl.Subtraction(o, Vector_1.Vector
                    .Create()), this.AZl.Addition(o, Vector_1.Vector.Create()), e))) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("Movement", 72, DEBUG_KEY + " HandleWaterDetectedTick Invoker无效") : Log_1.Log
            .CheckError() && Log_1.Log.Error("Movement", 72, DEBUG_KEY +
                " HandleWaterDetectedTick KuroTrailCollisionAsset无效") : Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                "Movement", 72, DEBUG_KEY + " 检查BroadcastWaterDetectedTick逻辑，未调用Start就开始Tick")
    }
}(exports.MovementTrailCollisionCapability = MovementTrailCollisionCapability)
.juC = new BoxComponentProxy(void 0);
//# sourceMappingURL=MovementTrialCollisionCapability.js.map
