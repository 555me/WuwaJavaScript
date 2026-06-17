"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../Core/Common/Log");
Macro_1 = require("../../Core/Preprocessor/Macro");
FNameUtil_1 = require("../../Core/Utils/FNameUtil");
Quat_1 = require("../../Core/Utils/Math/Quat");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
Global_1 = require("../Global");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
UiCameraAnimationManager_1 = require("../Module/UiCameraAnimation/UiCameraAnimationManager");
GravityUtils_1 = require("../Utils/GravityUtils");
CameraUtility_1 = require("./CameraUtility");
class CameraBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary
{

    Constructor()
    {}
    static get TmpVector()
    {

        return this.TmpVectorInternal || (this.TmpVectorInternal = Vector_1.Vector.Create());
        this.TmpVectorInternal
    }
    static get TmpQuat()
    {

        return this.TmpQuatInternal || (this.TmpQuatInternal = Quat_1.Quat.Create());
        this.TmpQuatInternal
    }
    static OnPossess(r)
    {

        ControllerHolder_1.ControllerHolder.CameraController.OnPossess(r)
    }
    static GetCameraMode()
    {

        return ControllerHolder_1.ControllerHolder.CameraController.Model.CameraMode
    }
    static GetSequenceCameraActor()
    {

        return ControllerHolder_1.ControllerHolder.CameraController.Model.SequenceCamera.PlayerComponent.GetCurrentLevelSequenceActor()
    }
    static EnterCameraMode(r, e, a, t)
    {

        ControllerHolder_1.ControllerHolder.CameraController.EnterCameraMode(r, e, a, t)
    }
    static ExitCameraMode(r, e, a, t)
    {

        ControllerHolder_1.ControllerHolder.CameraController.ExitCameraMode(r, e, a, t)
    }
    static SetCameraRotation(r)
    {

        ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.SetRotation(r)
    }
    static IsTargetSocketLocationValid()
    {

        return ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.IsTargetLocationValid
    }
    static GetTargetSocketLocation()
    {

        return ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.TargetLocation.ToUeVector()
    }
    static GetFightCameraLocation()
    {

        return ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraLocation.ToUeVector()
    }
    static GetFightCameraRotation()
    {

        return ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraRotation.ToUeRotator()
    }
    static GetFightCameraForward(r)
    {

        return ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraForward.ToUeVectorOld()
    }
    static GetFightCameraActor()
    {

        return ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraActor
    }
    static SetFightCameraFollow(r)
    {

        ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.IsFollowing = r
    }
    static ApplyCameraModify(r, e, a, t, o, i, l, n, c, C, u, s, _)
    {

        CameraUtility_1.CameraUtility.CheckApplyCameraModifyCondition(ModelManager_1.ModelManager.CreatureModel.GetEntityById(u), i, s, (0, puerts_1.$unref)(_)) && ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ApplyCameraModify(r, e, a, t, i, l, o, n, c, void 0, C)
    }
    static ForceStopCameraModify(r)
    {

        ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ForceStopModify(r)
    }
    static ApplyCameraGuide(r, e, a, t, o, i, l, n, c)
    {

        CameraBlueprintFunctionLibrary.CacheLookAtVector || (CameraBlueprintFunctionLibrary.CacheLookAtVector = Vector_1.Vector.Create()), CameraBlueprintFunctionLibrary.CacheLookAtVector1 || (CameraBlueprintFunctionLibrary.CacheLookAtVector1 = Vector_1.Vector.Create()), CameraBlueprintFunctionLibrary.CacheLookAtVector.FromUeVector(r);
        let C = void 0;
        i.IsNearlyZero(MathUtils_1.MathUtils.KindaSmallNumber) || (CameraBlueprintFunctionLibrary.CacheLookAtVector1.FromUeVector(i); C = CameraBlueprintFunctionLibrary.CacheLookAtVector1), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ApplyCameraGuide(CameraBlueprintFunctionLibrary.CacheLookAtVector, e, a, t, o, C; 0 === l ? void 0 : l, n, c)
    }
    static ExitCameraGuide()
    {

        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[CameraLookAt] ExitCameraGuide"), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ExitCameraGuide()
    }
    static EnterCameraExplore(r, e, a, t, o, i, l)
    {

        e = UE.KismetMathLibrary.Conv_VectorToVectorDouble(e);
        a = UE.KismetMathLibrary.Conv_VectorToVectorDouble(a);
        ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.EnterCameraExplore(r, e, a, t, o, i, l)
    }
    static ExitCameraExplore(r)
    {

        ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ExitCameraExplore(r)
    }
    static PlayCameraSequence(r, e, a, t, o, i, l, n, c, C, u, s, _, m)
    {

        var d;
        M = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        return !!M && !!(d = M.Entity?.GetComponent(3)?.Actor) && !!CameraUtility_1.CameraUtility.CheckCameraSequenceCondition(d, r) && (M = (r = (M.Entity?.GetComponent(44))?.CurrentSkill) ? e : void 0; e = r ? r.SkillId : void 0, ControllerHolder_1.ControllerHolder.CameraController.SequenceCamera.PlayerComponent.PlayCameraSequence(a, t, o, d, FNameUtil_1.FNameUtil.GetDynamicFName(i), FNameUtil_1.FNameUtil.GetDynamicFName(l), n, c, C, u, s, _, m, void 0, void 0, M, e))
    }
    static GetWidgetCameraActor()
    {

        return ControllerHolder_1.ControllerHolder.CameraController.WidgetCamera.DisplayComponent.CineCamera
    }
    static SetWidgetCameraBlendParams(r, e, a, t, o, i, l, n, c, C, u)
    {

        l = UE.KismetMathLibrary.Conv_VectorToVectorDouble(l);
        ControllerHolder_1.ControllerHolder.CameraController.WidgetCamera.BlendComponent.SetBlendParams(r, e, a, t, o, i, l, n, c, C, u)
    }
    static PlayCameraOrbital(r, e, a, t, o)
    {

        ControllerHolder_1.ControllerHolder.CameraController.OrbitalCamera.PlayerComponent.PlayCameraOrbital(r, e, a, t, o)
    }
    static StopCameraOrbital()
    {

        ControllerHolder_1.ControllerHolder.CameraController.OrbitalCamera.PlayerComponent.StopCameraOrbital()
    }
    static ResetFightCameraPitchAndArmLength()
    {

        ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ResetArmLengthAndRotation(Rotator_1.Rotator.ZeroRotator)
    }
    static EnterSequenceDialogue(r)
    {

        ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraDialogueController.EnterSequenceDialogue(Vector_1.Vector.Create(r.D_K2_GetActorLocation()))
    }
    static ExitSequenceDialogue()
    {

        ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraDialogueController.ExitSequenceDialogue()
    }
    static ReloadCameraConfig()
    {

        ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.LoadConfig(), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraConfigController.LoadConfig()
    }
    static SetAimAssistMode(r)
    {

        ModelManager_1.ModelManager.CameraModel.SetAimAssistMode(r)
    }
    static IsRoleOnCameraRight()
    {

        var r = Global_1.Global.BaseCharacter.GetEntityNoBlueprint().GetComponent(1);
        e = ModelManager_1.ModelManager.CameraModel.FightCamera.LogicComponent;
        return e.CameraRotation.Quaternion(CameraBlueprintFunctionLibrary.TmpQuat), CameraBlueprintFunctionLibrary.TmpQuat.RotateVector(Vector_1.Vector.RightVectorProxy, CameraBlueprintFunctionLibrary.TmpVector), 0 < r.ActorLocationProxy.DotProduct(CameraBlueprintFunctionLibrary.TmpVector) - e.CameraLocation.DotProduct(CameraBlueprintFunctionLibrary.TmpVector)
    }
    static GetIsCameraTargetInScreen()
    {

        var r = ModelManager_1.ModelManager?.CameraModel?.FightCamera?.LogicComponent;
        return !!r?.IsTargetLocationValid && r.CheckPositionInScreen(r.TargetLocation, r.CameraAdjustController.CheckInScreenMinX, r.CameraAdjustController.CheckInScreenMaxX, r.CameraAdjustController.CheckInScreenMinY, r.CameraAdjustController.CheckInScreenMaxY)
    }
    static EnterSpecialGameplayCamera(r)
    {

        var e = ModelManager_1.ModelManager?.CameraModel?.FightCamera?.LogicComponent;
        if (e) return e.EnterSpecialGameplayCamera(r)
    }
    static ExitSpecialGameplayCamera()
    {

        var r = ModelManager_1.ModelManager?.CameraModel?.FightCamera?.LogicComponent;
        r && r.ExitSpecialGameplayCamera()
    }
    static ExitSpecialGameplayCamera2()
    {

        var r = ModelManager_1.ModelManager?.CameraModel?.FightCamera?.LogicComponent;
        r && r.ExitSpecialGameplayCamera()
    }
    static SetAimAssistModeByKey(r, e)
    {

        ModelManager_1.ModelManager.CameraModel?.SetAimAssistModeWithKey(r, e)
    }
    static ClearAimAssistModeByKey(r)
    {

        ModelManager_1.ModelManager.CameraModel?.ClearAimAssistModeWithKey(r)
    }
    static SetSequenceCameraCollisionState(r)
    {

        var e = ModelManager_1.ModelManager?.CameraModel?.SequenceCamera?.PlayerComponent;
        e && e.SetCameraCollisionState(r)
    }
    static SetXRayState(r)
    {

        var e = ControllerHolder_1.ControllerHolder.CameraController.FightCamera?.LogicComponent?.CameraCollision;
        e && (e.IsPlayerXRayEnable = r, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 57, "CameraBlueprintFunctionLibrary SetXRayState", ["isEnable", r])
    }
    static EnableCameraSpecificLockTarget(r, e)
    {

        var a;
        return ModelManager_1.ModelManager?.CameraModel ? (a = ModelManager_1.ModelManager.CameraModel.EnableCameraSpecificLockEntity(r, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "CameraBlueprintFunctionLibrary EnableCameraSpecificLockTarget", ["entityId", r], ["priority", e], ["id", a]), a) : -1
    }
    static EnableCameraSpecificLockLocation(r, e)
    {

        var a;
        return ModelManager_1.ModelManager?.CameraModel ? (r = Vector_1.Vector.Create(r); a = ModelManager_1.ModelManager.CameraModel.EnableCameraSpecificLockLocation(r, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 48, "CameraBlueprintFunctionLibrary EnableCameraSpecificLockLocation", ["location", r], ["priority", e], ["id", a]), a) : -1
    }
    static DisableCameraSpecificLockOnTarget(r)
    {

        ModelManager_1.ModelManager?.CameraModel && (ModelManager_1.ModelManager.CameraModel.DisableCameraSpecificLockTarget(r), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 57, "CameraBlueprintFunctionLibrary DisableCameraSpecificLockOnTarget", ["id", r])
    }
    static IsCameraSpecificLockEnable()
    {

        return !!ModelManager_1.ModelManager?.CameraModel?.GetCameraSpecificLockTarget()
    }
    static GetCameraSpecificLockEntityId()
    {

        var r = ModelManager_1.ModelManager?.CameraModel?.GetCameraSpecificLockTarget();
        return r && 0 === r.Type ? r.EntityId : -1
    }
    static SetCameraGravityMode(r, e)
    {

        var a = ModelManager_1.ModelManager?.CameraModel?.FightCamera?.LogicComponent;
        a?.Valid && (CameraBlueprintFunctionLibrary.TmpVector.DeepCopy(e ?? Vector_1.Vector.DownVectorProxy); a.SetCameraGravityMode(r, CameraBlueprintFunctionLibrary.TmpVector))
    }
    static GetCameraGravityMode()
    {

        var r = ModelManager_1.ModelManager?.CameraModel?.FightCamera?.LogicComponent;
        return r?.Valid ? r.GravityMode : 0
    }
    static GetCameraGravityDirect()
    {

        var r = ModelManager_1.ModelManager?.CameraModel?.FightCamera?.LogicComponent;
        return r?.Valid ? r.GravityDirect.ToUeVector() : Vector_1.Vector.DownVectorDouble
    }
    static GetCameraGravityUp()
    {

        var r = ModelManager_1.ModelManager?.CameraModel?.FightCamera?.LogicComponent;
        return r?.Valid ? r.GravityUp.ToUeVector() : Vector_1.Vector.UpVectorDouble
    }
    static GetCameraRotationInGravity()
    {

        var r = ModelManager_1.ModelManager?.CameraModel?.FightCamera?.LogicComponent;
        return r?.Valid ? r.CameraRotationInGravity.ToUeRotator() : Rotator_1.Rotator.ZeroRotator
    }
    static GetPlayerLocationInGravity()
    {

        var r = ModelManager_1.ModelManager?.CameraModel?.FightCamera?.LogicComponent;
        return r?.Valid ? r.PlayerLocationInGravity.ToUeVector() : Vector_1.Vector.ZeroVectorDouble
    }
    static GetPlayerRotatorInGravity()
    {

        var r = ModelManager_1.ModelManager?.CameraModel?.FightCamera?.LogicComponent;
        return r?.Valid ? r.PlayerRotatorInGravity.ToUeRotator() : Rotator_1.Rotator.ZeroRotator
    }
}
CameraBlueprintFunctionLibrary.CacheLookAtVector = void 0;
CameraBlueprintFunctionLibrary.CacheLookAtVector1 = void 0;
CameraBlueprintFunctionLibrary.TmpVectorInternal = void 0;
CameraBlueprintFunctionLibrary.TmpQuatInternal = void 0;
exports.default = CameraBlueprintFunctionLibrary;
//# sourceMappingURL=CameraBlueprintFunctionLibrary.js.map
