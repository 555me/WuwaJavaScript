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
Vector2D_1 = require("../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../Core/Utils/MathUtils");
Global_1 = require("../Global");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
UiCameraAnimationManager_1 = require("../Module/UiCameraAnimation/UiCameraAnimationManager");
GravityUtils_1 = require("../Utils/GravityUtils");
CameraParams_1 = require("./CameraParams");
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
    static get TmpVector2D1()
    {
        return this.TmpVector2D1Internal || (this.TmpVector2D1Internal = Vector2D_1.Vector2D.Create());
        this.TmpVector2D1Internal
    }
    static get TmpVector2D2()
    {
        return this.TmpVector2D2Internal || (this.TmpVector2D2Internal = Vector2D_1.Vector2D.Create());
        this.TmpVector2D2Internal
    }
    static OnPossess(r)
    {
        ControllerHolder_1.ControllerHolder.CameraController.OnPossess(r)
    }
    static GetCameraMode()
    {
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.CameraMode
    }
    static GetPhotoCameraComponent()
    {
        return ((((ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent)?.CameraSpecialGameplayController)?.GetCurrentGameplay())?.CameraActor)?.CameraComponent ?? void 0
    }
    static GetSequenceCameraActor()
    {
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera.PlayerComponent.GetCurrentLevelSequenceActor()
    }
    static EnterCameraMode(r, e, a, t)
    {
        let o = a;
        5 === o && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 106, "EnterCameraMode暂时不支持CurveAsset作为BlendFunction，已自动回退到Linear"); o = 0), ControllerHolder_1.ControllerHolder.CameraController.EnterCameraMode(r, e, o, t)
    }
    static ExitCameraMode(r, e, a, t)
    {
        let o = a;
        5 === o && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 106, "ExitCameraMode暂时不支持CurveAsset作为BlendFunction，已自动回退到Linear"); o = 0), ControllerHolder_1.ControllerHolder.CameraController.ExitCameraMode(r, e, o, t)
    }
    static SetCameraRotation(r)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.SetRotation(r)
    }
    static IsTargetSocketLocationValid()
    {
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.IsTargetLocationValid
    }
    static GetTargetSocketLocation()
    {
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.TargetLocation.ToUeVector()
    }
    static GetFightCameraLocation()
    {
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraLocation.ToUeVector()
    }
    static GetFightCameraRotation()
    {
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraRotation.ToUeRotator()
    }
    static GetFightCameraForward(r)
    {
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraForward.ToUeVectorOld()
    }
    static GetFightCameraActor()
    {
        if (ControllerHolder_1.ControllerHolder.CameraController?.MainModel) return ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraActor
    }
    static SetFightCameraFollow(r)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.IsFollowing = r
    }
    static ApplyCameraModify(r, e, a, t, o, i, n, l, c, C, u, m, s)
    {
        CameraUtility_1.CameraUtility.CheckApplyCameraModifyCondition(ModelManager_1.ModelManager.CreatureModel.GetEntityById(u), i, m, (0, puerts_1.$unref)(s)) && ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ApplyCameraModify(r, e, a, t, i, n, o, l, c, void 0, C)
    }
    static ForceStopCameraModify(r)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ForceStopModify(r)
    }
    static ApplyCameraGuide(r, e, a, t, o, i, n, l, c)
    {
        CameraBlueprintFunctionLibrary.CacheLookAtVector || (CameraBlueprintFunctionLibrary.CacheLookAtVector = Vector_1.Vector.Create()), CameraBlueprintFunctionLibrary.CacheLookAtVector1 || (CameraBlueprintFunctionLibrary.CacheLookAtVector1 = Vector_1.Vector.Create()), CameraBlueprintFunctionLibrary.CacheLookAtVector.FromUeVector(r);
        let C = void 0;
        i.IsNearlyZero(MathUtils_1.MathUtils.KindaSmallNumber) || (CameraBlueprintFunctionLibrary.CacheLookAtVector1.FromUeVector(i); C = CameraBlueprintFunctionLibrary.CacheLookAtVector1), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ApplyCameraGuide(CameraBlueprintFunctionLibrary.CacheLookAtVector, e, a, t, o, C; 0 === n ? void 0 : n, l, c)
    }
    static ExitCameraGuide()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[CameraLookAt] ExitCameraGuide"), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ExitCameraGuide()
    }
    static EnterCameraExplore(r, e, a, t, o, i, n)
    {
        e = UE.KismetMathLibrary.Conv_VectorToVectorDouble(e);
        a = UE.KismetMathLibrary.Conv_VectorToVectorDouble(a);
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.EnterCameraExplore(r, e, a, t, o, i, n)
    }
    static ExitCameraExplore(r)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ExitCameraExplore(r)
    }
    static PlayCameraSequence(r, e, a, t, o, i, n, l, c, C, u, m, s, _)
    {
        var d;
        M = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        return !!M && !!(d = M.Entity?.GetComponent(3)?.Actor) && !!CameraUtility_1.CameraUtility.CheckCameraSequenceCondition(d, r) && (M = (r = (M.Entity?.GetComponent(44))?.CurrentSkill) ? e : void 0; e = r ? r.SkillId : void 0, ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera.PlayerComponent.PlayCameraSequence(a, t, o, d, FNameUtil_1.FNameUtil.GetDynamicFName(i), FNameUtil_1.FNameUtil.GetDynamicFName(n), l, c, C, u, m, s, _, void 0, void 0, M, e))
    }
    static GetWidgetCameraActor()
    {
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.WidgetCamera.DisplayComponent.CineCamera
    }
    static SetWidgetCameraBlendParams(r, e, a, t, o, i, n, l, c, C, u)
    {
        n = UE.KismetMathLibrary.Conv_VectorToVectorDouble(n);
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.WidgetCamera.BlendComponent.SetBlendParams(r, e, a, t, o, i, n, l, c, C, u)
    }
    static PlayCameraOrbital(r, e, a, t, o)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.OrbitalCamera.PlayerComponent.PlayCameraOrbital(r, e, a, t, o)
    }
    static StopCameraOrbital()
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.OrbitalCamera.PlayerComponent.StopCameraOrbital()
    }
    static ResetFightCameraPitchAndArmLength()
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ResetArmLengthAndRotation(Rotator_1.Rotator.ZeroRotator)
    }
    static EnterSequenceDialogue(r)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraDialogueController.EnterSequenceDialogue(Vector_1.Vector.Create(r.D_K2_GetActorLocation()))
    }
    static ExitSequenceDialogue()
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraDialogueController.ExitSequenceDialogue()
    }
    static ReloadCameraConfig()
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.LoadConfig(), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraConfigController.LoadConfig()
    }
    static SetAimAssistMode(r)
    {
        ModelManager_1.ModelManager.CameraModel.MainModel.SetAimAssistMode(r)
    }
    static IsRoleOnCameraRight()
    {
        var r = Global_1.Global.BaseCharacter.GetEntityNoBlueprint().GetComponent(1);
        e = ModelManager_1.ModelManager.CameraModel.MainModel.FightCamera.LogicComponent;
        return e.CameraRotation.Quaternion(CameraBlueprintFunctionLibrary.TmpQuat), CameraBlueprintFunctionLibrary.TmpQuat.RotateVector(Vector_1.Vector.RightVectorProxy, CameraBlueprintFunctionLibrary.TmpVector), 0 < r.ActorLocationProxy.DotProduct(CameraBlueprintFunctionLibrary.TmpVector) - e.CameraLocation.DotProduct(CameraBlueprintFunctionLibrary.TmpVector)
    }
    static GetIsCameraTargetInScreen()
    {
        var r = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        return !!r?.IsTargetLocationValid && r.CheckPositionInScreen(r.TargetLocation, r.CameraAdjustController.CheckInScreenMinX, r.CameraAdjustController.CheckInScreenMaxX, r.CameraAdjustController.CheckInScreenMinY, r.CameraAdjustController.CheckInScreenMaxY)
    }
    static EnterSpecialGameplayCamera(r)
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        if (e) return e.EnterSpecialGameplayCamera(r)
    }
    static ExitSpecialGameplayCamera()
    {
        var r = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        r && r.ExitSpecialGameplayCamera()
    }
    static ExitSpecialGameplayCamera2()
    {
        var r = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        r && r.ExitSpecialGameplayCamera()
    }
    static SetAimAssistModeByKey(r, e)
    {
        ModelManager_1.ModelManager.CameraModel?.MainModel.SetAimAssistModeWithKey(r, e)
    }
    static ClearAimAssistModeByKey(r)
    {
        ModelManager_1.ModelManager.CameraModel?.MainModel.ClearAimAssistModeWithKey(r)
    }
    static SetSequenceCameraCollisionState(r)
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.SequenceCamera?.PlayerComponent;
        e && e.SetCameraCollisionState(r)
    }
    static SetXRayState(r)
    {
        var e = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.CameraCollision;
        e && (e.IsPlayerXRayEnable = r, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 58, "CameraBlueprintFunctionLibrary SetXRayState", ["isEnable", r])
    }
    static EnableCameraSpecificLockTarget(r, e)
    {
        var a;
        return ModelManager_1.ModelManager?.CameraModel ? (a = ModelManager_1.ModelManager.CameraModel.MainModel.EnableCameraSpecificLockEntity(r, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "CameraBlueprintFunctionLibrary EnableCameraSpecificLockTarget", ["entityId", r], ["priority", e], ["id", a]), a) : -1
    }
    static EnableCameraSpecificLockLocation(r, e)
    {
        var a;
        return ModelManager_1.ModelManager?.CameraModel ? (r = Vector_1.Vector.Create(r); a = ModelManager_1.ModelManager.CameraModel.MainModel.EnableCameraSpecificLockLocation(r, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 49, "CameraBlueprintFunctionLibrary EnableCameraSpecificLockLocation", ["location", r], ["priority", e], ["id", a]), a) : -1
    }
    static DisableCameraSpecificLockOnTarget(r)
    {
        ModelManager_1.ModelManager?.CameraModel && (ModelManager_1.ModelManager.CameraModel.MainModel.DisableCameraSpecificLockTarget(r), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 58, "CameraBlueprintFunctionLibrary DisableCameraSpecificLockOnTarget", ["id", r])
    }
    static IsCameraSpecificLockEnable()
    {
        return !!ModelManager_1.ModelManager?.CameraModel?.MainModel.GetCameraSpecificLockTarget()
    }
    static GetCameraSpecificLockEntityId()
    {
        var r = ModelManager_1.ModelManager?.CameraModel?.MainModel.GetCameraSpecificLockTarget();
        return r && 0 === r.Type ? r.EntityId : -1
    }
    static EnableSoftLockCamera()
    {
        var r;
        return ModelManager_1.ModelManager?.CameraModel ? (r = ModelManager_1.ModelManager.CameraModel.MainModel.EnableSoftLock("Bp EnableSoftLockCamera1"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "CameraBlueprintFunctionLibrary EnableSoftLockCamera", ["handle", r]), r) : -1
    }
    static DisableSoftLockCamera(r)
    {
        ModelManager_1.ModelManager?.CameraModel && (ModelManager_1.ModelManager.CameraModel.MainModel.DisableSoftLock(r, "Bp DisableSoftLockCamera"), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 58, "CameraBlueprintFunctionLibrary DisableSoftLockCamera", ["handle", r])
    }
    static SetCameraGravityMode(r, e)
    {
        var a = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        a?.Valid && (CameraBlueprintFunctionLibrary.TmpVector.DeepCopy(e ?? Vector_1.Vector.DownVectorProxy); a.SetCameraGravityMode(r, CameraBlueprintFunctionLibrary.TmpVector))
    }
    static GetCameraGravityMode()
    {
        var r = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        return r?.Valid ? r.GravityMode : 0
    }
    static GetCameraGravityDirect()
    {
        var r = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        return r?.Valid ? r.GravityDirect.ToUeVector() : Vector_1.Vector.DownVectorDouble
    }
    static GetCameraGravityUp()
    {
        var r = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        return r?.Valid ? r.GravityUp.ToUeVector() : Vector_1.Vector.UpVectorDouble
    }
    static GetCameraRotationInGravity()
    {
        var r = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        return r?.Valid ? r.CameraRotationInGravity.ToUeRotator() : Rotator_1.Rotator.ZeroRotator
    }
    static GetPlayerLocationInGravity()
    {
        var r = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        return r?.Valid ? r.PlayerLocationInGravity.ToUeVector() : Vector_1.Vector.ZeroVectorDouble
    }
    static GetPlayerRotatorInGravity()
    {
        var r = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        return r?.Valid ? r.PlayerRotatorInGravity.ToUeRotator() : Rotator_1.Rotator.ZeroRotator
    }
    static InitSeparateCamera(r, e, a, t)
    {
        ModelManager_1.ModelManager?.CameraModel && ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(r) && (CameraBlueprintFunctionLibrary.TmpVector2D1.FromUeVector2D(e), CameraBlueprintFunctionLibrary.TmpVector2D2.FromUeVector2D(a), r !== CameraParams_1.MAIN_CAMERA && (e = ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(CameraParams_1.MAIN_CAMERA); CameraBlueprintFunctionLibrary.TmpVector2D1.X = MathUtils_1.MathUtils.Clamp(e.SeparateCameraLayout.CurrentViewSize.X, 0, 1); CameraBlueprintFunctionLibrary.TmpVector2D2.X = MathUtils_1.MathUtils.Clamp(1 - e.SeparateCameraLayout.CurrentViewSize.X, 0, 1)), ControllerHolder_1.ControllerHolder.CameraController.InitSeparateCamera(r, CameraBlueprintFunctionLibrary.TmpVector2D1, CameraBlueprintFunctionLibrary.TmpVector2D2, t, !1))
    }
    static FadeSeparateCamera(r, e, a, t, o, i)
    {
        ModelManager_1.ModelManager?.CameraModel && ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(r) && (CameraBlueprintFunctionLibrary.TmpVector2D1.FromUeVector2D(a), CameraBlueprintFunctionLibrary.TmpVector2D2.FromUeVector2D(t), ControllerHolder_1.ControllerHolder.CameraController.FadeSeparateCamera(r, e, CameraBlueprintFunctionLibrary.TmpVector2D1, CameraBlueprintFunctionLibrary.TmpVector2D2, o, i))
    }
    static SetOcclusionDitherState(r)
    {
        var e = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.CameraCollision;
        e && (e.IsActiveOcclusionDither = r, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 106, "CameraBlueprintFunctionLibrary SetOcclusionDitherState12", ["isEnable", r])
    }
}
CameraBlueprintFunctionLibrary.CacheLookAtVector = void 0;
CameraBlueprintFunctionLibrary.CacheLookAtVector1 = void 0;
CameraBlueprintFunctionLibrary.TmpVectorInternal = void 0;
CameraBlueprintFunctionLibrary.TmpQuatInternal = void 0;
CameraBlueprintFunctionLibrary.TmpVector2D1Internal = void 0;
CameraBlueprintFunctionLibrary.TmpVector2D2Internal = void 0;
exports.default = CameraBlueprintFunctionLibrary;
//# sourceMappingURL=CameraBlueprintFunctionLibrary.js.map
