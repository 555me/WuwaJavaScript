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
CameraController_Separate_1 = require("./CameraController_Separate");
CameraController_SeparatePreview_1 = require("./CameraController_SeparatePreview");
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
    static OnPossess(e)
    {
        ControllerHolder_1.ControllerHolder.CameraController.OnPossess(e)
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
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera?.GetLevelSequenceActor()
    }
    static EnterCameraMode(e, r, a, t)
    {
        let o = a;
        5 === o && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 106, "EnterCameraMode暂时不支持CurveAsset作为BlendFunction，已自动回退到Linear"); o = 0), ControllerHolder_1.ControllerHolder.CameraController.EnterCameraMode(e, r, o, t)
    }
    static ExitCameraMode(e, r, a, t)
    {
        let o = a;
        5 === o && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 106, "ExitCameraMode暂时不支持CurveAsset作为BlendFunction，已自动回退到Linear"); o = 0), ControllerHolder_1.ControllerHolder.CameraController.ExitCameraMode(e, r, o, t)
    }
    static SetCameraRotation(e)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.SetRotation(e)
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
    static GetFightCameraForward(e)
    {
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraForward.ToUeVectorOld()
    }
    static GetFightCameraActor()
    {
        if (ControllerHolder_1.ControllerHolder.CameraController?.MainModel) return ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraActor
    }
    static SetFightCameraFollow(e)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.IsFollowing = e
    }
    static ApplyCameraModify(e, r, a, t, o, i, n, l, C, c, u, m, _)
    {
        CameraUtility_1.CameraUtility.CheckApplyCameraModifyCondition(ModelManager_1.ModelManager.CreatureModel.GetEntityById(u), i, m, (0, puerts_1.$unref)(_)) && ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ApplyCameraModify(e, r, a, t, i, n, o, l, C, void 0, c)
    }
    static ForceStopCameraModify(e)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ForceStopModify(e)
    }
    static ApplyCameraGuide(e, r, a, t, o, i, n, l, C)
    {
        CameraBlueprintFunctionLibrary.CacheLookAtVector || (CameraBlueprintFunctionLibrary.CacheLookAtVector = Vector_1.Vector.Create()), CameraBlueprintFunctionLibrary.CacheLookAtVector1 || (CameraBlueprintFunctionLibrary.CacheLookAtVector1 = Vector_1.Vector.Create()), CameraBlueprintFunctionLibrary.CacheLookAtVector.FromUeVector(e);
        let c = void 0;
        i.IsNearlyZero(MathUtils_1.MathUtils.KindaSmallNumber) || (CameraBlueprintFunctionLibrary.CacheLookAtVector1.FromUeVector(i); c = CameraBlueprintFunctionLibrary.CacheLookAtVector1), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ApplyCameraGuide(CameraBlueprintFunctionLibrary.CacheLookAtVector, r, a, t, o, c; 0 === n ? void 0 : n, l, C)
    }
    static ExitCameraGuide()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[CameraLookAt] ExitCameraGuide"), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ExitCameraGuide()
    }
    static EnterCameraExplore(e, r, a, t, o, i, n)
    {
        r = UE.KismetMathLibrary.Conv_VectorToVectorDouble(r);
        a = UE.KismetMathLibrary.Conv_VectorToVectorDouble(a);
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.EnterCameraExplore(e, r, a, t, o, i, n)
    }
    static ExitCameraExplore(e)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ExitCameraExplore(e)
    }
    static PlayCameraSequence(e, r, a, t, o, i, n, l, C, c, u, m, _, s)
    {
        var d;
        p = ModelManager_1.ModelManager.CreatureModel.GetEntityById(r);
        return !!p && !!(d = p.Entity?.GetComponent(3)?.Actor) && !!CameraUtility_1.CameraUtility.CheckCameraSequenceCondition(d, e) && (p = (e = (p.Entity?.GetComponent(45))?.CurrentSkill) ? r : void 0; r = e ? e.SkillId : void 0, ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera.PlayerComponent.PlayCameraSequence(a, t, o, d, FNameUtil_1.FNameUtil.GetDynamicFName(i), FNameUtil_1.FNameUtil.GetDynamicFName(n), l, C, c, u, m, _, s, void 0, void 0, p, r))
    }
    static GetWidgetCameraActor()
    {
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.WidgetCamera.DisplayComponent.CineCamera
    }
    static SetWidgetCameraBlendParams(e, r, a, t, o, i, n, l, C, c, u)
    {
        n = UE.KismetMathLibrary.Conv_VectorToVectorDouble(n);
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.WidgetCamera.BlendComponent.SetBlendParams(e, r, a, t, o, i, n, l, C, c, u)
    }
    static PlayCameraOrbital(e, r, a, t, o)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.OrbitalCamera.PlayerComponent.PlayCameraOrbital(e, r, a, t, o)
    }
    static StopCameraOrbital()
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.OrbitalCamera.PlayerComponent.StopCameraOrbital()
    }
    static ResetFightCameraPitchAndArmLength()
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ResetArmLengthAndRotation(Rotator_1.Rotator.ZeroRotator)
    }
    static EnterSequenceDialogue(e)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraDialogueController.EnterSequenceDialogue(Vector_1.Vector.Create(e.D_K2_GetActorLocation()))
    }
    static ExitSequenceDialogue()
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraDialogueController.ExitSequenceDialogue()
    }
    static ReloadCameraConfig()
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.LoadConfig(), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraConfigController.LoadConfig()
    }
    static SetAimAssistMode(e)
    {
        ModelManager_1.ModelManager.CameraModel.MainModel.SetAimAssistMode(e)
    }
    static IsRoleOnCameraRight()
    {
        var e = Global_1.Global.BaseCharacter.GetEntityNoBlueprint().GetComponent(1);
        r = ModelManager_1.ModelManager.CameraModel.MainModel.FightCamera.LogicComponent;
        return r.CameraRotation.Quaternion(CameraBlueprintFunctionLibrary.TmpQuat), CameraBlueprintFunctionLibrary.TmpQuat.RotateVector(Vector_1.Vector.RightVectorProxy, CameraBlueprintFunctionLibrary.TmpVector), 0 < e.ActorLocationProxy.DotProduct(CameraBlueprintFunctionLibrary.TmpVector) - r.CameraLocation.DotProduct(CameraBlueprintFunctionLibrary.TmpVector)
    }
    static GetIsCameraTargetInScreen()
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        return !!e?.IsTargetLocationValid && e.CheckPositionInScreen(e.TargetLocation, e.CameraAdjustController.CheckInScreenMinX, e.CameraAdjustController.CheckInScreenMaxX, e.CameraAdjustController.CheckInScreenMinY, e.CameraAdjustController.CheckInScreenMaxY)
    }
    static EnterSpecialGameplayCamera(e)
    {
        var r = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        if (r) return r.EnterSpecialGameplayCamera(e)
    }
    static ExitSpecialGameplayCamera()
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        e && e.ExitSpecialGameplayCamera()
    }
    static ExitSpecialGameplayCamera2()
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        e && e.ExitSpecialGameplayCamera()
    }
    static SetAimAssistModeByKey(e, r)
    {
        ModelManager_1.ModelManager.CameraModel?.MainModel.SetAimAssistModeWithKey(e, r)
    }
    static ClearAimAssistModeByKey(e)
    {
        ModelManager_1.ModelManager.CameraModel?.MainModel.ClearAimAssistModeWithKey(e)
    }
    static SetSequenceCameraCollisionState(e)
    {
        var r = ModelManager_1.ModelManager?.CameraModel?.MainModel.SequenceCamera?.PlayerComponent;
        r && r.SetCameraCollisionState(e)
    }
    static SetXRayState(e)
    {
        var r = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.CameraCollision;
        r && (r.IsPlayerXRayEnable = e, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 58, "CameraBlueprintFunctionLibrary SetXRayState", ["isEnable", e])
    }
    static EnableCameraSpecificLockTarget(e, r)
    {
        var a;
        return ModelManager_1.ModelManager?.CameraModel ? (a = ModelManager_1.ModelManager.CameraModel.MainModel.EnableCameraSpecificLockEntity(e, r), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "CameraBlueprintFunctionLibrary EnableCameraSpecificLockTarget", ["entityId", e], ["priority", r], ["id", a]), a) : -1
    }
    static EnableCameraSpecificLockLocation(e, r)
    {
        var a;
        return ModelManager_1.ModelManager?.CameraModel ? (e = Vector_1.Vector.Create(e); a = ModelManager_1.ModelManager.CameraModel.MainModel.EnableCameraSpecificLockLocation(e, r), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 49, "CameraBlueprintFunctionLibrary EnableCameraSpecificLockLocation", ["location", e], ["priority", r], ["id", a]), a) : -1
    }
    static DisableCameraSpecificLockOnTarget(e)
    {
        ModelManager_1.ModelManager?.CameraModel && (ModelManager_1.ModelManager.CameraModel.MainModel.DisableCameraSpecificLockTarget(e), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 58, "CameraBlueprintFunctionLibrary DisableCameraSpecificLockOnTarget", ["id", e])
    }
    static IsCameraSpecificLockEnable()
    {
        return !!ModelManager_1.ModelManager?.CameraModel?.MainModel.GetCameraSpecificLockTarget()
    }
    static GetCameraSpecificLockEntityId()
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.GetCameraSpecificLockTarget();
        return e && 0 === e.Type ? e.EntityId : -1
    }
    static EnableSoftLockCamera()
    {
        var e;
        return ModelManager_1.ModelManager?.CameraModel ? (e = ModelManager_1.ModelManager.CameraModel.MainModel.EnableSoftLock("Bp EnableSoftLockCamera1"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "CameraBlueprintFunctionLibrary EnableSoftLockCamera", ["handle", e]), e) : -1
    }
    static DisableSoftLockCamera(e)
    {
        ModelManager_1.ModelManager?.CameraModel && (ModelManager_1.ModelManager.CameraModel.MainModel.DisableSoftLock(e, "Bp DisableSoftLockCamera"), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 58, "CameraBlueprintFunctionLibrary DisableSoftLockCamera", ["handle", e])
    }
    static SetCameraGravityMode(e, r)
    {
        var a = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        a?.Valid && (CameraBlueprintFunctionLibrary.TmpVector.DeepCopy(r); a.SetCameraGravityMode(e, CameraBlueprintFunctionLibrary.TmpVector))
    }
    static GetCameraGravityMode()
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        return e?.Valid ? e.GravityMode : 0
    }
    static GetCameraGravityDirect()
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        return e?.Valid ? e.GravityDirect.ToUeVector() : Vector_1.Vector.DownVectorDouble
    }
    static GetCameraGravityUp()
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        return e?.Valid ? e.GravityUp.ToUeVector() : Vector_1.Vector.UpVectorDouble
    }
    static GetCameraRotationInGravity()
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        return e?.Valid ? e.CameraRotationInGravity.ToUeRotator() : Rotator_1.Rotator.ZeroRotator
    }
    static GetPlayerLocationInGravity()
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        return e?.Valid ? e.PlayerLocationInGravity.ToUeVector() : Vector_1.Vector.ZeroVectorDouble
    }
    static GetPlayerRotatorInGravity()
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        return e?.Valid ? e.PlayerRotatorInGravity.ToUeRotator() : Rotator_1.Rotator.ZeroRotator
    }
    static InitSeparateCamera(e, r, a, t)
    {
        ModelManager_1.ModelManager?.CameraModel && ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(e) && (CameraBlueprintFunctionLibrary.TmpVector2D1.FromUeVector2D(r), CameraBlueprintFunctionLibrary.TmpVector2D2.FromUeVector2D(a), e !== CameraParams_1.MAIN_CAMERA && (r = ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(CameraParams_1.MAIN_CAMERA); CameraBlueprintFunctionLibrary.TmpVector2D1.X = MathUtils_1.MathUtils.Clamp(r.SeparateCameraLayout.CurrentViewSize.X, 0, 1); CameraBlueprintFunctionLibrary.TmpVector2D2.X = MathUtils_1.MathUtils.Clamp(1 - r.SeparateCameraLayout.CurrentViewSize.X, 0, 1)), ControllerHolder_1.ControllerHolder.CameraController.InitSeparateCamera(e, CameraBlueprintFunctionLibrary.TmpVector2D1, CameraBlueprintFunctionLibrary.TmpVector2D2, t, !1))
    }
    static CreateSequenceSeparateCamera(e, r, a, t)
    {
        return CameraController_Separate_1.SequenceSeparateCameraController.CreateSequenceSeparateCamera(e, r, a, t)
    }
    static UpdateSequenceSeparateCamera(e, r)
    {
        CameraController_Separate_1.SequenceSeparateCameraController.UpdateSequenceSeparateCamera(e, r)
    }
    static DestroySequenceSeparateCamera(e)
    {
        CameraController_Separate_1.SequenceSeparateCameraController.DestroySequenceSeparateCamera(e)
    }
    static UpdateSequenceMainCamera(e)
    {
        CameraController_Separate_1.SequenceSeparateCameraController.UpdateSequenceMainCamera(e)
    }
    static ResetSequenceMainCamera()
    {
        CameraController_Separate_1.SequenceSeparateCameraController.ResetSequenceMainCamera()
    }
    static BeginSequenceSeparateCameraEditorPreview(e)
    {
        return CameraController_SeparatePreview_1.SequenceSeparateCameraPreviewController.BeginEditorPreview(e)
    }
    static PrepareSequenceMainCameraEditorPreview(e, r)
    {
        return CameraController_SeparatePreview_1.SequenceSeparateCameraPreviewController.PrepareEditorPreviewMainCamera(e, r)
    }
    static PrepareSequenceSeparateCameraEditorPreview(e, r, a)
    {
        return CameraController_SeparatePreview_1.SequenceSeparateCameraPreviewController.PrepareEditorPreviewSeparateCamera(e, r, a)
    }
    static EndSequenceSeparateCameraEditorPreview(e; r = !1)
    {
        CameraController_SeparatePreview_1.SequenceSeparateCameraPreviewController.EndEditorPreview(e, r)
    }
    static FadeSeparateCamera(e, r, a, t, o, i)
    {
        ModelManager_1.ModelManager?.CameraModel && ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(e) && (CameraBlueprintFunctionLibrary.TmpVector2D1.FromUeVector2D(a), CameraBlueprintFunctionLibrary.TmpVector2D2.FromUeVector2D(t), ControllerHolder_1.ControllerHolder.CameraController.FadeSeparateCamera(e, r, CameraBlueprintFunctionLibrary.TmpVector2D1, CameraBlueprintFunctionLibrary.TmpVector2D2, o, i))
    }
    static SetOcclusionDitherState(e)
    {
        var r = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.CameraCollision;
        r && (r.IsActiveOcclusionDither = e, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 106, "CameraBlueprintFunctionLibrary SetOcclusionDitherState12", ["isEnable", e])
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
