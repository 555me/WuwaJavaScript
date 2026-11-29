"use strict";
var __decorate = this && this.__decorate || function (e, a, r, t)
{
    var o;
    i = arguments.length;
    n = i < 3 ? a : null === t ? t = Object.getOwnPropertyDescriptor(a, r) : t;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, a, r, t);
    else
        for (var l = e.length - 1; 0 <= l; l--)(o = e[l]) && (n = (i < 3 ? o(n) : 3 < i ? o(a, r, n) : o(a, r)) || n);
    return 3 < i && n && Object.defineProperty(a, r, n), n
};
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
    static EnterCameraMode(e, a, r, t)
    {
        let o = r;
        5 === o && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 106, "EnterCameraMode暂时不支持CurveAsset作为BlendFunction，已自动回退到Linear"); o = 0), ControllerHolder_1.ControllerHolder.CameraController.EnterCameraMode(e, a, o, t)
    }
    static ExitCameraMode(e, a, r, t)
    {
        let o = r;
        5 === o && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 106, "ExitCameraMode暂时不支持CurveAsset作为BlendFunction，已自动回退到Linear"); o = 0), ControllerHolder_1.ControllerHolder.CameraController.ExitCameraMode(e, a, o, t)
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
    static ApplyCameraModify(e, a, r, t, o, i, n, l, c, C, u, _, m)
    {
        CameraUtility_1.CameraUtility.CheckApplyCameraModifyCondition(ModelManager_1.ModelManager.CreatureModel.GetEntityById(u), i, _, (0, puerts_1.$unref)(m)) && ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ApplyCameraModify(e, a, r, t, i, n, o, l, c, void 0, C)
    }
    static ForceStopCameraModify(e)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ForceStopModify(e)
    }
    static ApplyCameraGuide(e, a, r, t, o, i, n, l, c)
    {
        CameraBlueprintFunctionLibrary.CacheLookAtVector || (CameraBlueprintFunctionLibrary.CacheLookAtVector = Vector_1.Vector.Create()), CameraBlueprintFunctionLibrary.CacheLookAtVector1 || (CameraBlueprintFunctionLibrary.CacheLookAtVector1 = Vector_1.Vector.Create()), CameraBlueprintFunctionLibrary.CacheLookAtVector.FromUeVector(e);
        let C = void 0;
        i.IsNearlyZero(MathUtils_1.MathUtils.KindaSmallNumber) || (CameraBlueprintFunctionLibrary.CacheLookAtVector1.FromUeVector(i); C = CameraBlueprintFunctionLibrary.CacheLookAtVector1), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ApplyCameraGuide(CameraBlueprintFunctionLibrary.CacheLookAtVector, a, r, t, o, C; 0 === n ? void 0 : n, l, c)
    }
    static ExitCameraGuide()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[CameraLookAt] ExitCameraGuide"), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ExitCameraGuide()
    }
    static EnterCameraExplore(e, a, r, t, o, i, n)
    {
        a = UE.KismetMathLibrary.Conv_VectorToVectorDouble(a);
        r = UE.KismetMathLibrary.Conv_VectorToVectorDouble(r);
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.EnterCameraExplore(e, a, r, t, o, i, n)
    }
    static ExitCameraExplore(e)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ExitCameraExplore(e)
    }
    static PlayCameraSequence(e, a, r, t, o, i, n, l, c, C, u, _, m, d)
    {
        var M;
        s = ModelManager_1.ModelManager.CreatureModel.GetEntityById(a);
        return !!s && !!(M = s.Entity?.GetComponent(3)?.Actor) && !!CameraUtility_1.CameraUtility.CheckCameraSequenceCondition(M, e) && (s = (e = (s.Entity?.GetComponent(45))?.CurrentSkill) ? a : void 0; a = e ? e.SkillId : void 0, ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera.PlayerComponent.PlayCameraSequence(r, t, o, M, FNameUtil_1.FNameUtil.GetDynamicFName(i), FNameUtil_1.FNameUtil.GetDynamicFName(n), l, c, C, u, _, m, d, void 0, void 0, s, a))
    }
    static GetWidgetCameraActor()
    {
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.WidgetCamera.DisplayComponent.CineCamera
    }
    static SetWidgetCameraBlendParams(e, a, r, t, o, i, n, l, c, C, u)
    {
        n = UE.KismetMathLibrary.Conv_VectorToVectorDouble(n);
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.WidgetCamera.BlendComponent.SetBlendParams(e, a, r, t, o, i, n, l, c, C, u)
    }
    static PlayCameraOrbital(e, a, r, t, o)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.OrbitalCamera.PlayerComponent.PlayCameraOrbital(e, a, r, t, o)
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
        a = ModelManager_1.ModelManager.CameraModel.MainModel.FightCamera.LogicComponent;
        return a.CameraRotation.Quaternion(CameraBlueprintFunctionLibrary.TmpQuat), CameraBlueprintFunctionLibrary.TmpQuat.RotateVector(Vector_1.Vector.RightVectorProxy, CameraBlueprintFunctionLibrary.TmpVector), 0 < e.ActorLocationProxy.DotProduct(CameraBlueprintFunctionLibrary.TmpVector) - a.CameraLocation.DotProduct(CameraBlueprintFunctionLibrary.TmpVector)
    }
    static SetCameraDebugToolEnabled(e)
    {
        void 0 !== ModelManager_1.ModelManager?.CameraModel?.MainModel.CameraDebugToolEnabled && (ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolEnabled = e)
    }
    static SwitchCameraDebugRotatorEnabled()
    {
        void 0 !== ModelManager_1.ModelManager?.CameraModel?.MainModel.CameraDebugToolDrawRotator && (ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolDrawRotator = !ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolDrawRotator)
    }
    static SwitchCameraDebugToolDrawCameraCollision()
    {
        void 0 !== ModelManager_1.ModelManager?.CameraModel?.MainModel.CameraDebugToolDrawCameraCollision && (ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolDrawCameraCollision = !ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolDrawCameraCollision)
    }
    static SwitchCameraDebugToolDrawSpringArm()
    {
        void 0 !== ModelManager_1.ModelManager?.CameraModel?.MainModel.CameraDebugToolDrawSpringArm && (ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolDrawSpringArm = !ModelManager_1.ModelManager?.CameraModel?.MainModel.CameraDebugToolDrawSpringArm)
    }
    static SwitchCameraDebugToolDrawFocusTargetLine()
    {
        void 0 !== ModelManager_1.ModelManager?.CameraModel?.MainModel.CameraDebugToolDrawFocusTargetLine && (ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolDrawFocusTargetLine = !ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolDrawFocusTargetLine)
    }
    static SwitchCameraDebugToolDrawSpringArmEdgeRange()
    {
        void 0 !== ModelManager_1.ModelManager?.CameraModel?.MainModel.CameraDebugToolDrawSpringArmEdgeRange && (ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolDrawSpringArmEdgeRange = !ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolDrawSpringArmEdgeRange)
    }
    static SwitchCameraDebugToolDrawLockCameraMoveLine()
    {
        void 0 !== ModelManager_1.ModelManager?.CameraModel?.MainModel.CameraDebugToolDrawLockCameraMoveLine && (ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolDrawLockCameraMoveLine = !ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolDrawLockCameraMoveLine)
    }
    static SwitchCameraDebugToolDrawSettlementCamera()
    {
        void 0 !== ModelManager_1.ModelManager?.CameraModel?.MainModel.CameraDebugToolDrawSettlementCamera && (ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolDrawSettlementCamera = !ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolDrawSettlementCamera)
    }
    static SwitchCameraDebugToolDrawCameraZone()
    {
        void 0 !== ModelManager_1.ModelManager?.CameraModel?.MainModel.CameraDebugToolDrawCameraZone && (ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolDrawCameraZone = !ModelManager_1.ModelManager.CameraModel.MainModel.CameraDebugToolDrawCameraZone)
    }
    static GetDebugDesiredCameraProps()
    {
        const r = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        t = UE.NewMap(UE.BuiltinString, UE.BuiltinString);
        return r && r.DebugDesiredCameraProps.forEach((e, a) =>
        {
            t.Add(a, r.DebugValueToString(e, 0, 0))
        }), t
    }
    static GetDebugCameraPropsRaw()
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        const r = new Map;
        return e && e.DebugDesiredCameraProps.forEach((e, a) =>
        {
            e instanceof Vector_1.Vector ? r.set(a, Vector_1.Vector.Create(e)) : e instanceof Rotator_1.Rotator ? r.set(a, Rotator_1.Rotator.Create(e)) : r.set(a, e)
        }), r
    }
    static GetSubCameraModifications()
    {
        const r = new Map([[0, "基础镜头"], [2, "子镜头"], [1, "战斗镜头"], [3, "锁定目标镜头"], [4, "伴随目标镜头"]]);
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent?.CameraConfigController;
        const i = UE.NewArray(UE.SCameraDebugTool_SubCameraModification);
        return e && e?.DebugSubCameraModifications?.forEach((e, a) =>
        {
            const t = new UE.SCameraDebugTool_SubCameraModification;
            o = (t.CameraType = r.get(a.Type) ?? "(Unknown Type)"; t.CameraPriority = a.Priority; t.CameraTag = a?.Tag?.TagName ?? "", UE.NewArray(UE.SCameraDebugTool_CameraProperty));
            e.forEach((e, a) =>
            {
                var r = new UE.SCameraDebugTool_CameraProperty;
                r.PropertyName = a ?? "(Invalid Property)";
                r.Value = e.Value ?? 0;
                r.IsEffect = e.IsEffect ?? !1, o.Add(r), t.ModifiedProperties.Add(r)
            }), i.Add(t)
        }), i
    }
    static GetControllerModifications()
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        const t = UE.NewArray(UE.SCameraDebugTool_ControllerModification);
        return e && e?.DebugControllerModifications?.forEach((e, r) =>
        {
            e.forEach(e =>
            {
                var a = new UE.SCameraDebugTool_ControllerModification;
                a.ControllerName = r;
                a.PropertyName = e.PropertyName;
                a.OldValue = e.OldValue;
                a.NewValue = e.NewValue, t.Add(a)
            })
        }), t
    }
    static GetCamereModeInfo()
    {
        var e = new UE.SCameraDebugTool_CameraModeInfo;
        a = ModelManager_1.ModelManager?.CameraModel?.MainModel.CameraMode;
        r = (e.CurrentCameraMode = a || 0, ModelManager_1.ModelManager?.CameraModel);
        t = UE.NewArray(UE.BuiltinBool);
        if (r)
            for (let e = 0; e < 6;
                ++e) t.Add(r.MainModel.IsModeEnabled(e));
        return e.CameraModeEnabledArray = t;
        e.CurrentCameraGravityMode = CameraBlueprintFunctionLibrary.GetCameraGravityMode();
        e.CameraGravityDirect = CameraBlueprintFunctionLibrary.GetCameraGravityDirect();
        e.PlayerGravityDirect = GravityUtils_1.GravityUtils.GetGravityDirectForActor(Global_1.Global.BaseCharacter?.CharacterActorComponent).ToUeVector();
        e.CameraRotationInGravity = CameraBlueprintFunctionLibrary.GetCameraRotationInGravity();
        e.PlayerLocationInGravity = CameraBlueprintFunctionLibrary.GetPlayerLocationInGravity();
        e.PlayerRotatorInGravity = CameraBlueprintFunctionLibrary.GetPlayerRotatorInGravity(), e
    }
    static PlaySettlementCamera()
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        e && e.PlaySettlementCamera()
    }
    static GetIsCameraTargetInScreen()
    {
        var e = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        return !!e?.IsTargetLocationValid && e.CheckPositionInScreen(e.TargetLocation, e.CameraAdjustController.CheckInScreenMinX, e.CameraAdjustController.CheckInScreenMaxX, e.CameraAdjustController.CheckInScreenMinY, e.CameraAdjustController.CheckInScreenMaxY)
    }
    static EnterSpecialGameplayCamera(e)
    {
        var a = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        if (a) return a.EnterSpecialGameplayCamera(e)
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
    static SetAimAssistModeByKey(e, a)
    {
        ModelManager_1.ModelManager.CameraModel?.MainModel.SetAimAssistModeWithKey(e, a)
    }
    static ClearAimAssistModeByKey(e)
    {
        ModelManager_1.ModelManager.CameraModel?.MainModel.ClearAimAssistModeWithKey(e)
    }
    static SetSequenceCameraCollisionState(e)
    {
        var a = ModelManager_1.ModelManager?.CameraModel?.MainModel.SequenceCamera?.PlayerComponent;
        a && a.SetCameraCollisionState(e)
    }
    static SetXRayState(e)
    {
        var a = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.CameraCollision;
        a && (a.IsPlayerXRayEnable = e, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 58, "CameraBlueprintFunctionLibrary SetXRayState", ["isEnable", e])
    }
    static EnableCameraSpecificLockTarget(e, a)
    {
        var r;
        return ModelManager_1.ModelManager?.CameraModel ? (r = ModelManager_1.ModelManager.CameraModel.MainModel.EnableCameraSpecificLockEntity(e, a), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "CameraBlueprintFunctionLibrary EnableCameraSpecificLockTarget", ["entityId", e], ["priority", a], ["id", r]), r) : -1
    }
    static EnableCameraSpecificLockLocation(e, a)
    {
        var r;
        return ModelManager_1.ModelManager?.CameraModel ? (e = Vector_1.Vector.Create(e); r = ModelManager_1.ModelManager.CameraModel.MainModel.EnableCameraSpecificLockLocation(e, a), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 49, "CameraBlueprintFunctionLibrary EnableCameraSpecificLockLocation", ["location", e], ["priority", a], ["id", r]), r) : -1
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
    static SetCameraGravityMode(e, a)
    {
        var r = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
        r?.Valid && (CameraBlueprintFunctionLibrary.TmpVector.DeepCopy(a); r.SetCameraGravityMode(e, CameraBlueprintFunctionLibrary.TmpVector))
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
    static SetUiCameraDebugToolEnabled(e)
    {
        var a = ModelManager_1.ModelManager.CameraModel;
        a && (a.MainModel.UiCameraDebugToolEnabled = e)
    }
    static SwitchUiCameraDtSync()
    {
        var e = UiCameraAnimationManager_1.UiCameraAnimationManager.UiCameraDebugTool;
        e && (e.GetDtSyncEnabled() ? e.EndDtSync() : e.StartDtSync())
    }
    static GetDebugToolUiCameraProps()
    {
        var e = UiCameraAnimationManager_1.UiCameraAnimationManager.UiCameraDebugTool;
        return e ? (e.UpdateDebugCameraProps(); e.GetDebugCameraProps()) : UE.NewMap(UE.BuiltinString, UE.BuiltinString)
    }
    static SwitchUiCameraArmLengthSync()
    {
        var e = UiCameraAnimationManager_1.UiCameraAnimationManager.UiCameraDebugTool;
        e && (e.GetArmLengthSyncEnabled() ? e.EndArmLengthSync() : e.StartArmLengthSync())
    }
    static OnDebugToolUiCameraArmLengthInputChanged(e)
    {
        var a = UiCameraAnimationManager_1.UiCameraAnimationManager.UiCameraDebugTool;
        a && a.GetArmLengthSyncEnabled() && 0 < (e = Number(e)) && a.ArmLengthSync(e)
    }
    static InitSeparateCamera(e, a, r, t)
    {
        ModelManager_1.ModelManager?.CameraModel && ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(e) && (CameraBlueprintFunctionLibrary.TmpVector2D1.FromUeVector2D(a), CameraBlueprintFunctionLibrary.TmpVector2D2.FromUeVector2D(r), e !== CameraParams_1.MAIN_CAMERA && (a = ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(CameraParams_1.MAIN_CAMERA); CameraBlueprintFunctionLibrary.TmpVector2D1.X = MathUtils_1.MathUtils.Clamp(a.SeparateCameraLayout.CurrentViewSize.X, 0, 1); CameraBlueprintFunctionLibrary.TmpVector2D2.X = MathUtils_1.MathUtils.Clamp(1 - a.SeparateCameraLayout.CurrentViewSize.X, 0, 1)), ControllerHolder_1.ControllerHolder.CameraController.InitSeparateCamera(e, CameraBlueprintFunctionLibrary.TmpVector2D1, CameraBlueprintFunctionLibrary.TmpVector2D2, t, !1))
    }
    static CreateSequenceSeparateCamera(e, a, r, t)
    {
        return CameraController_Separate_1.SequenceSeparateCameraController.CreateSequenceSeparateCamera(e, a, r, t)
    }
    static UpdateSequenceSeparateCamera(e, a)
    {
        CameraController_Separate_1.SequenceSeparateCameraController.UpdateSequenceSeparateCamera(e, a)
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
    static PrepareSequenceMainCameraEditorPreview(e, a)
    {
        return CameraController_SeparatePreview_1.SequenceSeparateCameraPreviewController.PrepareEditorPreviewMainCamera(e, a)
    }
    static PrepareSequenceSeparateCameraEditorPreview(e, a, r)
    {
        return CameraController_SeparatePreview_1.SequenceSeparateCameraPreviewController.PrepareEditorPreviewSeparateCamera(e, a, r)
    }
    static EndSequenceSeparateCameraEditorPreview(e; a = !1)
    {
        CameraController_SeparatePreview_1.SequenceSeparateCameraPreviewController.EndEditorPreview(e, a)
    }
    static FadeSeparateCamera(e, a, r, t, o, i)
    {
        ModelManager_1.ModelManager?.CameraModel && ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(e) && (CameraBlueprintFunctionLibrary.TmpVector2D1.FromUeVector2D(r), CameraBlueprintFunctionLibrary.TmpVector2D2.FromUeVector2D(t), ControllerHolder_1.ControllerHolder.CameraController.FadeSeparateCamera(e, a, CameraBlueprintFunctionLibrary.TmpVector2D1, CameraBlueprintFunctionLibrary.TmpVector2D2, o, i))
    }
    static SetOcclusionDitherState(e)
    {
        var a = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.CameraCollision;
        a && (a.IsActiveOcclusionDither = e, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 106, "CameraBlueprintFunctionLibrary SetOcclusionDitherState12", ["isEnable", e])
    }
}
CameraBlueprintFunctionLibrary.CacheLookAtVector = void 0;
CameraBlueprintFunctionLibrary.CacheLookAtVector1 = void 0;
CameraBlueprintFunctionLibrary.TmpVectorInternal = void 0;
CameraBlueprintFunctionLibrary.TmpQuatInternal = void 0;
CameraBlueprintFunctionLibrary.TmpVector2D1Internal = void 0;
CameraBlueprintFunctionLibrary.TmpVector2D2Internal = void 0, __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "SetCameraDebugToolEnabled", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "SwitchCameraDebugRotatorEnabled", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "SwitchCameraDebugToolDrawCameraCollision", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "SwitchCameraDebugToolDrawSpringArm", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "SwitchCameraDebugToolDrawFocusTargetLine", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "SwitchCameraDebugToolDrawSpringArmEdgeRange", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "SwitchCameraDebugToolDrawLockCameraMoveLine", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "SwitchCameraDebugToolDrawSettlementCamera", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "SwitchCameraDebugToolDrawCameraZone", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "GetDebugDesiredCameraProps", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "GetDebugCameraPropsRaw", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "GetSubCameraModifications", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "GetControllerModifications", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "GetCamereModeInfo", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "PlaySettlementCamera", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "SetUiCameraDebugToolEnabled", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "SwitchUiCameraDtSync", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "GetDebugToolUiCameraProps", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "SwitchUiCameraArmLengthSync", null), __decorate([Macro_1.MethodPruner], CameraBlueprintFunctionLibrary, "OnDebugToolUiCameraArmLengthInputChanged", null);
exports.default = CameraBlueprintFunctionLibrary;
//# sourceMappingURL=CameraBlueprintFunctionLibrary.js.map
