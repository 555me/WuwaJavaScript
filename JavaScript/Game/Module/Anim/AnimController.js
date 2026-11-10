"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AnimController = void 0;
const cpp_1 = require("cpp");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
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
        this.GwC = t.GetComponent(371)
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
        for (var [e, i] of this.NwC) i.Update(t) && this.FwC.push(e);
        for (const n of this.FwC) this.NwC.delete(n)
    }
    static SetSeatMorph(t, e, i)
    {
        let n = this.NwC.get(t.Id);
        n || (n = new SeatMorphRuntimeStruct(t, e); this.NwC.set(t.Id, n)), n.TrySetTargetSeatMorph(e, i)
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
        var e, i, n;
        r = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        r?.Valid && (e = r.MainAnimInstance.LogicParams; r = r.AnimLogicParamsSetter, (i = EntitySystem_1.EntitySystem.GetComponent(t, 3))?.Valid && (n = i.InputDirectProxy, r.InputDirect.Equals(n) || (r.InputDirect.DeepCopy(n); e.InputDirectRef = n.ToUeVectorOld()); n = i.InputRotatorProxy, r.InputRotator.Equals(n) || (r.InputRotator.DeepCopy(n); e.InputRotatorRef = n.ToUeRotator(); e.bUpdateInputRotatorRef = !0)), (i = EntitySystem_1.EntitySystem.GetComponent(t, 51))?.Valid && (n = i.Acceleration, r.Acceleration.Equals(n) || (r.Acceleration.DeepCopy(n); e.AccelerationRef = n.ToUeVectorOld()); n = i.IsMoving, r.IsMoving !== n && (r.IsMoving = n; e.IsMovingRef = n); n = i.HasMoveInput, r.HasMoveInput !== n && (r.HasMoveInput = n; e.HasMoveInputRef = n); n = i.Speed, r.Speed !== n && (r.Speed = n; e.SpeedRef = n); n = i.IsJump, r.IsJump !== n && (r.IsJump = n; e.IsJumpRef = n); n = i.GroundedTimeUe, r.GroundedTime !== n && (r.GroundedTime = n; e.GroundedTimeRef = n); n = i.IsFallingIntoWater, r.IsFallingIntoWater !== n && (r.IsFallingIntoWater = n; e.IsFallingIntoWaterRef = n); n = i.JumpUpRate, r.JumpUpRate !== n && (r.JumpUpRate = n; e.JumpUpRateRef = n); n = i.ForceExitStateStop, r.ForceExitStateStop !== n) && (r.ForceExitStateStop = n; e.ForceExitStateStopRef = n), (i = EntitySystem_1.EntitySystem.GetComponent(t, 41))?.Valid && (n = i.FloatingLocalDirection, r.FloatingLocalDirection.Equals(n) || (r.FloatingLocalDirection.DeepCopy(n); e.FloatingLocalDirectionRef = n.ToUeVectorOld()); n = i.FloatingMoveMix, r.FloatingMoveMix !== n) && (r.FloatingMoveMix = n; e.FloatingMoveMixRef = n), (i = EntitySystem_1.EntitySystem.GetComponent(t, 38))?.Valid && (n = i.GetTsClimbInfo(), r.ClimbInfo.Equals(n) || (r.ClimbInfo.DeepCopy(n); e.ClimbInfoRef = i.GetClimbInfoNew()); n = i.GetTsClimbState(), r.ClimbState.Equals(n) || (r.ClimbState.DeepCopy(n); e.ClimbStateRef = i.GetClimbStateNew()); n = i.GetOnWallAngle(), r.ClimbOnWallAngle !== n) && (r.ClimbOnWallAngle = n; e.ClimbOnWallAngleRef = n), (i = EntitySystem_1.EntitySystem.GetComponent(t, 86))?.Valid && (n = i.SprintSwimOffset, r.SprintSwimOffset !== n && (r.SprintSwimOffset = n; e.SprintSwimOffsetRef = n); n = i.SprintSwimOffsetLerpSpeed, r.SprintSwimOffsetLerpSpeed !== n) && (r.SprintSwimOffsetLerpSpeed = n; e.SprintSwimOffsetLerpSpeedRef = n), (i = EntitySystem_1.EntitySystem.GetComponent(t, 39))?.Valid && (n = i.SlideForward, r.SlideForward.Equals(n) || (r.SlideForward.DeepCopy(n); e.SlideForwardRef = n.ToUeVectorOld()); n = i.SlideSwitchThisFrame, r.SlideSwitchThisFrame !== n && (r.SlideSwitchThisFrame = n; e.SlideSwitchThisFrameRef = n); n = i.StandMode, r.SlideStandMode !== n) && (r.SlideStandMode = n; e.SlideStandModeRef = n), (i = EntitySystem_1.EntitySystem.GetComponent(t, 125))?.Valid && (n = i.Active, r.IsInSplineMove !== n) && (r.IsInSplineMove = n; e.bIsInSplineMove = n), (i = EntitySystem_1.EntitySystem.GetComponent(t, 113))?.Valid && (n = i.GetCurrentTargetLocation(), r.HookTargetLocation.Equals(n) || (r.HookTargetLocation.DeepCopy(n); e.HookTargetLocation = n.ToUeVectorOld())), (i = EntitySystem_1.EntitySystem.GetComponent(t, 40))?.Valid) && (n = i.IsRailSlideState(), r.IsRailSlideMove !== n && (r.IsRailSlideMove = n; e.bIsRailSlideMove = n); t = i.IsRailSlideAirState(), r.IsAirRailSlideMove !== t && (r.IsAirRailSlideMove = t; e.bIsAirRailSlideMove = t); n = i.GetRailSlideAirType(), r.RailSlideJumpType !== n && (r.RailSlideJumpType = n; e.RailSlideJumpType = n); t = i.GetRailSlideAnimType(), r.RailSlideAnimType !== t && (r.RailSlideAnimType = t; e.RailSlideAnimType = t); n = i.IsRailSlideLandAnim(), r.UseLandAnimation !== n) && (r.UseLandAnimation = n; e.bUseLandAnimation = n)
    }
    static UpdateAnimInfoMeshAnim(t)
    {
        var e, i, n, r;
        o = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        o?.Valid && (e = o.MainAnimInstance.LogicParams; i = o.AnimLogicParamsSetter; n = o.BattleIdleEndTime, i.BattleIdleTime !== n && (i.BattleIdleTime = n; e.BattleIdleTimeRef = n); n = o.DegMovementSlope, [n, r] = (i.DegMovementSlope !== n && (i.DegMovementSlope = n; e.DegMovementSlopeRef = n); o.GetSightDirectForLogicParams()), !r && i.SightDirect.Equals(n) || (i.SightDirect.DeepCopy(n); e.SightDirectRef = n.ToUeVectorOld()); r = o.DisableBlink, i.DisableBlink !== r && (i.DisableBlink = r; e.bDisableBlink = r); n = o.IgnoreMontageBlinkCurve, i.IgnoreMontageBlinkCurve !== n && (i.IgnoreMontageBlinkCurve = n; e.bIgnoreMontageBlinkCurve = n); r = EntitySystem_1.EntitySystem.GetComponent(t, 81)) && (o = r.GetRagRollQuitState(), i.RagQuitState !== o) && (i.RagQuitState = o; e.RagQuitStateRef = o)
    }
    static UpdateAnimInfoHit(e)
    {
        var i = EntitySystem_1.EntitySystem.GetComponent(e, 196);
        if (i?.Valid)
        {
            e = EntitySystem_1.EntitySystem.GetComponent(e, 70);
            if (e)
            {
                var n = i.MainAnimInstance.LogicParams;
                i = i.AnimLogicParamsSetter;
                r = e.GetEnterFkAndReset();
                i.EnterFk !== r && (i.EnterFk = r; n.EnterFkRef = r), r && (n.HitInfo = e.GetFbHitInfo());
                let t = e.BeHitDirect;
                i.BeHitDirect.Equals(t) || (i.BeHitDirect.DeepCopy(t); n.BeHitDirectRef = t.ToUeVectorOld());
                t = e.BeHitLocation, i.BeHitLocation.Equals(t) || (i.BeHitLocation.DeepCopy(t); n.BeHitLocationRef = t.ToUeVectorOld());
                r = e.BeHitSocketName;
                i.BeHitSocketName.op_Equality(r) || (i.BeHitSocketName = r; n.BeHitSocketNameRef = r)
            }
        }
    }
    static UpdateAnimInfoUnifiedState(t)
    {
        var e, i, n;
        r = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        r?.Valid && (i = EntitySystem_1.EntitySystem.GetComponent(t, 194)) && (e = r.MainAnimInstance.LogicParams; r = r.AnimLogicParamsSetter; n = i.MoveState, r.CharMoveState !== n && (r.CharMoveState = n; e.CharMoveStateRef = n); n = i.PositionState, r.CharPositionState !== n && (r.CharPositionState = n; e.CharPositionStateRef = n); n = i.DirectionState, r.CharCameraState !== n && (r.CharCameraState = n; e.CharCameraStateRef = n), (i = EntitySystem_1.EntitySystem.GetComponent(t, 46)) && r.SkillTarget !== (i.SkillTarget?.Id ?? 0) && (r.SkillTarget = i.SkillTarget?.Id ?? 0; e.SkillTarget = i.SkillTarget?.Entity?.GetComponent(1)?.Owner); n = i.LastActivateSkillTime, r.LastActiveSkillTime !== n && (r.LastActiveSkillTime = n; e.LastActiveSkillTime = n); i = EntitySystem_1.EntitySystem.GetComponent(t, 53); n = EntitySystem_1.EntitySystem.GetComponent(t, 1); t = ModelManager_1.ModelManager.PlotModel.IsInInteraction || (i?.IsInPlot ?? !1) || (n?.IsRoleAndCtrlByMe ?? !1) && ModelManager_1.ModelManager.PlotModel.PlotConfig.DisableInput, r.IsInPerformingPlot !== t && (r.IsInPerformingPlot = t; e.bIsInPerformingPlot = t); i = (n?.GetSequenceBinding() ?? !1) && ("LevelA" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel || "LevelB" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel), r.IsInSequence !== i && (r.IsInSequence = i; e.bIsInSequence = i); t = !!ModelManager_1.ModelManager.TeleportModel?.IsTeleport || !!ModelManager_1.ModelManager.GameModeModel?.Loading; n = UiCameraAnimationManager_1.UiCameraAnimationManager.IsDisablePlayer() || t, r.IsInUiCamera !== n) && (r.IsInUiCamera = n; e.bIsInUiCamera = n)
    }
    static UpdateAnimInfoSceneInteract(t)
    {
        var e, i;
        n = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        n?.Valid && (t = EntitySystem_1.EntitySystem.GetComponent(t, 31)) && (e = n.MainAnimInstance.LogicParams; n = n.AnimLogicParamsSetter; i = t.GetSitDownState(), n.SitDown !== i && (n.SitDown = i; e.bSitDown = i); i = t.SitDownTypeIndex, n.SitDownType !== i && (n.SitDownType = i; e.SitDownType = i); i = t.EnterSitDownIndex, n.SitDownDirect !== i && (n.SitDownDirect = i; e.SitDownDirect = i); i = t.LeaveSitDownIndex, n.StandUpDirect !== i) && (n.StandUpDirect = i; e.StandUpDirect = i)
    }
    static UpdateAnimInfoVehicle(t)
    {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        if (e?.Valid)
        {
            t = EntitySystem_1.EntitySystem.GetComponent(t, 252);
            if (t)
            {
                var i = e.MainAnimInstance.LogicParams;
                e = e.AnimLogicParamsSetter;
                n = t.IsDriver;
                n = (e.IsDriver !== n && (e.IsDriver = n; i.IsDriver = n), t.IsOnVehicle);
                n = (e.IsOnVehicle !== n && (e.IsOnVehicle = n; i.IsOnVehicle = n), t.IsOnVehicleWithOther);
                n = (e.IsOnVehicleWithOther !== n && (e.IsOnVehicleWithOther = n; i.IsOnVehicleWithOther = n), t.VehicleTypeInt);
                n = (e.VehicleType !== n && (e.VehicleType = n; i.VehicleType = n), t.IsLeavingVehicle);
                e.IsLeavingVehicle !== n && (e.IsLeavingVehicle = n; i.IsLeavingVehicle = n);
                const r = t.VehicleEntity?.GetComponent(271);
                r && (e.IsVehicleImpact !== r.IsBeingImpacted && (e.IsVehicleImpact = r.IsBeingImpacted; i.IsVehicleImpact = r.IsBeingImpacted), e.VehicleCollisionAngle !== r.CollisionDirection && (e.VehicleCollisionAngle = r.CollisionDirection; i.VehicleCollisionAngle = r.CollisionDirection), e.VehicleCollisionStrength !== r.CollisionStrength) && (e.VehicleCollisionStrength = r.CollisionStrength; i.VehicleCollisionStrength = r.CollisionStrength);
                t.SeatReletiveTrans && (n = -t.SeatReletiveTrans.GetRotation().Rotator().Yaw, e.YawInPassengerCoordinate !== n) && (e.YawInPassengerCoordinate = n; i.YawInPassengerCoordinate = n);
                n = t.VehicleEntity?.GetComponent(257);
                if (n)
                {
                    const r = t.VehicleEntity?.GetComponent(256);
                    r && ((n = MathUtils_1.MathUtils.CommonTempVector).Reset(), r?.GetVehicleVelocity(n), e.VehicleVelocity.Equals(n) || (e.VehicleVelocity.DeepCopy(n); i.VehicleVelocity = n.ToUeVectorOld()))
                }
            }
        }
    }
    static UpdateAnimInfoHoldingHands(r)
    {
        var o = EntitySystem_1.EntitySystem.GetComponent(r, 196);
        if (o?.Valid)
        {
            var a = o.MainAnimInstance.LogicParams;
            o = o.AnimLogicParamsSetter;
            let t = void 0;
            e = void 0;
            i = void 0;
            n = void 0;
            var l = EntitySystem_1.EntitySystem.GetComponent(r, 252);
            l = (l && ([e, t] = l.GetHandIkTarget(), [n, i] = l.GetHandIkTargetUe()), EntitySystem_1.EntitySystem.GetComponent(r, 339));
            l && (t || (t = l.GetHandIkTarget(0); i = l.GetHandIkTargetUe(0)), e || (e = l.GetHandIkTarget(1); n = l.GetHandIkTargetUe(1))), o.LeftHandIkTarget.Equals(t) || (o.LeftHandIkTarget.DeepCopy(t), (r = i) ? a.LeftHandIKTargetCS = r : a.LeftHandIKTargetCS.Alpha = 0), o.RightHandIkTarget.Equals(e) || (o.RightHandIkTarget.DeepCopy(e), (l = n) ? a.RightHandIKTargetCS = l : a.RightHandIKTargetCS.Alpha = 0)
        }
    }
    static UpdateMonsterAnimInfoMove(t)
    {
        var e, i;
        n = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        n?.Valid && (e = n.MainAnimInstance.LogicParams; i = n.AnimLogicParamsSetter, (t = EntitySystem_1.EntitySystem.GetComponent(t, 3))?.Valid && (t = t.InputDirectProxy, i.InputDirect.Equals(t) || (i.InputDirect.DeepCopy(t); e.InputDirectRef = t.ToUeVectorOld())); t = n.GetTsSightDirect(), i.SightDirect.Equals(t) || (i.SightDirect.DeepCopy(t); e.SightDirectRef = t.ToUeVectorOld()))
    }
    static UpdateMonsterAnimInfoSkill(t)
    {
        var e;
        i = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        i?.Valid && (e = i.MainAnimInstance.LogicParams; i = i.AnimLogicParamsSetter; t = EntitySystem_1.EntitySystem.GetComponent(t, 46)) && i.SkillTarget !== (t.SkillTarget?.Id ?? 0) && (i.SkillTarget = t.SkillTarget?.Id ?? 0; e.SkillTarget = t.SkillTarget?.Entity?.GetComponent(1)?.Owner)
    }
    static UpdateMonsterAnimInfoHit(t)
    {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        if (e?.Valid)
        {
            var i = EntitySystem_1.EntitySystem.GetComponent(t, 70);
            if (i)
            {
                var n = e.MainAnimInstance.LogicParams;
                e = e.AnimLogicParamsSetter;
                r = i.GetEnterFkAndReset();
                if (e.EnterFk !== r && (e.EnterFk = r; n.EnterFkRef = r; n.HitInfo = i.GetFbHitInfo()), i?.BeHitBones && 0 < i?.BeHitBones?.length && e.BeHitBone !== i.BeHitBones[0] && (e.BeHitBone = i.BeHitBones[0]; n.BeHitBoneRef = i.BeHitBones[0]), r)
                {
                    let t = i.BeHitDirect;
                    e.BeHitDirect.Equals(t) || (e.BeHitDirect.DeepCopy(t); n.BeHitDirectRef = t.ToUeVectorOld());
                    t = i.BeHitLocation, e.BeHitLocation.Equals(t) || (e.BeHitLocation.DeepCopy(t); n.BeHitLocationRef = t.ToUeVectorOld())
                }
                r = BlackboardController_1.BlackboardController.GetEntityIdByEntity(t, "HateTarget");
                r && (i = EntitySystem_1.EntitySystem.GetComponent(r, 1), e.HateTarget !== r) && (e.HateTarget = r; n.HateTarget = i?.Owner)
            }
        }
    }
    static UpdateMonsterAnimInfoUnifiedState(t)
    {
        var e, i;
        n = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        n?.Valid && (t = EntitySystem_1.EntitySystem.GetComponent(t, 118)) && (e = n.MainAnimInstance.LogicParams; n = n.AnimLogicParamsSetter; i = t.MoveState, n.CharMoveState !== i && (n.CharMoveState = i; e.CharMoveStateRef = i); i = t.PositionState, n.CharPositionState !== i && (n.CharPositionState = i; e.CharPositionStateRef = i); i = t.DirectionState, n.CharCameraState !== i) && (n.CharCameraState = i; e.CharCameraStateRef = i)
    }
    static UpdateNpcAnimInfoMove(t)
    {
        var e;
        i = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        i?.Valid && (e = i.MainAnimInstance.LogicParams; i = i.AnimLogicParamsSetter, (t = EntitySystem_1.EntitySystem.GetComponent(t, 3))?.Valid) && (t = t.InputDirectProxy, i.InputDirect.Equals(t) || (i.InputDirect.DeepCopy(t); e.InputDirectRef = t.ToUeVectorOld()))
    }
    static UpdateNpcAnimInfoUnifiedState(t)
    {
        var e, i;
        n = EntitySystem_1.EntitySystem.GetComponent(t, 196);
        n?.Valid && (t = EntitySystem_1.EntitySystem.GetComponent(t, 118)) && (e = n.MainAnimInstance.LogicParams; n = n.AnimLogicParamsSetter; i = t.MoveState, n.CharMoveState !== i && (n.CharMoveState = i; e.CharMoveStateRef = i); i = t.PositionState, n.CharPositionState !== i && (n.CharPositionState = i; e.CharPositionStateRef = i); i = t.DirectionState, n.CharCameraState !== i) && (n.CharCameraState = i; e.CharCameraStateRef = i)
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
//# sourceMappingURL=AnimController.js.map
