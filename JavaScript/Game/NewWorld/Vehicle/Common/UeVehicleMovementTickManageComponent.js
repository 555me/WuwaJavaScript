"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s) {
    var o, r = arguments.length,
        n = r < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, i, s);
    else
        for (var h = e.length - 1; 0 <= h; h--)(o = e[h]) && (n = (r < 3 ? o(n) : 3 < r ? o(t, i, n) : o(t, i)) ||
            n);
    return 3 < r && n && Object.defineProperty(t, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UeVehicleMovementTickManageComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UeMovementTickManageComponent_1 = require("../../Common/Component/UeMovementTickManageComponent"),
    TsBaseVehicle_1 = require("../TsBaseVehicle"),
    MIN_MODEL_BUFFER_TIME = 60,
    PROFILE_KEY = "UeMovementTickManager.RevertCheck";
let UeVehicleMovementTickManageComponent = class UeVehicleMovementTickManageComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.ActorComp = void 0, this.VehicleMovement = void 0, this.AnimComp = void 0,
                this.VehiclePerformComp = void 0, this.VehicleMoveComp = void 0, this.DebugComp = void 0, this
                .SkelTickMgr = void 0, this.CacheActorLocation = Vector_1.Vector.Create(), this.CacheActorRotator =
                Rotator_1.Rotator.Create(), this.SkipNextTraceRevertCheck = !1, this.ForbiddenTickPoseInternal = !1,
                this.Frozen = !1, this.OnEntityBudgetTickEnableChange = e => {}, this.OnTeleportChangeLocation =
            () => {
                    this.ActorComp?.Valid && (this.SkipNextTraceRevertCheck = !0)
                }
        }
        static get Dependencies() {
            return [251]
        }
        get ForbiddenTickPose() {
            return this.ForbiddenTickPoseInternal
        }
        set ForbiddenTickPose(e) {
            this.ForbiddenTickPoseInternal !== e && (this.ForbiddenTickPoseInternal = e, this.VehicleMovement
                .bForbiddenTickPose = e)
        }
        OnInit() {
            return !0
        }
        OnStart() {
            if (this.ActorComp = this.Entity.GetComponent(251), this.VehicleMoveComp = this.Entity.GetComponent(
                253), this.AnimComp = this.Entity.GetComponent(252), this.VehiclePerformComp = this.Entity
                .GetComponent(250), this.DebugComp = this.Entity.GetComponent(33), this.SkelTickMgr = this.Entity
                .GetComponent(128), this.VehicleMovement = this.ActorComp.Owner.GetComponentByClass(UE
                    .KuroVehicleMovementComponent.StaticClass()), !this.VehicleMovement) return !1;
            this.VehicleMovement.SetKuroOnlyTickOutside(!0), this.VehicleMovement.SetComponentTickEnabled(!1);
            var e = this.ActorComp.Owner.GetComponentByClass(UE.CharacterMovementComponent.StaticClass());
            return !!e && (e.SetKuroOnlyTickOutside(!0), e.SetComponentTickEnabled(!1), EventSystem_1.EventSystem
                .AddWithTarget(this.Entity, EventDefine_1.EEventName.TeleportChangeLocation, this
                    .OnTeleportChangeLocation), this.ForbiddenTickPose = 1 < this.Entity.GetTickInterval(),
                UeMovementTickManageComponent_1.UeMovementTickController.AddManager(this, 1), !0)
        }
        OnEnd() {
            return this.SkipNextTraceRevertCheck = !1, EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                    EventDefine_1.EEventName.TeleportChangeLocation, this.OnTeleportChangeLocation),
                UeMovementTickManageComponent_1.UeMovementTickController.DeleteManager(this, 1), !0
        }
        OnDisable() {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "OnDisableVehicleMove", ["Actor", this.ActorComp
                ?.Actor.GetName()
            ])
        }
        OnEnable() {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "OnEnableVehicleMove", ["Actor", this.ActorComp
                ?.Actor.GetName()
            ]), this.AnimComp?.ConsumeRootMotion()
        }
        PreProxyTick(e) {
            this.TickMovement(e)
        }
        ProxyTick() {}
        CanTickDefault() {
            return this.Active
        }
        CanTickWithDistance() {
            return this.VehicleMoveComp ? this.Active && this.VehicleMoveComp.CanMoveWithDistance : this.Active
        }
        TickMovement(e) {
            if (this.VehicleMovement) {
                this.DebugComp && this.DebugComp.MarkDebugRecord("移动组件更新前 ", void 0, !0);
                for (const r of this.VehiclePerformComp.PassengerInfoMap.values())(r.PassengerEntity?.GetComponent(
                        33))
                    ?.MarkDebugRecord("载具移动组件更新前", void 0, !0);
                var t = this.ActorComp.Owner.CustomTimeDilation;
                if (this.VehicleMoveComp.CanMove() && !this.VehicleMoveComp.IsSpecialMove) {
                    var i = 1 < this.Entity.GetTickInterval();
                    if (this.ForbiddenTickPose = i || this.Frozen, i && this.AnimComp?.Valid && this.ActorComp.Owner
                        .WasRecentlyRenderedOnScreen())
                        if (e * t < MIN_MODEL_BUFFER_TIME) this.VehicleMovement.KuroTickComponentOutside(e *
                            MathUtils_1.MathUtils.MillisecondToSecond * t);
                        else {
                            var s = this.AnimComp.GetMeshTransform();
                            if (this.CacheActorLocation.DeepCopy(this.ActorComp.ActorLocationProxy), this
                                .CacheActorRotator.DeepCopy(this.ActorComp.ActorRotationProxy), this.VehicleMovement
                                .KuroTickComponentOutside(e * MathUtils_1.MathUtils.MillisecondToSecond * t), this
                                .ActorComp.ResetAllCachedTime(), !this.TraceRevertCheck()) return void this
                                .ActorComp.SetActorLocationAndRotation(this.CacheActorLocation.ToUeVector(),
                                    this.CacheActorRotator.ToUeRotator(), "UeMovement.Revert", !1);
                            this.CacheActorLocation.Equals(this.ActorComp.ActorLocationProxy) && this
                                .CacheActorRotator.Equals(this.ActorComp.ActorRotationProxy) || this.AnimComp
                                .SetModelBuffer(s, e)
                        }
                    else {
                        this.CacheActorLocation.DeepCopy(this.ActorComp.ActorLocationProxy), this.CacheActorRotator
                            .DeepCopy(this.ActorComp.ActorRotationProxy);
                        s = i ? e : Time_1.Time.DeltaTime;
                        if (this.VehicleMovement.KuroTickComponentOutside(s * MathUtils_1.MathUtils
                                .MillisecondToSecond * t), this.ActorComp.ResetAllCachedTime(), !this
                            .TraceRevertCheck()) return void this.ActorComp.SetActorLocationAndRotation(this
                            .CacheActorLocation.ToUeVector(), this.CacheActorRotator.ToUeRotator(),
                            "UeMovement.Revert", !1)
                    }
                }
                this.DebugComp && this.DebugComp.MarkDebugRecord("移动组件更新后", void 0, !0);
                for (const n of this.VehiclePerformComp.PassengerInfoMap.values()) {
                    var o = n.PassengerEntity?.GetComponent(33);
                    (n.PassengerEntity?.GetComponent(1))
                    ?.ResetAllCachedTime(), o?.MarkDebugRecord("载具移动组件更新后", void 0, !0)
                }
            }
        }
        TraceRevertCheck() {
            if (this.SkipNextTraceRevertCheck) return !(this.SkipNextTraceRevertCheck = !1);
            if ("Motorcycle" === this.ActorComp?.CreatureData.GetBaseInfo()
                ?.Category.VehicleType) {
                var t = this.ActorComp?.Actor?.VehicleMovementComponent;
                if (t?.WheelDisplayInfosObj)
                    for (let e = t.WheelDisplayInfosObj.DisplayInfos.Num() - 1; 0 <= e; --e) {
                        var i, s = t.WheelDisplayInfosObj.DisplayInfos.Get(e);
                        (isNaN(s.WheelSpeed) || isNaN(s.WheelAccel)) && (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                                "Vehicle", 6, "Motor Error: Wheel", ["Index", e], ["Speed", s.WheelSpeed], ["Accel",
                                    s.WheelAccel
                                ]), (i = new UE.MotorWheelDisplayInfo)
                            .WheelSpeed = 0, i.WheelAccel = 0, i.WheelLocation = s.WheelLocation, t
                            .WheelDisplayInfosObj.DisplayInfos.Set(e, i))
                    }
                if (!this.CacheActorLocation.Equals(this.ActorComp.ActorLocationProxy)) {
                    var e = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace(),
                        o = (e.WorldContextObject = this.ActorComp.Actor, e.Radius = 5, TraceElementCommon_1
                            .TraceElementCommon.SetStartLocation(e, this.CacheActorLocation), TraceElementCommon_1
                            .TraceElementCommon.SetEndLocation(e, this.ActorComp.ActorLocationProxy), e
                            .ActorsToIgnore.Empty(), TraceElementCommon_1.TraceElementCommon.ShapeTrace(this
                                .ActorComp.Actor.CapsuleComponent, e, PROFILE_KEY, PROFILE_KEY));
                    if (o) {
                        var r = e.HitResult;
                        if (r.bBlockingHit)
                            for (let e = 0; e < r.GetHitCount(); ++e) {
                                var n = r.Actors.Get(e);
                                if (!(n instanceof TsBaseCharacter_1.default || n instanceof TsBaseVehicle_1
                                        .default)) return !1
                            }
                    }
                }
            }
            return !0
        }
    };
UeVehicleMovementTickManageComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(263)],
        UeVehicleMovementTickManageComponent), exports.UeVehicleMovementTickManageComponent =
    UeVehicleMovementTickManageComponent;
//# sourceMappingURL=UeVehicleMovementTickManageComponent.js.map
