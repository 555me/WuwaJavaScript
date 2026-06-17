"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.clearFollowShooterAttachStrategiesStateForSceneComponent = exports.getSceneComponentAttachStrategy =
    exports.setSceneComponentAttachStrategy = exports.getAllFollowShooterAttachStrategies = exports
    .getFollowShooterAttachStrategy = exports.LockOnAimTarget = exports.CameraAimTarget = void 0;
const UE = require("ue"),
    CommonDefine_1 = require("../../../../../../../Core/Define/CommonDefine"),
    MathCommon_1 = require("../../../../../../../Core/Utils/Math/MathCommon"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    Global_1 = require("../../../../../../Global"),
    IFollow_1 = require("./IFollow");
class CameraAimTarget extends IFollow_1.FollowShooterAimTarget {
    constructor(t, e) {
        super(), this.CameraForwardDistance = t, this.UpVector = e
    }
    ComputeBaseRotator(t) {
        var e = Global_1.Global.CharacterCameraManager.D_GetActorForwardVector(),
            e = Global_1.Global.CharacterCameraManager.D_GetCameraLocation()
            .op_Addition(e.op_Multiply(this.CameraForwardDistance))
            .op_Subtraction(t)
            .GetSafeNormal(MathUtils_1.MathUtils.KindaSmallNumber);
        return UE.KuroAnimMathLibrary.LookRotation_ForwardFirst(e.op_ToVector(), this.UpVector)
    }
}
exports.CameraAimTarget = CameraAimTarget;
class LockOnAimTarget extends IFollow_1.FollowShooterAimTarget {
    constructor(t) {
        super(), this.TargetLocationDouble = t
    }
    ComputeBaseRotator(t) {
        return UE.KismetMathLibrary.D_FindLookAtRotation(t, this.TargetLocationDouble)
    }
}
exports.LockOnAimTarget = LockOnAimTarget;
class DirectAttachStrategy {
    OnAttach(t, e, o) {
        t.K2_AttachToComponent(o, e.Socket, e.AttachLocationRule, e.AttachRotationRule, e.AttachScaleRule, !1), t
            .SetAbsolute(e.AbsoluteLocation, e.AbsoluteRotation, e.AbsoluteScale)
    }
    OnDetach(t, e) {
        t.K2_DetachFromComponent(e.DetachLocationRule, e.DetachRotationRule, e.DetachScaleRule, !1)
    }
    UpdateTransform(t, e) {
        t.SetAbsolute(!1, !0, !1);
        var o = t.D_K2_GetComponentToWorld(),
            r = e.AimTarget.ComputeTargetWorldRotator(o.GetLocation(), e.RotateOffset),
            o = o.GetRotation()
            .AngularDistance(r.Quaternion()) * MathCommon_1.MathCommon.RadToDeg,
            r = UE.KismetMathLibrary.RInterpTo(t.K2_GetComponentRotation(), r, e.DeltaTimeMs / CommonDefine_1
                .MILLIONSECOND_PER_SECOND, e.RotationInterpSpeed);
        return t.K2_SetWorldRotation(r, !1, void 0, !0), o
    }
}
class SocketTrackingStrategy {
    constructor() {
        this.nT0 = new Map
    }
    OnAttach(t, e, o) {
        this.nT0.set(t, {
            TargetComponent: new WeakRef(o),
            SocketName: e.Socket
        });
        o = o.D_GetSocketTransform(e.Socket, 0);
        t.D_K2_SetWorldTransform(o, !1, void 0, !0)
    }
    OnDetach(t, e) {
        this.nT0.delete(t)
    }
    ClearForSceneComponent(t) {
        this.nT0.delete(t)
    }
    UpdateTransform(t, e) {
        var o = this.sT0(t);
        if (o) {
            var r, a = o.TargetComponent.deref();
            if (a?.IsValid()) return a = a.D_K2_GetComponentLocation(), a = e.AimTarget.ComputeTargetWorldRotator(a,
                    e.RotateOffset), r = this.aT0(t, o) ?? t.K2_GetComponentRotation(), e = (r = UE
                    .KismetMathLibrary.RInterpTo(r, a, e.DeltaTimeMs / CommonDefine_1.MILLIONSECOND_PER_SECOND,
                        e.RotationInterpSpeed))
                .Quaternion()
                .AngularDistance(a.Quaternion()) * MathCommon_1.MathCommon.RadToDeg, (a = this.hT0(o, r)) && t
                .D_K2_SetWorldTransform(a, !1, void 0, !0), e
        }
    }
    sT0(t) {
        var e = this.nT0.get(t);
        if (e) {
            if (e.TargetComponent.deref()
                ?.IsValid()) return e;
            this.nT0.delete(t)
        }
    }
    hT0(t, e) {
        var o = t.TargetComponent.deref();
        if (o?.IsValid()) return t = o.D_GetSocketTransform(t.SocketName, 2), o = o.D_K2_GetComponentToWorld(), e =
            UE.KismetMathLibrary.MakeTransformDouble(o.GetLocation(), e, o.GetScale3D()
                .op_ToVector()), UE.KismetMathLibrary.D_ComposeTransforms(t, e)
    }
    aT0(t, e) {
        var o = e.TargetComponent.deref();
        if (o?.IsValid()) return o = o.D_GetSocketTransform(e.SocketName, 2), e = t.K2_GetComponentRotation(), t = o
            .GetRotation()
            .Inverse(), e.Quaternion()
            .op_Multiply(t)
            .Rotator()
    }
}
const strategyRegistry = new Map;

function registerFollowShooterAttachStrategy(t, e) {
    strategyRegistry.set(t, e)
}

function getFollowShooterAttachStrategy(t) {
    t = strategyRegistry.get(t);
    return t || strategyRegistry.get(0)
}

function getAllFollowShooterAttachStrategies() {
    return [...strategyRegistry.values()]
}
exports.getFollowShooterAttachStrategy = getFollowShooterAttachStrategy, exports.getAllFollowShooterAttachStrategies =
    getAllFollowShooterAttachStrategies;
const sceneComponentAttachStrategyMap = new Map;

function setSceneComponentAttachStrategy(t, e) {
    sceneComponentAttachStrategyMap.set(t, e)
}

function getSceneComponentAttachStrategy(t) {
    return sceneComponentAttachStrategyMap.get(t) ?? 0
}

function clearFollowShooterAttachStrategiesStateForSceneComponent(t) {
    for (const e of strategyRegistry.values()) e instanceof SocketTrackingStrategy && e.ClearForSceneComponent(t);
    sceneComponentAttachStrategyMap.delete(t)
}
exports.setSceneComponentAttachStrategy = setSceneComponentAttachStrategy, exports.getSceneComponentAttachStrategy =
    getSceneComponentAttachStrategy, exports.clearFollowShooterAttachStrategiesStateForSceneComponent =
    clearFollowShooterAttachStrategiesStateForSceneComponent, registerFollowShooterAttachStrategy(0,
        new DirectAttachStrategy), registerFollowShooterAttachStrategy(1, new SocketTrackingStrategy);
//# sourceMappingURL=FollowShooterAttachStrategies.js.map
