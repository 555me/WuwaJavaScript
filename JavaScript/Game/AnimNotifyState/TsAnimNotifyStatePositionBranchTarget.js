"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    EntitySystem_1 = require("../../Core/Entity/EntitySystem"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil"),
    Quat_1 = require("../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    GlobalData_1 = require("../GlobalData"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle"),
    GravityUtils_1 = require("../Utils/GravityUtils"),
    INVALID_LAST_LOCATION_THRESHOLD_SQUARED = 4e6;
class PositionBranchTargetParams {
    constructor() {
        this.BaseActorComp = void 0, this.BaseUnifiedComp = void 0, this.BaseSkillComp = void 0, this
            .TargetBaseActorComp = void 0, this.TargetCharActorComp = void 0, this.TargetPos = void 0, this
            .NowTime = -0, this.TotalTime = -0, this.SocketName = "", this.LastLocation = Vector_1.Vector.Create()
    }
    RefreshTarget(i, t, s) {
        if (this.TargetBaseActorComp?.Entity?.Valid || (this.TargetBaseActorComp = void 0, this
                .TargetCharActorComp = void 0), i) switch (t) {
            case 0: {
                let t = ControllerHolder_1.ControllerHolder.BlackboardController.GetEntityIdByEntity(this
                    .BaseActorComp.Entity.Id, i);
                if (!t && !(t = ControllerHolder_1.ControllerHolder.BlackboardController.GetIntValueByEntity(
                        this.BaseActorComp.Entity.Id, i))) return !1;
                var h = EntitySystem_1.EntitySystem.Get(t);
                if (!h?.Valid) return !1;
                if (this.TargetBaseActorComp?.Entity?.Valid && this.TargetBaseActorComp.Entity.Id === h.Id)
                    return !0;
                this.TargetBaseActorComp = h.GetComponent(1), this.TargetCharActorComp = h.GetComponent(3), this
                    .SocketName = s;
                break
            }
            case 1:
                h = ControllerHolder_1.ControllerHolder.BlackboardController.GetVectorValueByEntity(this
                    .BaseActorComp.Entity.Id, i);
                if (!h) return !1;
                this.TargetPos = Vector_1.Vector.Create(h);
                break;
            default:
                return !1
        } else {
            t = this.BaseSkillComp?.GetSkillTargetForAns();
            if (!t?.Valid) return !1;
            if (this.TargetBaseActorComp?.Entity?.Valid && t.Id === this.TargetBaseActorComp.Entity.Id) return !
                0;
            this.TargetBaseActorComp = t.Entity.GetComponent(1), this.TargetCharActorComp = t.Entity
                .GetComponent(3), this.SocketName = this.BaseSkillComp.SkillTargetSocket
        }
        return this.LastLocation.DeepCopy(this.BaseActorComp.LastActorLocation), !0
    }
    Clear() {
        this.BaseActorComp = void 0, this.BaseUnifiedComp = void 0, this.BaseSkillComp = void 0, this
            .TargetBaseActorComp = void 0, this.TargetCharActorComp = void 0, this.TargetPos = void 0, this
            .SocketName = ""
    }
}
const paramPool = new Array,
    paramMap = new Map;
class TsAnimNotifyStatePositionBranchTarget extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.MoveCurve = void 0, this.Distance = 30, this.MaxSpeed = 2e3, this[
            "是否永远面向目标"] = !0, this["忽略Z轴方向"] = !0, this["忽略水平方向"] = !1, this["永远修正Z轴"] = !1, this["忽略双方半径"] = !
            1, this.IsShareTarget = !1, this.TargetOffset = void 0, this.TargetRotation = void 0, this
            .OffsetByOrientation = !1, this.OffsetByAbsolute = !1, this.MinHeightFromTargetFloor = 0, this[
                "允许反向移动"] = !1, this["允许正向移动"] = !0, this["黑板类型"] = 0, this["黑板值"] = "", this["黑板目标Socket"] =
            "", this["最小吸附距离"] = -0, this["最大吸附距离"] = -0, this.IsInitialize = !1, this.TsMoveCurve = void 0,
            this.TsDistance = -0, this.TsMaxDistance = -0, this.TsMinDistance = -0, this.TsMaxSpeed = -0, this
            .TsLookAtTarget = !1, this.TsIgnoreZ = !1, this.TsIgnoreHorizontal = !1, this.TsAlwaysMoveZ = !1,
            this.TsIgnoreRadius = !1, this.TsIsShareTarget = !1, this.TsTargetOffset = Vector_1.Vector.Create(),
            this.TsMinHeightFromTargetFloor = 0, this.TargetPos = Vector_1.Vector.Create(), this.TmpVector =
            Vector_1.Vector.Create(), this.TmpVector2 = Vector_1.Vector.Create(), this.TmpRotator = Rotator_1
            .Rotator.Create(), this.TmpQuat = Quat_1.Quat.Create(), this.TsAllowReverseMovement = !1, this
            .TsAllowForwardMovement = !0, this.TsBlackboardKey = "", this.TsBlackboardSocket = "", this
            .TsBlackboardType = 0
    }
    Constructor() {
        this.IsInitialize = !1, this.TsMoveCurve = void 0, this.TsDistance = -0, this.TsMaxDistance = -0, this
            .TsMinDistance = -0, this.TsMaxSpeed = -0, this.TsLookAtTarget = !1, this.TsIgnoreZ = !1, this
            .TsIgnoreHorizontal = !1, this.TsAlwaysMoveZ = !1, this.TsIgnoreRadius = !1, this
            .TsIsShareTarget = !1, this.TsTargetOffset = Vector_1.Vector.Create(), this
            .TsMinHeightFromTargetFloor = 0, this.TargetPos = Vector_1.Vector.Create(), this.TmpVector =
            Vector_1.Vector.Create(), this.TmpVector2 = Vector_1.Vector.Create(), this.TmpRotator = Rotator_1
            .Rotator.Create(), this.TmpQuat = Quat_1.Quat.Create(), this.TsAllowReverseMovement = !1, this
            .TsAllowForwardMovement = !0, this.TsBlackboardKey = "", this.TsBlackboardSocket = "", this
            .TsBlackboardType = 0
    }
    Initialize() {
        this.IsInitialize && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitialize = !0, this
            .TsMoveCurve = this.MoveCurve, this.TsDistance = this.Distance, this.TsMaxDistance = this
            .最大吸附距离, this.TsMinDistance = this.最小吸附距离, this.TsMaxSpeed = this.MaxSpeed, this
            .TsLookAtTarget = this.是否永远面向目标, this.TsIgnoreZ = this.忽略Z轴方向, this.TsIgnoreHorizontal = this
            .忽略水平方向, this.TsAlwaysMoveZ = this.永远修正Z轴, this.TsIgnoreRadius = this.忽略双方半径, this
            .TsIsShareTarget = this.IsShareTarget, this.TsAllowReverseMovement = this.允许反向移动, this
            .TsAllowForwardMovement = this.允许正向移动, this.TsBlackboardKey = this.黑板值, this.TsBlackboardType =
            this.黑板类型, this.TsBlackboardSocket = this.黑板目标Socket, this.TsTargetOffset = Vector_1.Vector
            .Create(this.TargetOffset), this.TmpRotator = Rotator_1.Rotator.Create(this.TargetRotation),
            this.TmpQuat.Reset(), this.TmpRotator.Quaternion(this.TmpQuat), this.TmpQuat.RotateVector(this
                .TsTargetOffset, this.TsTargetOffset), this.TsMinHeightFromTargetFloor = this
            .MinHeightFromTargetFloor, this.TargetPos.Reset(), this.TmpVector.Reset(), this.TmpVector2
            .Reset())
    }
    K2_NotifyBegin(t, i, s) {
        this.Initialize();
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default || t instanceof TsBaseVehicle_1.default)) return !1;
        var h = t.GetEntityNoBlueprint()
            ?.GetComponent(1);
        if (!h) return !1;
        var r, e = h.Entity.GetComponent(44);
        let a = void 0;
        if (!(a = this.TsIsShareTarget && (r = h.Entity.GetComponent(0), r = ModelManager_1.ModelManager
                .CreatureModel.GetEntity(r.GetSummonerId())
                ?.Entity, a = r?.GetComponent(44)) || e)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test",
            6, "No SkillComponent", ["Actor", h.Owner?.GetName()]), !1;
        let o = paramMap.get(h.Entity.Id);
        return (o = o || (paramPool.length ? paramPool.pop() : new PositionBranchTargetParams))
            .BaseActorComp = h, o.BaseUnifiedComp = h.Entity.GetComponent(114), o.BaseSkillComp = a, o.NowTime =
            0, o.TotalTime = s, o.RefreshTarget(this.TsBlackboardKey, this.TsBlackboardType, this
                .TsBlackboardSocket) ? paramMap.set(t.GetEntityIdNoBlueprint(), o) : Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("Movement", 6, "BranchTarget No Target"), !0
    }
    K2_NotifyTick(t, i, s) {
        return !(s < MathUtils_1.MathUtils.KindaSmallNumber || !((t = t.GetOwner()) instanceof TsBaseCharacter_1
            .default || t instanceof TsBaseVehicle_1.default) || !(t = paramMap.get(t
            .GetEntityIdNoBlueprint())) || (t.RefreshTarget(this.TsBlackboardKey, this.TsBlackboardType,
            this.TsBlackboardSocket) && (this.MoveToTarget(s, t), t.LastLocation.DeepCopy(t
            .BaseActorComp.ActorLocationProxy)), t.NowTime += s, 0))
    }
    K2_NotifyEnd(t, i) {
        var s, t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (t = t.CharacterActorComponent, !!(s = paramMap.get(t
            .Entity.Id))) && (paramMap.delete(t.Entity.Id), s.Clear(), paramPool.push(s), !0)
    }
    GetTargetPos(t, i) {
        var s, h;
        t.TargetPos ? (i.DeepCopy(t.TargetPos), this.OffsetByAbsolute ? this.TmpVector.DeepCopy(this
            .TsTargetOffset) : (this.OffsetByOrientation ? i.Subtraction(t.BaseActorComp
                .ActorLocationProxy, this.TmpVector) : t.BaseActorComp.ActorLocationProxy.Subtraction(i,
                this.TmpVector), this.TmpVector.ToOrientationQuat(this.TmpQuat), this.TmpQuat
            .RotateVector(this.TsTargetOffset, this.TmpVector)), i.AdditionEqual(this.TmpVector)) : (t
            .SocketName && t.TargetCharActorComp?.Actor ? i.FromUeVector(t.TargetCharActorComp.Actor.Mesh
                .D_GetSocketLocation(FNameUtil_1.FNameUtil.GetDynamicFName(t.SocketName))) : i.DeepCopy(t
                .TargetBaseActorComp.ActorLocationProxy), this.OffsetByAbsolute ? this.TmpVector.DeepCopy(
                this.TsTargetOffset) : (this.OffsetByOrientation ? (i.Subtraction(t.BaseActorComp
                    .ActorLocationProxy, this.TmpVector), this.TmpVector.ToOrientationQuat(this
                .TmpQuat), this.TmpQuat) : t.TargetBaseActorComp.ActorQuatProxy)
            .RotateVector(this.TsTargetOffset, this.TmpVector), i.AdditionEqual(this.TmpVector), t
            .TargetCharActorComp && (s = GravityUtils_1.GravityUtils.GetZnInGravityForActor(t
                    .TargetBaseActorComp, t.TargetCharActorComp.FloorLocation) + this
                .TsMinHeightFromTargetFloor, (h = GravityUtils_1.GravityUtils.GetZnInGravityForActor(t
                    .TargetBaseActorComp, i)) < s) && GravityUtils_1.GravityUtils.AddZnInGravityForActor(t
                .TargetBaseActorComp, i, s - h))
    }
    GetTowardVector(t, i) {
        this.GetTargetPos(t, this.TargetPos), this.TargetPos.Subtraction(t.BaseActorComp.ActorLocationProxy,
            this.TmpVector), this.TargetPos.Subtraction(t.LastLocation, this.TmpVector2);
        var s = this.TmpVector.DotProduct(this.TmpVector2);
        return i.DeepCopy(this.TmpVector), this.TsIgnoreZ ? (GravityUtils_1.GravityUtils
                .ConvertToPlanarVectorForActor(t.BaseActorComp, i), s < 0 ? -1 : i.Size()) : this
            .TsIgnoreHorizontal ? (GravityUtils_1.GravityUtils.ConvertToVerticalVectorForActor(t.BaseActorComp,
                i), s < 0 ? -1 : i.Size()) : s < 0 ? -1 : Math.sqrt(GravityUtils_1.GravityUtils
                .GetPlanarSizeSquared2dForActor(t.BaseActorComp, i))
    }
    GetRate(t, i) {
        let s = 1;
        t = i.NowTime + t;
        if (i.TotalTime <= t) s = 1;
        else if (this.TsMoveCurve) {
            var h = this.TsMoveCurve.GetFloatValue(i.NowTime / i.TotalTime),
                r = this.TsMoveCurve.GetFloatValue(t / i.TotalTime);
            if (1 <= h) return 0;
            s = (r - h) / (1 - h)
        } else {
            r = MathUtils_1.MathUtils.GetCubicValue(i.NowTime / i.TotalTime), h = MathUtils_1.MathUtils
                .GetCubicValue(t / i.TotalTime);
            if (1 <= r) return 0;
            s = (h - r) / (1 - r)
        }
        return s
    }
    MoveToTarget(i, s) {
        var h = this.GetTowardVector(s, this.TmpVector);
        if (!(0 < this.TsMinDistance && h < this.TsMinDistance || 0 < this.TsMaxDistance && h > this
                .TsMaxDistance)) {
            let t = this.TsDistance;
            if (this.TsIgnoreRadius || (t += s.BaseActorComp.ScaledRadius, s.TargetCharActorComp && !s
                    .SocketName && (t += s.TargetCharActorComp.ScaledRadius)), h > MathUtils_1.MathUtils
                .KindaSmallNumber && (t < h && this.TsAllowForwardMovement || t > h && this
                    .TsAllowReverseMovement)) {
                if (this.TsMaxSpeed <= 0) return;
                var h = this.GetRate(i, s);
                if (h <= 0) return;
                var r = this.TmpVector.Size(),
                    h = MathUtils_1.MathUtils.Clamp((r - t) * h, -this.TsMaxSpeed * i, this.TsMaxSpeed * i);
                this.TmpVector.MultiplyEqual(h / r)
            } else s.LastLocation.Subtraction(s.BaseActorComp.ActorLocationProxy, this.TmpVector), this
                .TsAlwaysMoveZ && !this.TsIgnoreZ ? (h = this.GetRate(i, s), this.TargetPos.Subtraction(s
                        .BaseActorComp.ActorLocationProxy, this.TmpVector2), r = MathUtils_1.MathUtils.Clamp(
                        GravityUtils_1.GravityUtils.GetZnInGravityForActor(s.BaseActorComp, this.TmpVector2) *
                        h, -this.TsMaxSpeed * i, this.TsMaxSpeed * i), GravityUtils_1.GravityUtils
                    .SetZnInGravityForActor(s.BaseActorComp, this.TmpVector, r)) : GravityUtils_1.GravityUtils
                .ConvertToPlanarVectorForActor(s.BaseActorComp, this.TmpVector), this.TmpVector.SizeSquared() >
                INVALID_LAST_LOCATION_THRESHOLD_SQUARED && (this.TmpVector.Reset(), Log_1.Log.CheckWarn()) &&
                Log_1.Log.Warn("Movement", 6, "LastLocation太远，很危险，无视掉", ["Actor", s.BaseActorComp?.Owner
                    ?.GetName()
                ], ["Last", s.LastLocation], ["ActorLast", s.BaseActorComp?.LastActorLocation], ["Now", s
                    .BaseActorComp?.ActorLocationProxy
                ]);
            h = s.BaseActorComp?.MoveComp;
            h ? (h.MoveCharacter(this.TmpVector, i, "TsAnimNotifyStatePositionBranchTarget"), this
                .TsLookAtTarget && (this.TargetPos.Subtraction(s.BaseActorComp.ActorLocationProxy, this
                        .TmpVector), r = h.GravityUp, MathUtils_1.MathUtils.LookRotationUpFirst(this
                        .TmpVector, r, this.TmpQuat), this.TmpQuat.Rotator(this.TmpRotator), s.BaseActorComp
                    .SetActorRotation(this.TmpRotator.ToUeRotator(),
                        "TsAnimNotifyStatePositionBranchTarget", !1))) : (this.TmpVector.AdditionEqual(s
                .BaseActorComp.ActorLocationProxy), this.TsLookAtTarget ? (i = s.BaseActorComp
                ?.VehicleMoveComp?.GravityUp ?? Vector_1.Vector.UpVectorProxy, MathUtils_1.MathUtils
                .LookRotationUpFirst(this.TmpVector, i, this.TmpQuat), this.TmpQuat.Rotator(this
                    .TmpRotator), s.BaseActorComp?.SetActorLocationAndRotation(this.TmpVector
                    .ToUeVector(), this.TmpRotator.ToUeRotator(),
                    "TsAnimNotifyStatePositionBranchTarget", !0)) : s.BaseActorComp?.SetActorLocation(
                this.TmpVector.ToUeVector(), "TsAnimNotifyStatePositionBranchTarget", !0))
        }
    }
    GetNotifyName() {
        return "位移吸附到目标位置"
    }
}
exports.default = TsAnimNotifyStatePositionBranchTarget;
//# sourceMappingURL=TsAnimNotifyStatePositionBranchTarget.js.map
