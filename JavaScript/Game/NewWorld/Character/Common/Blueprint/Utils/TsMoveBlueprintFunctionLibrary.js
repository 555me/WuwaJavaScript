"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../../../../Core/Define/QueryTypeDefine"),
    EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem"),
    Quat_1 = require("../../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../../Core/Utils/TraceElementCommon"),
    TsBaseCharacter_1 = require("../../../../../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    ColorUtils_1 = require("../../../../../Utils/ColorUtils"),
    GravityUtils_1 = require("../../../../../Utils/GravityUtils"),
    CharacterSwimComponent_1 = require("../../Component/CharacterSwimComponent"),
    MIN_ROTATOR_ANGLE = 10,
    MAX_SIMPLE_SWIM_DELTA = .15,
    tmpVector = Vector_1.Vector.Create(),
    tmpVector2 = Vector_1.Vector.Create(),
    tmpQuat = Quat_1.Quat.Create(),
    tmpRotator = Rotator_1.Rotator.Create();
class TsMoveBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary {
    Constructor() {}
    static SetActorRotationWithPriority(t, e, i = !1, n = "unknown") {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 3);
        return !!t && t.SetActorRotationWithPriority(e, "BlueprintAPI." + n, 0, !0, i)
    }
    static SetActorLocationWithContext(t, e, i = !1, n = "unknown") {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 1);
        return !!t && t.SetActorLocation(e, "BlueprintAPI." + n, i)
    }
    static SetActorLocationAndRotationWithContext(t, e, i, n = !1, r = "unknown") {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 1);
        t && t.SetActorLocationAndRotation(e, i, "BlueprintAPI." + r, n)
    }
    static SetActorRotationWithContext(t, e, i, n) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 1);
        return !!t && t.SetActorRotation(e, "BlueprintAPI." + n, i)
    }
    static AddActorWorldOffsetWithContext(t, e, i = !0, n = "unknown") {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 1);
        t && t.AddActorWorldOffset(e, "BlueprintAPI." + n, i)
    }
    static AddActorWorldOffsetWithContextAndReset(t, e, i = !0, n = "unknown") {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 3);
        t && t.AddActorWorldOffsetWithReset(e, "BlueprintAPI." + n, i)
    }
    static AddActorLocalOffsetWithContext(t, e, i = !0, n = "unknown") {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 1);
        t && t.AddActorLocalOffset(e, "BlueprintAPI." + n, i)
    }
    static AddActorWorldRotationWithContext(t, e, i = !1, n = "unknown") {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 1);
        t && t.AddActorWorldRotation(e, "BlueprintAPI." + n, i)
    }
    static AddActorLocalRotationWithContext(t, e, i = !1, n = "unknown") {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 1);
        t && t.AddActorLocalRotation(e, "BlueprintAPI." + n, i)
    }
    static ActorTeleportToWithContext(t, e, i, n = "unknown") {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 1);
        t && t.TeleportTo(e, i, "BlueprintAPI." + n)
    }
    static SetActorLookAtWithContext(t, e, i) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 1);
        return !!t && (tmpVector.FromUeVector(e), tmpVector.SubtractionEqual(t.ActorLocationProxy), MathUtils_1
            .MathUtils.LookRotationUpFirst(tmpVector, t.MoveComp?.GravityUp ?? Vector_1.Vector
                .UpVectorProxy, tmpQuat), tmpQuat.Rotator(tmpRotator), t.SetActorRotation(tmpRotator
                .ToUeRotator(), `BlueprintAPI.${i}.LookAt`, !1))
    }
    static ActorKuroMoveAlongFloorWithContext(t, e, i, n = "unknown") {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 3);
        t && t.KuroMoveAlongFloor(e, i, "BlueprintAPI." + n)
    }
    static GetInputDirect(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 3)
            ?.InputDirect ?? Vector_1.Vector.ZeroVectorDouble
    }
    static SetInputDirect(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 3)
            ?.SetInputDirect(e)
    }
    static GetInputRotator(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 3)
            ?.InputRotatorProxy.ToUeRotator() ?? Rotator_1.Rotator.ZeroRotator
    }
    static SetInputRotator(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 3)
            ?.SetInputRotator(e)
    }
    static SetCharacterHidden(t, e, i, n) {
        i?.IsValid() ? (i = `[蓝图:${i.GetName()}] ` + n, (n = EntitySystem_1.EntitySystem.Get(t))
            ?.Valid && ControllerHolder_1.ControllerHolder.CreatureController.SetActorVisible(n, !e, !e, !e,
                i, !0)) : Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3,
            "调用SetCharacterHidden失败，因为callObject为空")
    }
    static SetHiddenMovementMode(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.SetHiddenMovementMode(e)
    }
    static CanResponseInput(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.CanResponseInput() ?? !1
    }
    static CanJumpPress(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.CanJumpPress() ?? !1
    }
    static CanWalkPress(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.CanWalkPress() ?? !1
    }
    static GetHeightAboveGround(t, e) {
        var i = EntitySystem_1.EntitySystem.GetComponent(t, 50);
        return i ? i.GetHeightAboveGround(Math.max(500, e)) : EntitySystem_1.EntitySystem.GetComponent(t, 253)
            ?.GetHeightAboveGround(Math.max(500, e)) ?? e
    }
    static GetAcceleration(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.Acceleration.ToUeVectorOld()
    }
    static GetAimYawRate(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.AimYawRate
    }
    static GetMovementData(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.MovementData
    }
    static SmoothCharacterRotation(t, e, i, n) {
        EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.SmoothCharacterRotation(e, i, Time_1.Time.DeltaTimeSeconds, !1, n)
    }
    static HasMoveInput(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.HasMoveInput ?? !1
    }
    static HasMoveInputOrTickIntervalAndModelBuffer(t) {
        var e;
        return !!EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.HasMoveInput || !(!(e = EntitySystem_1.EntitySystem.Get(t)) || e.GetTickInterval() <= 1) && (
                EntitySystem_1.EntitySystem.GetComponent(t, 191)
                ?.HasLocationModelBuffer() ?? !1)
    }
    static HasRotatorInput(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 3);
        return GravityUtils_1.GravityUtils.GetAngleOffsetFromCurrentToInputAbs(t) > MIN_ROTATOR_ANGLE
    }
    static IsMoving(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.IsMoving ?? !1
    }
    static IsJump(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.IsJump ?? !1
    }
    static GetSpeed(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.Speed
    }
    static GetGroundedTime(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.GroundedTimeUe
    }
    static IsFallingIntoWater(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.IsFallingIntoWater ?? !1
    }
    static SetForceSpeed(t, e) {
        var i = EntitySystem_1.EntitySystem.GetComponent(t, 50);
        i ? i.SetForceSpeed(e) : EntitySystem_1.EntitySystem.GetComponent(t, 253)
            ?.SetForceSpeed(e)
    }
    static SetAddMove(t, e, i, n, r) {
        EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.SetAddMoveWithMesh(e, i, n, r)
    }
    static StopAddMove(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.StopAddMoveWithMesh(e)
    }
    static FixActorLocation(t, e, i) {
        var t = EntitySystem_1.EntitySystem.GetComponent(t, 3),
            n = new UE.HitResult;
        if (t?.Valid) {
            var r = MathUtils_1.MathUtils.CommonTempVector,
                e = (r.FromUeVector(e), t.FixActorLocation(i, !0, r,
                    "TsMoveBlueprintFunctionLibrary.FixActorLocation"));
            if (e[0]) return n.bBlockingHit = !0, n.Location = new UE.Vector(e[1].X, e[1].Y, e[1].Z), n
        }
        return n.bBlockingHit = !1, n
    }
    static StopAllAddMove(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.StopAllAddMove()
    }
    static SetAddMoveWorld(t, e, i, n, r) {
        EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.SetAddMoveWorldWithMesh(e, i, n, r)
    }
    static SetAddMoveWorldSpeed(t, e, i) {
        EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.SetAddMoveWorldSpeedWithMesh(e, i)
    }
    static SetAddMoveOffset(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.SetAddMoveOffset(e)
    }
    static SetAddMoveRotation(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.SetAddMoveRotation(e)
    }
    static SetEnterWaterState(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 84)
            ?.SetEnterWaterState(e)
    }
    static GetClimbState(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.GetClimbState()
    }
    static GetClimbRadius(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.GetClimbRadius()
    }
    static GetClimbInfo(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.GetClimbInfo()
    }
    static KickExitCheck(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.KickExitCheck()
    }
    static CanClimbPress(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.CanClimbPress() ?? !1
    }
    static OnEnterClimb(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.OnEnterClimb()
    }
    static OnExitClimb(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.OnExitClimb()
    }
    static DealClimbUpStart(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.DealClimbUpStart()
    }
    static FinishClimbDown(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.FinishClimbDown()
    }
    static DealClimbUpFinish(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.DealClimbUpFinish()
    }
    static SetClimbState(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.SetClimbState(e)
    }
    static SetEnterClimbType(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.SetEnterClimbType(e)
    }
    static SetExitClimbType(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.SetExitClimbType(e)
    }
    static GetSwimLocation(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 84)
            ?.GetSwimLocation()
    }
    static GetWaterLocation(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 84)
            ?.GetWaterLocation()
    }
    static GetWaterVolume(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 84)
            ?.GetWaterVolume() ?? !1
    }
    static GetClimbOnWallAngle(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.GetOnWallAngle()
    }
    static SetUseDebugMovementSetting(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.SetUseDebugMovementSetting(e)
    }
    static SetDebugMovementSetting(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.SetDebugMovementSetting(e)
    }
    static SetLockedRotation(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.SetLockedRotation(e)
    }
    static GetLockedRotation(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.LockedRotation ?? !1
    }
    static SetFallingHorizontalMaxSpeed(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.SetFallingHorizontalMaxSpeed(e)
    }
    static ClearFallingHorizontalMaxSpeed(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 50)
            ?.ClearFallingHorizontalMaxSpeed()
    }
    static DetectClimbWithDirect(t, e, i) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.DetectClimbWithDirect(e, i) ?? !1
    }
    static TurnToTarget(t, e, i) {
        var n, r = EntitySystem_1.EntitySystem.GetComponent(t, 3);
        r && e instanceof TsBaseCharacter_1.default && ((n = EntitySystem_1.EntitySystem.GetComponent(t,
            191)) && n.MontageManager.StopMontage({
                Method: 0,
                BlendOutTime: 0
            }), n = r.ActorLocationProxy, r = e.CharacterActorComponent.ActorLocationProxy, e = MathUtils_1
            .MathUtils.CommonTempVector, r.Subtraction(n, e), r = MathUtils_1.MathUtils.CommonTempRotator,
            n = EntitySystem_1.EntitySystem.GetComponent(t, 50), e.ToOrientationRotator(r), n
            ?.SmoothCharacterRotation(r, i, Time_1.Time.DeltaTimeSeconds, !1))
    }
    static GetMonsterMoveDirection(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 3);
        return !t || t.InputDirectProxy.IsNearlyZero() ? 4 : (t.ActorQuatProxy.Inverse(tmpQuat), tmpQuat
            .RotateVector(t.InputDirectProxy, tmpVector), Math.abs(tmpVector.X) > Math.abs(tmpVector.Y) ?
            0 < tmpVector.X ? 0 : 1 : 0 < tmpVector.Y ? 3 : 2)
    }
    static GetRoleBody(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 3);
        return t && t.CreatureData?.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Player ? t
            .CreatureData.GetRoleConfig()
            .RoleBody : ""
    }
    static GetRacingRightSpeed(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 121)
            ?.LastRightSpeed ?? 0
    }
    static SetPendulumData(t, e, i, n, r, o, a, s, m, y, c, _) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 78);
        t?.Valid && t.SetPendulumData(e, i, n, r, o, a, s, m, y, c, _)
    }
    static Reset(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 78);
        t?.Valid && t.Reset()
    }
    static SetGrabPoint(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 78);
        t?.Valid && (t.GrabPoint = e)
    }
    static GetGrabPoint(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 78);
        return t?.Valid ? t.GrabPoint : new UE.VectorDouble
    }
    static SetHooked(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 78);
        t?.Valid && (t.Hooked = e)
    }
    static GetHooked(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 78);
        return !!t?.Valid && t.Hooked
    }
    static SetSocketName(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 78);
        t?.Valid && (t.SocketName = e)
    }
    static SetRopeForce(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 78);
        t?.Valid && (t.RopeForce = e)
    }
    static GetRopeForce(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 78);
        return t?.Valid ? t.RopeForce : 0
    }
    static SetDistanceRopeToActor(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 78);
        t?.Valid && (t.DistanceRopeToActor = e)
    }
    static GetDistanceRopeToActor(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 78);
        return t?.Valid ? t.DistanceRopeToActor : 0
    }
    static SetAirControl(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 78);
        t?.Valid && (t.AirControl = e)
    }
    static GetAirControl(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 78);
        return t?.Valid ? t.AirControl : 0
    }
    static SetUpLength(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 78);
        t?.Valid && (t.UpLength = e)
    }
    static SetCanMoveFromInput(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 50);
        t?.Valid && (t.CanMoveFromInput = e)
    }
    static UpdateAnimInfoMove(t, e) {
        var i, n, r = EntitySystem_1.EntitySystem.GetComponent(t, 191);
        r?.Valid && (e = e, r = r.AnimLogicParamsSetter, (i = EntitySystem_1.EntitySystem.GetComponent(t, 3))
            ?.Valid && (n = i.InputDirectProxy, r.InputDirect.Equals(n) || (r.InputDirect.DeepCopy(n), e
                    .InputDirectRef = n.ToUeVectorOld()), n = i.InputRotatorProxy, r.InputRotator.Equals(
                n) || (r.InputRotator.DeepCopy(n), e.InputRotatorRef = n.ToUeRotator())), (i =
                EntitySystem_1.EntitySystem.GetComponent(t, 50))
            ?.Valid && (n = i.Acceleration, r.Acceleration.Equals(n) || (r.Acceleration.DeepCopy(n), e
                    .AccelerationRef = n.ToUeVectorOld()), n = i.IsMoving, r.IsMoving !== n && (r.IsMoving =
                    n, e.IsMovingRef = n), n = i.HasMoveInput, r.HasMoveInput !== n && (r.HasMoveInput = n,
                    e.HasMoveInputRef = n), n = i.Speed, r.Speed !== n && (r.Speed = n, e.SpeedRef = n), n =
                i.IsJump, r.IsJump !== n && (r.IsJump = n, e.IsJumpRef = n), n = i.GroundedTimeUe, r
                .GroundedTime !== n && (r.GroundedTime = n, e.GroundedTimeRef = n), n = i
                .IsFallingIntoWater, r.IsFallingIntoWater !== n && (r.IsFallingIntoWater = n, e
                    .IsFallingIntoWaterRef = n), n = i.JumpUpRate, r.JumpUpRate !== n) && (r.JumpUpRate = n,
                e.JumpUpRateRef = n), (i = EntitySystem_1.EntitySystem.GetComponent(t, 38))
            ?.Valid && (n = i.GetTsClimbInfo(), r.ClimbInfo.Equals(n) || (r.ClimbInfo.DeepCopy(n), e
                    .ClimbInfoRef = i.GetClimbInfo()), n = i.GetTsClimbState(), r.ClimbState.Equals(n) || (r
                    .ClimbState.DeepCopy(n), e.ClimbStateRef = i.GetClimbState()), n = i.GetClimbRadius(), r
                .ClimbRadius !== n && (r.ClimbRadius = n, e.ClimbRadiusRef = n), n = i.GetOnWallAngle(), r
                .ClimbOnWallAngle !== n) && (r.ClimbOnWallAngle = n, e.ClimbOnWallAngleRef = n), (i =
                EntitySystem_1.EntitySystem.GetComponent(t, 84))
            ?.Valid && (n = i.SprintSwimOffset, r.SprintSwimOffset !== n && (r.SprintSwimOffset = n, e
                    .SprintSwimOffsetRef = n), n = i.SprintSwimOffsetLerpSpeed, r
                .SprintSwimOffsetLerpSpeed !== n) && (r.SprintSwimOffsetLerpSpeed = n, e
                .SprintSwimOffsetLerpSpeedRef = n), (i = EntitySystem_1.EntitySystem.GetComponent(t, 39))
            ?.Valid) && (n = i.SlideForward, r.SlideForward.Equals(n) || (r.SlideForward.DeepCopy(n), e
                .SlideForwardRef = n.ToUeVectorOld()), t = i.SlideSwitchThisFrame, r
            .SlideSwitchThisFrame !== t && (r.SlideSwitchThisFrame = t, e.SlideSwitchThisFrameRef = t), n =
            i.StandMode, r.SlideStandMode !== n) && (r.SlideStandMode = n, e.SlideStandModeRef = n)
    }
    static UpdateAnimInfoMoveMonster(t, e) {
        var i, n = EntitySystem_1.EntitySystem.GetComponent(t, 191);
        n?.Valid && (e = e, n = n.AnimLogicParamsSetter, (i = EntitySystem_1.EntitySystem.GetComponent(t, 3))
            ?.Valid && (i = i.InputDirectProxy, n.InputDirect.Equals(i) || (n.InputDirect.DeepCopy(i), e
                .InputDirectRef = i.ToUeVectorOld())), (i = EntitySystem_1.EntitySystem.GetComponent(t, 50))
            ?.Valid) && (t = i.IsMoving, n.IsMoving !== t && (n.IsMoving = t, e.IsMovingRef = t), t = i
            .HasMoveInput, n.HasMoveInput !== t) && (n.HasMoveInput = t, e.HasMoveInputRef = t)
    }
    static UpdateAnimInfoMoveRoleNpc(t, e) {
        var i, n, r = EntitySystem_1.EntitySystem.GetComponent(t, 191);
        r?.Valid && (e = e, r = r.AnimLogicParamsSetter, (i = EntitySystem_1.EntitySystem.GetComponent(t, 3))
            ?.Valid && (i = i.InputDirectProxy, r.InputDirect.Equals(i) || (r.InputDirect.DeepCopy(i), e
                .InputDirectRef = i.ToUeVectorOld())), (i = EntitySystem_1.EntitySystem.GetComponent(t, 50))
            ?.Valid && (n = i.Acceleration, r.Acceleration.Equals(n) || (r.Acceleration.DeepCopy(n), e
                    .AccelerationRef = n.ToUeVectorOld()), n = i.IsMoving, r.IsMoving !== n && (r.IsMoving =
                    n, e.IsMovingRef = n), n = i.HasMoveInput, r.HasMoveInput !== n && (r.HasMoveInput = n,
                    e.HasMoveInputRef = n), n = i.Speed, r.Speed !== n && (r.Speed = n, e.SpeedRef = n), n =
                i.IsRegionMoveMode, r.IsRegionMoveMode !== n) && (r.IsRegionMoveMode = n, e
                .IsRegionMoveModeRef = n), (i = EntitySystem_1.EntitySystem.GetComponent(t, 246))
            ?.Valid) && (n = i.IsDriver, r.IsDriver !== n && (r.IsDriver = n, e.IsDriver = n), t = i
            .IsOnVehicle, r.IsOnVehicle !== t && (r.IsOnVehicle = t, e.IsOnVehicle = t), n = i
            .IsOnVehicleWithOther, r.IsOnVehicleWithOther !== n && (r.IsOnVehicleWithOther = n, e
                .IsOnVehicleWithOther = n), t = i.VehicleTypeInt, r.VehicleType !== t) && (r.VehicleType =
            t, e.VehicleType = t)
    }
    static TurnOnAutomaticFlightMode(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 69);
        t?.Valid && t.TurnOnAutomaticFlightMode(e)
    }
    static TurnOffAutomaticFlightMode(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 69);
        t?.Valid && t.TurnOffAutomaticFlightMode()
    }
    static TurnOnCameraDrivenAutoFlightMode(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 69);
        t?.Valid && t.TurnOnCameraDrivenAutoFlightMode(e)
    }
    static TurnOffCameraDrivenAutoFlightMode(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 69);
        t?.Valid && t.TurnOffCameraDrivenAutoFlightMode()
    }
    static get WaterTrace() {
        var t;
        return TsMoveBlueprintFunctionLibrary.WaterTraceInternal || ((t = UE.NewObject(UE.TraceLineElement
                    .StaticClass()))
                .bIsSingle = !0, t.bIgnoreSelf = !0, t.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery
                    .Water), TraceElementCommon_1.TraceElementCommon.SetTraceColor(t, ColorUtils_1.ColorUtils
                    .LinearGreen), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(t, ColorUtils_1
                    .ColorUtils.LinearRed), TsMoveBlueprintFunctionLibrary.WaterTraceInternal = t),
            TsMoveBlueprintFunctionLibrary.WaterTraceInternal
    }
    static get GroundTrace() {
        var t;
        return TsMoveBlueprintFunctionLibrary.GroundTraceInternal || ((t = UE.NewObject(UE.TraceLineElement
                    .StaticClass()))
                .bIsSingle = !0, t.bIgnoreSelf = !0, t.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery
                    .IkGround), TraceElementCommon_1.TraceElementCommon.SetTraceColor(t, ColorUtils_1.ColorUtils
                    .LinearGreen), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(t, ColorUtils_1
                    .ColorUtils.LinearRed), TsMoveBlueprintFunctionLibrary.GroundTraceInternal = t),
            TsMoveBlueprintFunctionLibrary.GroundTraceInternal
    }
    static SimpleSwim(t, e, i, n) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 3);
        if (!t?.Valid) return Vector_1.Vector.ZeroVectorDouble;
        var e = MathUtils_1.MathUtils.Clamp(e, 0, MAX_SIMPLE_SWIM_DELTA),
            r = TsMoveBlueprintFunctionLibrary.WaterTrace;
        r.WorldContextObject = t.Actor, t.ActorUpProxy.Multiply(i, tmpVector), tmpVector.AdditionEqual(t
                .ActorLocationProxy), TraceElementCommon_1.TraceElementCommon.SetStartLocation(r, tmpVector), t
            .ActorUpProxy.Multiply(-t.ScaledHalfHeight, tmpVector), tmpVector.AdditionEqual(t
                .ActorLocationProxy), TraceElementCommon_1.TraceElementCommon.SetEndLocation(r, tmpVector);
        let o = 0;
        if (TraceElementCommon_1.TraceElementCommon.LineTrace(r, "SimpleSwim")) {
            i = TsMoveBlueprintFunctionLibrary.GroundTrace;
            i.WorldContextObject = t.Actor, TraceElementCommon_1.TraceElementCommon.GetHitLocation(r.HitResult,
                    0, tmpVector), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, tmpVector),
                TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, t.ActorLocationProxy),
                TraceElementCommon_1.TraceElementCommon.LineTrace(i, "SimpleSwim_Ground") || (tmpVector
                    .SubtractionEqual(t.ActorLocationProxy), o = MathUtils_1.MathUtils.Clamp(tmpVector
                        .DotProduct(t.ActorUpProxy) / t.ScaledHalfHeight * .5 + .5, 0, 1))
        } else {
            r = TsMoveBlueprintFunctionLibrary.GroundTrace;
            if (r.WorldContextObject = t.Actor, t.ActorUpProxy.Multiply(-t.ScaledHalfHeight - 2, tmpVector),
                tmpVector.AdditionEqual(t.ActorLocationProxy), TraceElementCommon_1.TraceElementCommon
                .SetStartLocation(r, t.ActorLocationProxy), TraceElementCommon_1.TraceElementCommon
                .SetEndLocation(r, tmpVector), TraceElementCommon_1.TraceElementCommon.LineTrace(r,
                    "SimpleSwim_Ground")) return Vector_1.Vector.ZeroVectorDouble
        }
        i = t.Entity.GetComponent(50), tmpVector.FromUeVector(n), r = GravityUtils_1.GravityUtils
            .GetZnInGravityForActor(t, tmpVector);
        let a = r;
        i?.Valid ? a += i.CharacterMovement.GetGravityZ() * e * (1 - o * CharacterSwimComponent_1
            .SWIMMING_BUOYANCY) : a += 1960 * e * (1 - o * CharacterSwimComponent_1.SWIMMING_BUOYANCY);
        n = (r + (a *= Math.pow(CharacterSwimComponent_1.SWIMMING_DECELERATION, e))) / 2 * e, n = MathUtils_1
            .MathUtils.Clamp(n, 2 * (o - 1) * t.ScaledHalfHeight, 2 * o * t.ScaledHalfHeight);
        return tmpVector.Reset(), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, tmpVector, n), i
            ?.Valid ? i.MoveCharacter(tmpVector, e, "SimpleSwim") : t.AddActorWorldOffset(tmpVector
            .ToUeVector(), "SimpleSwim", !0), tmpVector2.Reset(), GravityUtils_1.GravityUtils
            .AddZnInGravityForActor(t, tmpVector2, a), tmpVector2.ToUeVector()
    }
    static EnterRoll(t, e, i, n, r, o, a) {
        EntitySystem_1.EntitySystem.GetComponent(t, 42)
            ?.EnterRoll(e, i, n, r, o, a)
    }
    static LeaveRoll(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 42)
            ?.LeaveRoll()
    }
    static EnterKite(t) {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 43),
            t = EntitySystem_1.EntitySystem.GetComponent(t, 110);
        return !(!e?.Valid || !t?.Valid) && e.EnterKite(t.GetCurrentTarget())
    }
    static LerpVelocityBlend(t, e, i) {
        t.Forward = MathUtils_1.MathUtils.Lerp(t.Forward, e.Forward, i), t.Backward = MathUtils_1.MathUtils
            .Lerp(t.Backward, e.Backward, i), t.Left = MathUtils_1.MathUtils.Lerp(t.Left, e.Left, i), t.Right =
            MathUtils_1.MathUtils.Lerp(t.Right, e.Right, i);
        e = 1 / (t.Forward + t.Backward + t.Left + t.Right);
        return e < 1 && (t.Forward = t.Forward * e, t.Backward = t.Backward * e, t.Left = t.Left * e, t.Right =
            t.Right * e), t
    }
    static MoveCharacterDetectFloor(t, e) {
        var i = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
        i.WorldContextObject = t.Owner, i.Radius = t.ScaledRadius;
        for (const r of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) i.ActorsToIgnore.Add(r);
        tmpVector.DeepCopy(e), tmpVector.AdditionEqual(t.ActorLocationProxy), TraceElementCommon_1
            .TraceElementCommon.SetStartLocation(i, tmpVector), GravityUtils_1.GravityUtils
            .AddZnInGravityForActor(t, tmpVector, -t.ScaledHalfHeight), TraceElementCommon_1.TraceElementCommon
            .SetEndLocation(i, tmpVector);
        var n = "MoveCharacterDetectFloor";
        TraceElementCommon_1.TraceElementCommon.ShapeTrace(t.Actor.CapsuleComponent, i, n, n) && (
            TraceElementCommon_1.TraceElementCommon.GetHitLocation(i.HitResult, 0, e), GravityUtils_1
            .GravityUtils.AddZnInGravityForActor(t, e, t.ScaledHalfHeight), e.SubtractionEqual(t
                .ActorLocationProxy))
    }
    static MoveCharacter(t, e, i, n) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 192);
        if (t?.ActorComp) {
            MathUtils_1.MathUtils.CommonTempVector.DeepCopy(e), MathUtils_1.MathUtils.CommonTempVector
                .SubtractionEqual(t.ActorComp.ActorLocationProxy);
            e = i * Time_1.Time.DeltaTimeSeconds, i = Math.max(0, MathUtils_1.MathUtils.CommonTempVector
            .Size() - n);
            if (MathUtils_1.MathUtils.CommonTempVector.Normalize(), e < i) return MathUtils_1.MathUtils
                .CommonTempVector.MultiplyEqual(e), TsMoveBlueprintFunctionLibrary.MoveCharacterDetectFloor(
                    t.ActorComp, MathUtils_1.MathUtils.CommonTempVector), t?.MoveCharacter(MathUtils_1
                    .MathUtils.CommonTempVector, Time_1.Time.DeltaTimeSeconds,
                    "TsMoveBlueprintFunctionLibrary.MoveCharacter"), !1;
            0 < i && (MathUtils_1.MathUtils.CommonTempVector.MultiplyEqual(i), TsMoveBlueprintFunctionLibrary
                .MoveCharacterDetectFloor(t.ActorComp, MathUtils_1.MathUtils.CommonTempVector), t
                ?.MoveCharacter(MathUtils_1.MathUtils.CommonTempVector, Time_1.Time.DeltaTimeSeconds,
                    "TsMoveBlueprintFunctionLibrary.MoveCharacter"))
        }
        return !0
    }
    static LeftStartSwing(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 336)
            ?.LeftStartSwing()
    }
    static LeftLoopSwing(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 336)
            ?.LeftLoopSwing()
    }
    static LeftEndSwing(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 336)
            ?.LeftEndSwing()
    }
    static ResetClimbConfig(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(t, 38)
            ?.ResetClimbObjectConfig(e)
    }
    static EnableGoThrough(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 50);
        t?.CharacterMovement && (t.CharacterMovement.GoThroughLower = !0, 0 <= e) && (t.CharacterMovement
            .GoThroughPriority = e)
    }
    static DisableGoThrough(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 50);
        t?.CharacterMovement && (t.CharacterMovement.GoThroughLower = !1, t.ResetHitPriorityAndGoThrough())
    }
}
TsMoveBlueprintFunctionLibrary.WaterTraceInternal = void 0, TsMoveBlueprintFunctionLibrary.GroundTraceInternal = void 0,
    exports.default = TsMoveBlueprintFunctionLibrary;
//# sourceMappingURL=TsMoveBlueprintFunctionLibrary.js.map
