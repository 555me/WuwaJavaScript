"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AnimController = void 0;
const cpp_1 = require("cpp");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
CharacterNameDefines_1 = require("../../NewWorld/Character/Common/CharacterNameDefines");
UeTickManageDefine_1 = require("../../NewWorld/Common/Component/UeTickManageDefine");
BlackboardController_1 = require("../../World/Controller/BlackboardController");
UiCameraAnimationManager_1 = require("../UiCameraAnimation/UiCameraAnimationManager");
class SeatMorphRuntimeStruct
{
    constructor(t, e)
    {
        this.SeatEntityId = 0;
        this.qwC = 0;
        this.OwC = 0;
        this.GwC = void 0;
        this.NGy = 0;
        this.SeatEntityId = t.Id;
        this.NGy = e;
        this.GwC = t.GetComponent(373)
    }
    SetTargetSeatMorph(t)
    {
        this.qwC = MathUtils_1.MathUtils.Clamp(t, 0, 1)
    }
    TrySetTargetSeatMorph(t, e)
    {
        if (this.NGy !== t)
        {
            if (0 !== this.qwC) return !1;
            this.NGy = t
        }
        return this.SetTargetSeatMorph(e), !0
    }
    Update(t)
    {
        if (!EntitySystem_1.EntitySystem.Get(this.SeatEntityId)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 6, "SeatMorph no Seat Entity"), !0;
        if (EntitySystem_1.EntitySystem.Get(this.NGy) || 0 === this.qwC || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 6, "SeatMorph no Char Entity. Target set to 0."); this.qwC = 0), !this.GwC) return this.qwC < MathUtils_1.MathUtils.KindaSmallNumber;
        if (this.qwC > this.OwC) this.OwC = this.qwC;
        else
        {
            if (this.OwC - this.qwC < MathUtils_1.MathUtils.KindaSmallNumber) return this.OwC < MathUtils_1.MathUtils.KindaSmallNumber;
            this.OwC = MathUtils_1.MathUtils.InterpConstantTo(this.OwC; this.qwC, t, 5e-4)
        }
        return this.GwC.SetCustomPrimitiveData("Chair"; this.OwC), !1
    }
}
class AnimController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Controller", 25, "AnimController.OnInit"), cpp_1.UKuroAnimJsSubsystem.RegisterUpdateAnimInfoFunction(GlobalData_1.GlobalData.GameInstance, AnimController.UpdateAnimInfo), cpp_1.UKuroAnimJsSubsystem.RegisterUpdateMonsterInfoFunction(GlobalData_1.GlobalData.GameInstance, AnimController.UpdateMonsterAnimInfo), cpp_1.UKuroAnimJsSubsystem.RegisterUpdateNpcInfoFunction(GlobalData_1.GlobalData.GameInstance, AnimController.UpdateNpcAnimInfo), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "p.KuroHumanIK.CVarExtendClimbTraceRadius 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "a.EnableSoftAnimAssetRelease 1"), !(UeTickManageDefine_1.UeTickManageDefine.MovementPredictMode = !1)
    }
    static OnClear()
    {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Controller", 25, "AnimController.OnClear"), cpp_1.UKuroAnimJsSubsystem.UnregisterUpdateAnimInfoFunction(GlobalData_1.GlobalData.GameInstance), !0
    }
    static OnTick(t)
    {
        this.FwC.length = 0;
        for (var [e, n] of this.NwC) n.Update(t) && this.FwC.push(e);
        for (const i of this.FwC) this.NwC.delete(i)
    }
    static SetSeatMorph(t, e, n)
    {
        let i = this.NwC.get(t.Id);
        i || (i = new SeatMorphRuntimeStruct(t, e); this.NwC.set(t.Id, i)), i.TrySetTargetSeatMorph(e, n)
    }
    static RegisterUpdateAnimInfoEntity(t)
    {
        cpp_1.UKuroAnimJsSubsystem.RegisterEntity(GlobalData_1.GlobalData.GameInstance, t)
    }
    static UnregisterUpdateAnimInfoEntity(t)
    {
        cpp_1.UKuroAnimJsSubsystem.UnregisterEntity(GlobalData_1.GlobalData.GameInstance, t)
    }
    static UpdateAnimInfoMove(t)
    {
        var e, n, i, r;
        a = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        a?.Valid && (e = a.MainAnimInstance.LogicParams; n = a.AnimLogicParamsSetter, (i = EntitySystem_1.EntitySystem.GetComponent(t, 3))?.Valid && (r = i.InputDirectProxy, n.InputDirect.Equals(r) || (n.InputDirect.DeepCopy(r); e.InputDirectRef = r.ToUeVectorOld()); r = i.InputRotatorProxy, n.InputRotator.Equals(r) || (n.InputRotator.DeepCopy(r); e.InputRotatorRef = r.ToUeRotator(); e.bUpdateInputRotatorRef = !0)), (i = EntitySystem_1.EntitySystem.GetComponent(t, 51))?.Valid && (r = i.Acceleration, n.Acceleration.Equals(r) || (n.Acceleration.DeepCopy(r); e.AccelerationRef = r.ToUeVectorOld()); r = i.IsMoving, n.IsMoving !== r && (n.IsMoving = r; e.IsMovingRef = r); r = i.HasMoveInput, n.HasMoveInput !== r && (n.HasMoveInput = r; e.HasMoveInputRef = r); r = i.Speed, n.Speed !== r && (n.Speed = r; e.SpeedRef = r); r = i.IsJump, n.IsJump !== r && (n.IsJump = r; e.IsJumpRef = r); r = i.GroundedTimeUe, n.GroundedTime !== r && (n.GroundedTime = r; e.GroundedTimeRef = r); r = i.IsFallingIntoWater, n.IsFallingIntoWater !== r && (n.IsFallingIntoWater = r; e.IsFallingIntoWaterRef = r); r = i.JumpUpRate, n.JumpUpRate !== r && (n.JumpUpRate = r; e.JumpUpRateRef = r); r = i.ForceExitStateStop, n.ForceExitStateStop !== r) && (n.ForceExitStateStop = r; e.ForceExitStateStopRef = r), (i = EntitySystem_1.EntitySystem.GetComponent(t, 41))?.Valid && (r = i.FloatingLocalDirection, n.FloatingLocalDirection.Equals(r) || (n.FloatingLocalDirection.DeepCopy(r); e.FloatingLocalDirectionRef = r.ToUeVectorOld()); r = i.FloatingMoveMix, n.FloatingMoveMix !== r) && (n.FloatingMoveMix = r; e.FloatingMoveMixRef = r), (i = EntitySystem_1.EntitySystem.GetComponent(t, 38))?.Valid && (r = i.GetTsClimbInfo(), n.ClimbInfo.Equals(r) || (n.ClimbInfo.DeepCopy(r); e.ClimbInfoRef = i.GetClimbInfoNew()); r = i.GetTsClimbState(), n.ClimbState.Equals(r) || (n.ClimbState.DeepCopy(r); e.ClimbStateRef = i.GetClimbStateNew()); r = i.GetOnWallAngle(), n.ClimbOnWallAngle !== r) && (n.ClimbOnWallAngle = r; e.ClimbOnWallAngleRef = r), (i = EntitySystem_1.EntitySystem.GetComponent(t, 86))?.Valid && (r = i.SprintSwimOffset, n.SprintSwimOffset !== r && (n.SprintSwimOffset = r; e.SprintSwimOffsetRef = r); r = i.SprintSwimOffsetLerpSpeed, n.SprintSwimOffsetLerpSpeed !== r) && (n.SprintSwimOffsetLerpSpeed = r; e.SprintSwimOffsetLerpSpeedRef = r), (i = EntitySystem_1.EntitySystem.GetComponent(t, 39))?.Valid && (r = i.SlideForward, n.SlideForward.Equals(r) || (n.SlideForward.DeepCopy(r); e.SlideForwardRef = r.ToUeVectorOld()); r = i.SlideSwitchThisFrame, n.SlideSwitchThisFrame !== r && (n.SlideSwitchThisFrame = r; e.SlideSwitchThisFrameRef = r); r = i.StandMode, n.SlideStandMode !== r) && (n.SlideStandMode = r; e.SlideStandModeRef = r), (i = EntitySystem_1.EntitySystem.GetComponent(t, 125))?.Valid && (r = i.Active, n.IsInSplineMove !== r) && (n.IsInSplineMove = r; e.bIsInSplineMove = r), (i = EntitySystem_1.EntitySystem.GetComponent(t, 113))?.Valid && (r = i.GetCurrentTargetLocation(), n.HookTargetLocation.Equals(r) || (n.HookTargetLocation.DeepCopy(r); e.HookTargetLocation = r.ToUeVectorOld())), (i = EntitySystem_1.EntitySystem.GetComponent(t, 40))?.Valid && (r = i.IsRailSlideState(), n.IsRailSlideMove !== r && (n.IsRailSlideMove = r; e.bIsRailSlideMove = r); t = i.IsRailSlideAirState(), n.IsAirRailSlideMove !== t && (n.IsAirRailSlideMove = t; e.bIsAirRailSlideMove = t); r = i.GetRailSlideAirType(), n.RailSlideJumpType !== r && (n.RailSlideJumpType = r; e.RailSlideJumpType = r); t = i.GetRailSlideAnimType(), n.RailSlideAnimType !== t && (n.RailSlideAnimType = t; e.RailSlideAnimType = t); r = i.IsRailSlideLandAnim(), n.UseLandAnimation !== r) && (n.UseLandAnimation = r; e.bUseLandAnimation = r), a.QuadrupedControl) && AnimController.UpdateQuadrupedAnimInfo(a)
    }
    static UpdateQuadrupedAnimInfo(e; n = !1)
    {
        var i = e.AnimLogicParamsSetter;
        if (i)
        {
            var r = e.QuadrupedControl;
            if (r || n)
            {
                var a;
                o = e.MainAnimInstance;
                let t = o?.IsValid() ? o.LogicParams : void 0;
                (t?.IsValid() || (t = void 0, n)) && (o = 0 === i.QuadrupedTurnStartAngle != (0 === (r?.TurnStartAngle ?? 0)); a = r?.FrontTurnAngle ?? 0, (n || i.QuadrupedFrontTurnAngle !== a) && (i.QuadrupedFrontTurnAngle = a, t) && (t.QuadrupedFrontTurnAngle = a); a = r?.TurnStartAngle ?? 0, (n || i.QuadrupedTurnStartAngle !== a) && (i.QuadrupedTurnStartAngle = a, t) && (t.QuadrupedTurnStartAngle = a); a = r?.LeanAlpha ?? 0, (n || i.QuadrupedLeanAlpha !== a) && (i.QuadrupedLeanAlpha = a, t) && (t.QuadrupedLeanAlpha = a); a = r?.SmoothedTurnAngle ?? 0, (n || i.QuadrupedSmoothedTurnAngle !== a) && (i.QuadrupedSmoothedTurnAngle = a, t) && (t.QuadrupedSmoothedTurnAngle = a); a = r?.RawTurnAngleNormalized ?? 0, (n || i.QuadrupedRawTurnAngleNormalized !== a) && (i.QuadrupedRawTurnAngleNormalized = a, t) && (t.QuadrupedRawTurnAngleNormalized = a), AnimController.EnableQuadrupedDebugLog) && r && t && AnimController.ymE(e.Entity.Id, e, r, t, o)
            }
        }
    }
    static UpdateAnimInfoMeshAnim(t)
    {
        var e, n, i, r;
        a = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        a?.Valid && (e = a.MainAnimInstance.LogicParams; n = a.AnimLogicParamsSetter; i = a.BattleIdleEndTime, n.BattleIdleTime !== i && (n.BattleIdleTime = i; e.BattleIdleTimeRef = i); i = a.DegMovementSlope, [i, r] = (n.DegMovementSlope !== i && (n.DegMovementSlope = i; e.DegMovementSlopeRef = i); a.GetSightDirectForLogicParams()), !r && n.SightDirect.Equals(i) || (n.SightDirect.DeepCopy(i); e.SightDirectRef = i.ToUeVectorOld()); r = a.DisableBlink, n.DisableBlink !== r && (n.DisableBlink = r; e.bDisableBlink = r); i = a.IgnoreMontageBlinkCurve, n.IgnoreMontageBlinkCurve !== i && (n.IgnoreMontageBlinkCurve = i; e.bIgnoreMontageBlinkCurve = i); r = EntitySystem_1.EntitySystem.GetComponent(t, 81)) && (a = r.GetRagRollQuitState(), n.RagQuitState !== a) && (n.RagQuitState = a; e.RagQuitStateRef = a)
    }
    static UpdateAnimInfoHit(e)
    {
        var n = EntitySystem_1.EntitySystem.GetComponent(e, 196);
        if (n?.Valid)
        {
            e = EntitySystem_1.EntitySystem.GetComponent(e, 70);
            if (e)
            {
                var i = n.MainAnimInstance.LogicParams;
                n = n.AnimLogicParamsSetter;
                r = e.GetEnterFkAndReset();
                n.EnterFk !== r && (n.EnterFk = r; i.EnterFkRef = r), r && (i.HitInfo = e.GetFbHitInfo());
                let t = e.BeHitDirect;
                n.BeHitDirect.Equals(t) || (n.BeHitDirect.DeepCopy(t); i.BeHitDirectRef = t.ToUeVectorOld());
                t = e.BeHitLocation, n.BeHitLocation.Equals(t) || (n.BeHitLocation.DeepCopy(t); i.BeHitLocationRef = t.ToUeVectorOld());
                r = e.BeHitSocketName;
                n.BeHitSocketName.op_Equality(r) || (n.BeHitSocketName = r; i.BeHitSocketNameRef = r)
            }
        }
    }
    static UpdateAnimInfoUnifiedState(t)
    {
        var e, n, i;
        r = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        r?.Valid && (n = EntitySystem_1.EntitySystem.GetComponent(t, 194)) && (e = r.MainAnimInstance.LogicParams; r = r.AnimLogicParamsSetter; i = n.MoveState, r.CharMoveState !== i && (r.CharMoveState = i; e.CharMoveStateRef = i); i = n.PositionState, r.CharPositionState !== i && (r.CharPositionState = i; e.CharPositionStateRef = i); i = n.DirectionState, r.CharCameraState !== i && (r.CharCameraState = i; e.CharCameraStateRef = i), (n = EntitySystem_1.EntitySystem.GetComponent(t, 46)) && r.SkillTarget !== (n.SkillTarget?.Id ?? 0) && (r.SkillTarget = n.SkillTarget?.Id ?? 0; e.SkillTarget = n.SkillTarget?.Entity?.GetComponent(1)?.Owner); i = n.LastActivateSkillTime, r.LastActiveSkillTime !== i && (r.LastActiveSkillTime = i; e.LastActiveSkillTime = i); n = EntitySystem_1.EntitySystem.GetComponent(t, 53); i = EntitySystem_1.EntitySystem.GetComponent(t, 1); t = ModelManager_1.ModelManager.PlotModel.IsInInteraction || (n?.IsInPlot ?? !1) || (i?.IsRoleAndCtrlByMe ?? !1) && ModelManager_1.ModelManager.PlotModel.PlotConfig.DisableInput, r.IsInPerformingPlot !== t && (r.IsInPerformingPlot = t; e.bIsInPerformingPlot = t); n = (i?.GetSequenceBinding() ?? !1) && ("LevelA" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel || "LevelB" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel), r.IsInSequence !== n && (r.IsInSequence = n; e.bIsInSequence = n); t = !!ModelManager_1.ModelManager.TeleportModel?.IsTeleport || !!ModelManager_1.ModelManager.GameModeModel?.Loading; i = UiCameraAnimationManager_1.UiCameraAnimationManager.IsDisablePlayer() || t, r.IsInUiCamera !== i) && (r.IsInUiCamera = i; e.bIsInUiCamera = i)
    }
    static UpdateAnimInfoSceneInteract(t)
    {
        var e, n;
        i = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        i?.Valid && (t = EntitySystem_1.EntitySystem.GetComponent(t, 31)) && (e = i.MainAnimInstance.LogicParams; i = i.AnimLogicParamsSetter; n = t.GetSitDownState(), i.SitDown !== n && (i.SitDown = n; e.bSitDown = n); n = t.SitDownTypeIndex, i.SitDownType !== n && (i.SitDownType = n; e.SitDownType = n); n = t.EnterSitDownIndex, i.SitDownDirect !== n && (i.SitDownDirect = n; e.SitDownDirect = n); n = t.LeaveSitDownIndex, i.StandUpDirect !== n) && (i.StandUpDirect = n; e.StandUpDirect = n)
    }
    static UpdateAnimInfoVehicle(t)
    {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        if (e?.Valid)
        {
            t = EntitySystem_1.EntitySystem.GetComponent(t, 254);
            if (t)
            {
                var n = e.MainAnimInstance.LogicParams;
                e = e.AnimLogicParamsSetter;
                i = t.IsDriver;
                i = (e.IsDriver !== i && (e.IsDriver = i; n.IsDriver = i), t.IsOnVehicle);
                i = (e.IsOnVehicle !== i && (e.IsOnVehicle = i; n.IsOnVehicle = i), t.IsOnVehicleWithOther);
                i = (e.IsOnVehicleWithOther !== i && (e.IsOnVehicleWithOther = i; n.IsOnVehicleWithOther = i), t.VehicleTypeInt);
                i = (e.VehicleType !== i && (e.VehicleType = i; n.VehicleType = i), t.IsLeavingVehicle);
                e.IsLeavingVehicle !== i && (e.IsLeavingVehicle = i; n.IsLeavingVehicle = i);
                const r = t.VehicleEntity?.GetComponent(273);
                r && (e.IsVehicleImpact !== r.IsBeingImpacted && (e.IsVehicleImpact = r.IsBeingImpacted; n.IsVehicleImpact = r.IsBeingImpacted), e.VehicleCollisionAngle !== r.CollisionDirection && (e.VehicleCollisionAngle = r.CollisionDirection; n.VehicleCollisionAngle = r.CollisionDirection), e.VehicleCollisionStrength !== r.CollisionStrength) && (e.VehicleCollisionStrength = r.CollisionStrength; n.VehicleCollisionStrength = r.CollisionStrength);
                t.SeatReletiveTrans && (i = -t.SeatReletiveTrans.GetRotation().Rotator().Yaw, e.YawInPassengerCoordinate !== i) && (e.YawInPassengerCoordinate = i; n.YawInPassengerCoordinate = i);
                i = t.VehicleEntity?.GetComponent(259);
                if (i)
                {
                    const r = t.VehicleEntity?.GetComponent(258);
                    r && ((i = MathUtils_1.MathUtils.CommonTempVector).Reset(), r?.GetVehicleVelocity(i), e.VehicleVelocity.Equals(i) || (e.VehicleVelocity.DeepCopy(i); n.VehicleVelocity = i.ToUeVectorOld()))
                }
            }
        }
    }
    static UpdateAnimInfoHoldingHands(r)
    {
        var a = EntitySystem_1.EntitySystem.GetComponent(r, 196);
        if (a?.Valid)
        {
            var o = a.MainAnimInstance.LogicParams;
            a = a.AnimLogicParamsSetter;
            let t = void 0;
            e = void 0;
            n = void 0;
            i = void 0;
            var l = EntitySystem_1.EntitySystem.GetComponent(r, 254);
            l = (l && ([e, t] = l.GetHandIkTarget(), [i, n] = l.GetHandIkTargetUe()), EntitySystem_1.EntitySystem.GetComponent(r, 341));
            l && (t || (t = l.GetHandIkTarget(0); n = l.GetHandIkTargetUe(0)), e || (e = l.GetHandIkTarget(1); i = l.GetHandIkTargetUe(1))), a.LeftHandIkTarget.Equals(t) || (a.LeftHandIkTarget.DeepCopy(t), (r = n) ? o.LeftHandIKTargetCS = r : o.LeftHandIKTargetCS.Alpha = 0), a.RightHandIkTarget.Equals(e) || (a.RightHandIkTarget.DeepCopy(e), (l = i) ? o.RightHandIKTargetCS = l : o.RightHandIKTargetCS.Alpha = 0)
        }
    }
    static UpdateMonsterAnimInfoMove(t)
    {
        var e, n, i;
        r = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        r?.Valid && (e = r.MainAnimInstance.LogicParams; n = r.AnimLogicParamsSetter; i = r.GetExtraBlendSpaceFacingRotation(), n.ExtraFaceBsRotator.Equals(i) || (n.ExtraFaceBsRotator.DeepCopy(i); e.ExtraFaceBSRotatorRef = i.ToUeRotator()), (i = EntitySystem_1.EntitySystem.GetComponent(t, 3))?.Valid && (t = i.InputDirectProxy, n.InputDirect.Equals(t) || (n.InputDirect.DeepCopy(t); e.InputDirectRef = t.ToUeVectorOld())); i = r.GetTsSightDirect(), n.SightDirect.Equals(i) || (n.SightDirect.DeepCopy(i); e.SightDirectRef = i.ToUeVectorOld()))
    }
    static UpdateMonsterAnimInfoSkill(t)
    {
        var e;
        n = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        n?.Valid && (e = n.MainAnimInstance.LogicParams; n = n.AnimLogicParamsSetter; t = EntitySystem_1.EntitySystem.GetComponent(t, 46)) && n.SkillTarget !== (t.SkillTarget?.Id ?? 0) && (n.SkillTarget = t.SkillTarget?.Id ?? 0; e.SkillTarget = t.SkillTarget?.Entity?.GetComponent(1)?.Owner)
    }
    static UpdateMonsterAnimInfoHit(t)
    {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        if (e?.Valid)
        {
            var n = EntitySystem_1.EntitySystem.GetComponent(t, 70);
            if (n)
            {
                var i = e.MainAnimInstance.LogicParams;
                e = e.AnimLogicParamsSetter;
                r = n.GetEnterFkAndReset();
                if (e.EnterFk !== r && (e.EnterFk = r; i.EnterFkRef = r; i.HitInfo = n.GetFbHitInfo()), n?.BeHitBones && 0 < n?.BeHitBones?.length && e.BeHitBone !== n.BeHitBones[0] && (e.BeHitBone = n.BeHitBones[0]; i.BeHitBoneRef = n.BeHitBones[0]), r)
                {
                    let t = n.BeHitDirect;
                    e.BeHitDirect.Equals(t) || (e.BeHitDirect.DeepCopy(t); i.BeHitDirectRef = t.ToUeVectorOld());
                    t = n.BeHitLocation, e.BeHitLocation.Equals(t) || (e.BeHitLocation.DeepCopy(t); i.BeHitLocationRef = t.ToUeVectorOld())
                }
                r = BlackboardController_1.BlackboardController.GetEntityIdByEntity(t, "HateTarget");
                r && (n = EntitySystem_1.EntitySystem.GetComponent(r, 1), e.HateTarget !== r) && (e.HateTarget = r; i.HateTarget = n?.Owner)
            }
        }
    }
    static UpdateMonsterAnimInfoUnifiedState(t)
    {
        var e, n;
        i = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        i?.Valid && (t = EntitySystem_1.EntitySystem.GetComponent(t, 118)) && (e = i.MainAnimInstance.LogicParams; i = i.AnimLogicParamsSetter; n = t.MoveState, i.CharMoveState !== n && (i.CharMoveState = n; e.CharMoveStateRef = n); n = t.PositionState, i.CharPositionState !== n && (i.CharPositionState = n; e.CharPositionStateRef = n); n = t.DirectionState, i.CharCameraState !== n) && (i.CharCameraState = n; e.CharCameraStateRef = n)
    }
    static UpdateNpcAnimInfoMove(t)
    {
        var e;
        n = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        n?.Valid && (e = n.MainAnimInstance.LogicParams; n = n.AnimLogicParamsSetter, (t = EntitySystem_1.EntitySystem.GetComponent(t, 3))?.Valid) && (t = t.InputDirectProxy, n.InputDirect.Equals(t) || (n.InputDirect.DeepCopy(t); e.InputDirectRef = t.ToUeVectorOld()))
    }
    static UpdateNpcAnimInfoUnifiedState(t)
    {
        var e, n;
        i = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        i?.Valid && (t = EntitySystem_1.EntitySystem.GetComponent(t, 118)) && (e = i.MainAnimInstance.LogicParams; i = i.AnimLogicParamsSetter; n = t.MoveState, i.CharMoveState !== n && (i.CharMoveState = n; e.CharMoveStateRef = n); n = t.PositionState, i.CharPositionState !== n && (i.CharPositionState = n; e.CharPositionStateRef = n); n = t.DirectionState, i.CharCameraState !== n) && (i.CharCameraState = n; e.CharCameraStateRef = n)
    }
    static ymE(e, t, n, i, r)
    {
        if (n && (Time_1.Time.Frame % 15 == 0 || r))
        {
            var a, o;
            r = EntitySystem_1.EntitySystem.GetComponent(e, 197);
            r = (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 43, "[CWZ][四足转身] LogicParams", ["EntityId", e], ["Frame", Time_1.Time.Frame], ["HasRootMotion", t.HasKuroRootMotion], ["RootRotatable", t.ShellAnimInstance?.GetMainAnimsCurveValueWithDelta(CharacterNameDefines_1.CharacterNameDefines.ROOT_ROTATABLE, 0)], ["CanUpdateMovingRotation", !!r?.Valid && r.CanUpdateMovingRotation()], ["QuadrupedFrontTurnAngle", i.QuadrupedFrontTurnAngle], ["QuadrupedSmoothedTurnAngle", i.QuadrupedSmoothedTurnAngle], ["QuadrupedRawTurnAngleNormalized", i.QuadrupedRawTurnAngleNormalized], ["QuadrupedTurnStartAngle", i.QuadrupedTurnStartAngle], ["QuadrupedLeanAlpha", i.QuadrupedLeanAlpha], ["ControlsInputRanges", n.ControlsInputRanges], ["HasMoveIntent", n.HasMoveIntent], ["CanTurnAround", n.CanTurnAround], ["DesiredTurnAngleDeg", n.DesiredTurnAngleDeg]), [["Shell", t.ShellAnimInstance], ["Main", t.MainAnimInstance]]);
            for ([a, o] of r)
                if (o?.IsValid())
                {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 43, `[CWZ][四足曲线][${a}]`, ["EntityId", e], ["Frame", Time_1.Time.Frame], ["Instance";
o.GetName()], ["MainCurve";
o.GetMainAnimsCurveValueWithDelta(CharacterNameDefines_1.CharacterNameDefines.ROOT_ROTATABLE, 0)], ["OutputCurve";
o.GetCurveValue(CharacterNameDefines_1.CharacterNameDefines.ROOT_ROTATABLE)]);
                    var l = o.GetMainAnimsDebugText();
                    for (let t = 0; t < Math.max(l.length, 1); t += 160) Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 43, `[CWZ][四足主动画][${a}]`, ["EntityId", e], ["Frame", Time_1.Time.Frame], ["Part", t / 160], ["Name(Weight,Time,Speed)", l.slice(t, t + 160)])
                }
        }
    }
}(exports.AnimController = AnimController).ForceDisableAnimOptimizationCache = new Set;
AnimController.NwC = new Map;
AnimController.FwC = new Array;
AnimController.CacheForceDisableAnimOptimization = t =>
{
    AnimController.ForceDisableAnimOptimizationCache.add(t)
};
AnimController.ConsumeForceDisableAnimOptimization = t => AnimController.ForceDisableAnimOptimizationCache.delete(t);
AnimController.ClearForceDisableAnimOptimizationCache = () =>
{
    AnimController.ForceDisableAnimOptimizationCache.clear()
};
AnimController.UpdateAnimInfo = t =>
{
    AnimController.UpdateAnimInfoMove(t), AnimController.UpdateAnimInfoMeshAnim(t), AnimController.UpdateAnimInfoHit(t), AnimController.UpdateAnimInfoUnifiedState(t), AnimController.UpdateAnimInfoSceneInteract(t), AnimController.UpdateAnimInfoHoldingHands(t), AnimController.UpdateAnimInfoVehicle(t)
};
AnimController.UpdateMonsterAnimInfo = t =>
{
    AnimController.UpdateMonsterAnimInfoHit(t), AnimController.UpdateMonsterAnimInfoMove(t), AnimController.UpdateMonsterAnimInfoSkill(t), AnimController.UpdateMonsterAnimInfoUnifiedState(t), AnimController.UpdateAnimInfoHoldingHands(t)
};
AnimController.UpdateNpcAnimInfo = t =>
{
    AnimController.UpdateNpcAnimInfoMove(t), AnimController.UpdateNpcAnimInfoUnifiedState(t)
};
AnimController.EnableQuadrupedDebugLog = !1;
//# sourceMappingURL=AnimController.js.map
