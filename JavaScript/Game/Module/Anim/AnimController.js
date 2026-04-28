"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnimController = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    BlackboardController_1 = require("../../World/Controller/BlackboardController"),
    UiCameraAnimationManager_1 = require("../UiCameraAnimation/UiCameraAnimationManager");
class SeatMorphRuntimeStruct {
    constructor(t) {
        this.EntityId = 0, this.SRC = 0, this.MRC = 0, this.ERC = void 0, this.EntityId = t.Id, this.ERC = t.GetComponent(358)
    }
    SetTargetSeatMorph(t) {
        this.SRC = MathUtils_1.MathUtils.Clamp(t, 0, 1)
    }
    Update(t) {
        if (!EntitySystem_1.EntitySystem.Get(this.EntityId)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 6, "SeatMorph no Entity"), !0;
        if (!this.ERC) return this.SRC < MathUtils_1.MathUtils.KindaSmallNumber;
        if (this.SRC > this.MRC) this.MRC = this.SRC;
        else {
            if (this.MRC - this.SRC < MathUtils_1.MathUtils.KindaSmallNumber) return this.MRC < MathUtils_1.MathUtils.KindaSmallNumber;
            this.MRC = MathUtils_1.MathUtils.InterpConstantTo(this.MRC, this.SRC, t, 5e-4)
        }
        return this.ERC.SetCustomPrimitiveData("Chair", this.MRC), !1
    }
}
class AnimController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Controller", 24, "AnimController.OnInit"), cpp_1.UKuroAnimJsSubsystem.RegisterUpdateAnimInfoFunction(GlobalData_1.GlobalData.GameInstance, AnimController.UpdateAnimInfo), cpp_1.UKuroAnimJsSubsystem.RegisterUpdateMonsterInfoFunction(GlobalData_1.GlobalData.GameInstance, AnimController.UpdateMonsterAnimInfo), cpp_1.UKuroAnimJsSubsystem.RegisterUpdateNpcInfoFunction(GlobalData_1.GlobalData.GameInstance, AnimController.UpdateNpcAnimInfo), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "p.KuroHumanIK.CVarExtendClimbTraceRadius 0"), !0
    }
    static OnClear() {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Controller", 24, "AnimController.OnClear"), cpp_1.UKuroAnimJsSubsystem.UnregisterUpdateAnimInfoFunction(GlobalData_1.GlobalData.GameInstance), !0
    }
    static OnTick(t) {
        this.IRC.length = 0;
        for (var [e, n] of this.TRC) n.Update(t) && this.IRC.push(e);
        for (const i of this.IRC) this.TRC.delete(i)
    }
    static SetSeatMorph(t, e) {
        let n = this.TRC.get(t.Id);
        n || (n = new SeatMorphRuntimeStruct(t), this.TRC.set(t.Id, n)), n.SetTargetSeatMorph(e)
    }
    static RegisterUpdateAnimInfoEntity(t) {
        cpp_1.UKuroAnimJsSubsystem.RegisterEntity(GlobalData_1.GlobalData.GameInstance, t)
    }
    static UnregisterUpdateAnimInfoEntity(t) {
        cpp_1.UKuroAnimJsSubsystem.UnregisterEntity(GlobalData_1.GlobalData.GameInstance, t)
    }
    static UpdateAnimInfoMove(t) {
        var e, n, i, r = EntitySystem_1.EntitySystem.GetComponent(t, 190);
        r?.Valid && (e = r.MainAnimInstance.LogicParams, r = r.AnimLogicParamsSetter, (n = EntitySystem_1.EntitySystem.GetComponent(t, 3))?.Valid && (i = n.InputDirectProxy, r.InputDirect.Equals(i) || (r.InputDirect.DeepCopy(i), e.InputDirectRef = i.ToUeVectorOld()), i = n.InputRotatorProxy, r.InputRotator.Equals(i) || (r.InputRotator.DeepCopy(i), e.InputRotatorRef = i.ToUeRotator())), (n = EntitySystem_1.EntitySystem.GetComponent(t, 50))?.Valid && (i = n.Acceleration, r.Acceleration.Equals(i) || (r.Acceleration.DeepCopy(i), e.AccelerationRef = i.ToUeVectorOld()), i = n.IsMoving, r.IsMoving !== i && (r.IsMoving = i, e.IsMovingRef = i), i = n.HasMoveInput, r.HasMoveInput !== i && (r.HasMoveInput = i, e.HasMoveInputRef = i), i = n.Speed, r.Speed !== i && (r.Speed = i, e.SpeedRef = i), i = n.IsJump, r.IsJump !== i && (r.IsJump = i, e.IsJumpRef = i), i = n.GroundedTimeUe, r.GroundedTime !== i && (r.GroundedTime = i, e.GroundedTimeRef = i), i = n.IsFallingIntoWater, r.IsFallingIntoWater !== i && (r.IsFallingIntoWater = i, e.IsFallingIntoWaterRef = i), i = n.JumpUpRate, r.JumpUpRate !== i && (r.JumpUpRate = i, e.JumpUpRateRef = i), i = n.ForceExitStateStop, r.ForceExitStateStop !== i) && (r.ForceExitStateStop = i, e.ForceExitStateStopRef = i), (n = EntitySystem_1.EntitySystem.GetComponent(t, 41))?.Valid && (i = n.FloatingLocalDirection, r.FloatingLocalDirection.Equals(i) || (r.FloatingLocalDirection.DeepCopy(i), e.FloatingLocalDirectionRef = i.ToUeVectorOld()), i = n.FloatingMoveMix, r.FloatingMoveMix !== i) && (r.FloatingMoveMix = i, e.FloatingMoveMixRef = i), (n = EntitySystem_1.EntitySystem.GetComponent(t, 38))?.Valid && (i = n.GetTsClimbInfo(), r.ClimbInfo.Equals(i) || (r.ClimbInfo.DeepCopy(i), e.ClimbInfoRef = n.GetClimbInfoNew()), i = n.GetTsClimbState(), r.ClimbState.Equals(i) || (r.ClimbState.DeepCopy(i), e.ClimbStateRef = n.GetClimbStateNew()), i = n.GetOnWallAngle(), r.ClimbOnWallAngle !== i) && (r.ClimbOnWallAngle = i, e.ClimbOnWallAngleRef = i), (n = EntitySystem_1.EntitySystem.GetComponent(t, 84))?.Valid && (i = n.SprintSwimOffset, r.SprintSwimOffset !== i && (r.SprintSwimOffset = i, e.SprintSwimOffsetRef = i), i = n.SprintSwimOffsetLerpSpeed, r.SprintSwimOffsetLerpSpeed !== i) && (r.SprintSwimOffsetLerpSpeed = i, e.SprintSwimOffsetLerpSpeedRef = i), (n = EntitySystem_1.EntitySystem.GetComponent(t, 39))?.Valid && (i = n.SlideForward, r.SlideForward.Equals(i) || (r.SlideForward.DeepCopy(i), e.SlideForwardRef = i.ToUeVectorOld()), i = n.SlideSwitchThisFrame, r.SlideSwitchThisFrame !== i && (r.SlideSwitchThisFrame = i, e.SlideSwitchThisFrameRef = i), i = n.StandMode, r.SlideStandMode !== i) && (r.SlideStandMode = i, e.SlideStandModeRef = i), (n = EntitySystem_1.EntitySystem.GetComponent(t, 120))?.Valid) && (i = n.Active, r.IsInSplineMove !== i) && (r.IsInSplineMove = i, e.bIsInSplineMove = i)
    }
    static UpdateAnimInfoMeshAnim(t) {
        var e, n, i, r = EntitySystem_1.EntitySystem.GetComponent(t, 190);
        r?.Valid && (e = r.MainAnimInstance.LogicParams, n = r.AnimLogicParamsSetter, i = r.BattleIdleEndTime, n.BattleIdleTime !== i && (n.BattleIdleTime = i, e.BattleIdleTimeRef = i), i = r.DegMovementSlope, n.DegMovementSlope !== i && (n.DegMovementSlope = i, e.DegMovementSlopeRef = i), i = r.GetTsSightDirect(), n.SightDirect.Equals(i) || (n.SightDirect.DeepCopy(i), e.SightDirectRef = i.ToUeVectorOld()), i = r.DisableBlink, n.DisableBlink !== i && (n.DisableBlink = i, e.bDisableBlink = i), i = r.IgnoreMontageBlinkCurve, n.IgnoreMontageBlinkCurve !== i && (n.IgnoreMontageBlinkCurve = i, e.bIgnoreMontageBlinkCurve = i), r = EntitySystem_1.EntitySystem.GetComponent(t, 79)) && (i = r.GetRagRollQuitState(), n.RagQuitState !== i) && (n.RagQuitState = i, e.RagQuitStateRef = i)
    }
    static UpdateAnimInfoHit(e) {
        var n = EntitySystem_1.EntitySystem.GetComponent(e, 190);
        if (n?.Valid) {
            e = EntitySystem_1.EntitySystem.GetComponent(e, 68);
            if (e) {
                var i = n.MainAnimInstance.LogicParams,
                    n = n.AnimLogicParamsSetter,
                    r = e.GetEnterFkAndReset();
                n.EnterFk !== r && (n.EnterFk = r, i.EnterFkRef = r), r && (i.HitInfo = e.GetFbHitInfo());
                let t = e.BeHitDirect;
                n.BeHitDirect.Equals(t) || (n.BeHitDirect.DeepCopy(t), i.BeHitDirectRef = t.ToUeVectorOld()), t = e.BeHitLocation, n.BeHitLocation.Equals(t) || (n.BeHitLocation.DeepCopy(t), i.BeHitLocationRef = t.ToUeVectorOld());
                r = e.BeHitSocketName;
                n.BeHitSocketName.op_Equality(r) || (n.BeHitSocketName = r, i.BeHitSocketNameRef = r)
            }
        }
    }
    static UpdateAnimInfoUnifiedState(t) {
        var e, n, i, r = EntitySystem_1.EntitySystem.GetComponent(t, 190);
        r?.Valid && (n = EntitySystem_1.EntitySystem.GetComponent(t, 188)) && (e = r.MainAnimInstance.LogicParams, r = r.AnimLogicParamsSetter, i = n.MoveState, r.CharMoveState !== i && (r.CharMoveState = i, e.CharMoveStateRef = i), i = n.PositionState, r.CharPositionState !== i && (r.CharPositionState = i, e.CharPositionStateRef = i), i = n.DirectionState, r.CharCameraState !== i && (r.CharCameraState = i, e.CharCameraStateRef = i), (n = EntitySystem_1.EntitySystem.GetComponent(t, 45)) && r.SkillTarget !== (n.SkillTarget?.Id ?? 0) && (r.SkillTarget = n.SkillTarget?.Id ?? 0, e.SkillTarget = n.SkillTarget?.Entity?.GetComponent(1)?.Owner), i = n.LastActivateSkillTime, r.LastActiveSkillTime !== i && (r.LastActiveSkillTime = i, e.LastActiveSkillTime = i), t = ModelManager_1.ModelManager.PlotModel.IsInInteraction || ModelManager_1.ModelManager.PlotModel.IsInPlot && "LevelD" !== ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel, r.IsInPerformingPlot !== t && (r.IsInPerformingPlot = t, e.bIsInPerformingPlot = t), n = ModelManager_1.ModelManager.PlotModel.IsInPlot && ("LevelA" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel || "LevelB" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel), r.IsInSequence !== n && (r.IsInSequence = n, e.bIsInSequence = n), i = !!ModelManager_1.ModelManager.TeleportModel?.IsTeleport || !!ModelManager_1.ModelManager.GameModeModel?.Loading, t = UiCameraAnimationManager_1.UiCameraAnimationManager.IsDisablePlayer() || i, r.IsInUiCamera !== t) && (r.IsInUiCamera = t, e.bIsInUiCamera = t)
    }
    static UpdateAnimInfoSceneInteract(t) {
        var e, n, i = EntitySystem_1.EntitySystem.GetComponent(t, 190);
        i?.Valid && (t = EntitySystem_1.EntitySystem.GetComponent(t, 31)) && (e = i.MainAnimInstance.LogicParams, i = i.AnimLogicParamsSetter, n = t.GetSitDownState(), i.SitDown !== n && (i.SitDown = n, e.bSitDown = n), n = t.SitDownTypeIndex, i.SitDownType !== n && (i.SitDownType = n, e.SitDownType = n), n = t.EnterSitDownIndex, i.SitDownDirect !== n && (i.SitDownDirect = n, e.SitDownDirect = n), n = t.LeaveSitDownIndex, i.StandUpDirect !== n) && (i.StandUpDirect = n, e.StandUpDirect = n)
    }
    static UpdateAnimInfoVehicle(t) {
        var e, n, i = EntitySystem_1.EntitySystem.GetComponent(t, 190);
        i?.Valid && (t = EntitySystem_1.EntitySystem.GetComponent(t, 245)) && (e = i.MainAnimInstance.LogicParams, i = i.AnimLogicParamsSetter, n = t.IsDriver, i.IsDriver !== n && (i.IsDriver = n, e.IsDriver = n), n = t.IsOnVehicle, i.IsOnVehicle !== n && (i.IsOnVehicle = n, e.IsOnVehicle = n), n = t.IsOnVehicleWithOther, i.IsOnVehicleWithOther !== n && (i.IsOnVehicleWithOther = n, e.IsOnVehicleWithOther = n), n = t.VehicleTypeInt, i.VehicleType !== n && (i.VehicleType = n, e.VehicleType = n), n = t.IsLeavingVehicle, i.IsLeavingVehicle !== n) && (i.IsLeavingVehicle = n, e.IsLeavingVehicle = n)
    }
    static UpdateAnimInfoHoldingHands(r) {
        var o = EntitySystem_1.EntitySystem.GetComponent(r, 190);
        if (o?.Valid) {
            var a = o.MainAnimInstance.LogicParams,
                o = o.AnimLogicParamsSetter;
            let t = void 0,
                e = void 0,
                n = void 0,
                i = void 0;
            var l = EntitySystem_1.EntitySystem.GetComponent(r, 245),
                l = (l && ([e, t] = l.GetHandIkTarget(), [i, n] = l.GetHandIkTargetUe()), EntitySystem_1.EntitySystem.GetComponent(r, 329));
            l && (t || (t = l.GetHandIkTarget(0), n = l.GetHandIkTargetUe(0)), e || (e = l.GetHandIkTarget(1), i = l.GetHandIkTargetUe(1))), o.LeftHandIkTarget.Equals(t) || (o.LeftHandIkTarget.DeepCopy(t), (r = n) ? a.LeftHandIKTargetCS = r : a.LeftHandIKTargetCS.Alpha = 0), o.RightHandIkTarget.Equals(e) || (o.RightHandIkTarget.DeepCopy(e), (l = i) ? a.RightHandIKTargetCS = l : a.RightHandIKTargetCS.Alpha = 0)
        }
    }
    static UpdateMonsterAnimInfoMove(t) {
        var e, n, i = EntitySystem_1.EntitySystem.GetComponent(t, 190);
        i?.Valid && (e = i.MainAnimInstance.LogicParams, n = i.AnimLogicParamsSetter, (t = EntitySystem_1.EntitySystem.GetComponent(t, 3))?.Valid && (t = t.InputDirectProxy, n.InputDirect.Equals(t) || (n.InputDirect.DeepCopy(t), e.InputDirectRef = t.ToUeVectorOld())), t = i.GetTsSightDirect(), n.SightDirect.Equals(t) || (n.SightDirect.DeepCopy(t), e.SightDirectRef = t.ToUeVectorOld()))
    }
    static UpdateMonsterAnimInfoSkill(t) {
        var e, n = EntitySystem_1.EntitySystem.GetComponent(t, 190);
        n?.Valid && (e = n.MainAnimInstance.LogicParams, n = n.AnimLogicParamsSetter, t = EntitySystem_1.EntitySystem.GetComponent(t, 45)) && n.SkillTarget !== (t.SkillTarget?.Id ?? 0) && (n.SkillTarget = t.SkillTarget?.Id ?? 0, e.SkillTarget = t.SkillTarget?.Entity?.GetComponent(1)?.Owner)
    }
    static UpdateMonsterAnimInfoHit(t) {
        var e = EntitySystem_1.EntitySystem.GetComponent(t, 190);
        if (e?.Valid) {
            var n = EntitySystem_1.EntitySystem.GetComponent(t, 68);
            if (n) {
                var i = e.MainAnimInstance.LogicParams,
                    e = e.AnimLogicParamsSetter,
                    r = n.GetEnterFkAndReset();
                if (e.EnterFk !== r && (e.EnterFk = r, i.EnterFkRef = r, i.HitInfo = n.GetFbHitInfo()), n?.BeHitBones && 0 < n?.BeHitBones?.length && e.BeHitBone !== n.BeHitBones[0] && (e.BeHitBone = n.BeHitBones[0], i.BeHitBoneRef = n.BeHitBones[0]), r) {
                    let t = n.BeHitDirect;
                    e.BeHitDirect.Equals(t) || (e.BeHitDirect.DeepCopy(t), i.BeHitDirectRef = t.ToUeVectorOld()), t = n.BeHitLocation, e.BeHitLocation.Equals(t) || (e.BeHitLocation.DeepCopy(t), i.BeHitLocationRef = t.ToUeVectorOld())
                }
                r = BlackboardController_1.BlackboardController.GetEntityIdByEntity(t, "HateTarget");
                r && (n = EntitySystem_1.EntitySystem.GetComponent(r, 1), e.HateTarget !== r) && (e.HateTarget = r, i.HateTarget = n?.Owner)
            }
        }
    }
    static UpdateMonsterAnimInfoUnifiedState(t) {
        var e, n, i = EntitySystem_1.EntitySystem.GetComponent(t, 190);
        i?.Valid && (t = EntitySystem_1.EntitySystem.GetComponent(t, 113)) && (e = i.MainAnimInstance.LogicParams, i = i.AnimLogicParamsSetter, n = t.MoveState, i.CharMoveState !== n && (i.CharMoveState = n, e.CharMoveStateRef = n), n = t.PositionState, i.CharPositionState !== n && (i.CharPositionState = n, e.CharPositionStateRef = n), n = t.DirectionState, i.CharCameraState !== n) && (i.CharCameraState = n, e.CharCameraStateRef = n)
    }
    static UpdateNpcAnimInfoMove(t) {
        var e, n = EntitySystem_1.EntitySystem.GetComponent(t, 190);
        n?.Valid && (e = n.MainAnimInstance.LogicParams, n = n.AnimLogicParamsSetter, (t = EntitySystem_1.EntitySystem.GetComponent(t, 3))?.Valid) && (t = t.InputDirectProxy, n.InputDirect.Equals(t) || (n.InputDirect.DeepCopy(t), e.InputDirectRef = t.ToUeVectorOld()))
    }
    static UpdateNpcAnimInfoUnifiedState(t) {
        var e, n, i = EntitySystem_1.EntitySystem.GetComponent(t, 190);
        i?.Valid && (t = EntitySystem_1.EntitySystem.GetComponent(t, 113)) && (e = i.MainAnimInstance.LogicParams, i = i.AnimLogicParamsSetter, n = t.MoveState, i.CharMoveState !== n && (i.CharMoveState = n, e.CharMoveStateRef = n), n = t.PositionState, i.CharPositionState !== n && (i.CharPositionState = n, e.CharPositionStateRef = n), n = t.DirectionState, i.CharCameraState !== n) && (i.CharCameraState = n, e.CharCameraStateRef = n)
    }
}(exports.AnimController = AnimController).ForceDisableAnimOptimizationCache = new Set, AnimController.TRC = new Map, AnimController.IRC = new Array, AnimController.CacheForceDisableAnimOptimization = t => {
    AnimController.ForceDisableAnimOptimizationCache.add(t)
}, AnimController.ConsumeForceDisableAnimOptimization = t => AnimController.ForceDisableAnimOptimizationCache.delete(t), AnimController.ClearForceDisableAnimOptimizationCache = () => {
    AnimController.ForceDisableAnimOptimizationCache.clear()
}, AnimController.UpdateAnimInfo = t => {
    AnimController.UpdateAnimInfoMove(t), AnimController.UpdateAnimInfoMeshAnim(t), AnimController.UpdateAnimInfoHit(t), AnimController.UpdateAnimInfoUnifiedState(t), AnimController.UpdateAnimInfoSceneInteract(t), AnimController.UpdateAnimInfoHoldingHands(t), AnimController.UpdateAnimInfoVehicle(t)
}, AnimController.UpdateMonsterAnimInfo = t => {
    AnimController.UpdateMonsterAnimInfoHit(t), AnimController.UpdateMonsterAnimInfoMove(t), AnimController.UpdateMonsterAnimInfoSkill(t), AnimController.UpdateMonsterAnimInfoUnifiedState(t), AnimController.UpdateAnimInfoHoldingHands(t)
}, AnimController.UpdateNpcAnimInfo = t => {
    AnimController.UpdateNpcAnimInfoMove(t), AnimController.UpdateNpcAnimInfoUnifiedState(t)
};
//# sourceMappingURL=AnimController.js.map