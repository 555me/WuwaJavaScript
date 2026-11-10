"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CameraModelInstance = exports.SeparateCameraLayout = void 0;
const UE = require("ue");
Log_1 = require("../../Core/Common/Log");
Time_1 = require("../../Core/Common/Time");
DisjointSet_1 = require("../../Core/Container/DisjointSet");
PriorityQueue_1 = require("../../Core/Container/PriorityQueue");
EntitySystem_1 = require("../../Core/Entity/EntitySystem");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
Vector_1 = require("../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../Core/Utils/MathUtils");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
GameSettingsDefine_1 = require("../GameSettings/GameSettingsDefine");
GameSettingsManager_1 = require("../GameSettings/GameSettingsManager");
Global_1 = require("../Global");
ModelManager_1 = require("../Manager/ModelManager");
CameraController_1 = require("./CameraController");
CameraModel_1 = require("./CameraModel");
CameraParams_1 = require("./CameraParams");
CameraMovieModeController_1 = require("./CameraSubModeController/CameraMovieModeController");
CameraUtility_1 = require("./CameraUtility");
FightCamera_1 = require("./FightCamera");
FreeCamera_1 = require("./FreeCamera");
OrbitalCamera_1 = require("./OrbitalCamera");
SceneCamera_1 = require("./SceneCamera");
SequenceCamera_1 = require("./SequenceCamera");
WidgetCamera_1 = require("./WidgetCamera");
CAMERA_TICK_PRIORITY = -100;
CAMERA_DEFAULT_SENSITIVITY = 50;
CAMERA_MAX_SENSITIVITY = 100;
CAMERA_MIN_SENSITIVITY = 0;
CAMERA_DEFAULT_SENSITIVITY_MODIFIER = 1;
CAMERA_MAX_SENSITIVITY_MODIFIER = 2;
CAMERA_MIN_SENSITIVITY_MODIFIER = .1;
MOTION_BLUR_DEFAULT_VALUE = 50;
MOTION_BLUR_MAX_VALUE = 100;
MOTION_BLUR_MIN_VALUE = 0;
MOTION_BLUR_DEFAULT_MODIFIER = .25;
MOTION_BLUR_MAX_MODIFIER = .4;
MOTION_BLUR_MIN_MODIFIER = .1;
CAMERA_DEFAULT_REVERSE = !1;
CAMERA_ADDITION_ARM_LENGTH_VALUE_MAX = 100;
CAMERA_ADDITION_ARM_LENGTH_VALUE_DEFAULT = 50;
CAMERA_ADDITION_ARM_LENGTH_VALUE_MIN = 0;
CAMERA_SHAKE_MODIFIER_MIN = 0;
CAMERA_SHAKE_MODIFIER_MAX = 2;
HIDE_PLAYER_DITHER_SPEED_RATE = 2;
class SeparateCameraLayout
{
    constructor(t)
    {
        this.CameraModeInstance = t;
        this.TargetViewLocation = Vector2D_1.Vector2D.Create();
        this.TargetViewSize = Vector2D_1.Vector2D.Create();
        this.BlendTime = 0;
        this.BlendCurve = void 0;
        this.FinishCallback = () =>
        {};
        this.StartViewLocation = Vector2D_1.Vector2D.Create();
        this.StartViewSize = Vector2D_1.Vector2D.Create();
        this.CurrentViewLocation = Vector2D_1.Vector2D.Create();
        this.CurrentViewSize = Vector2D_1.Vector2D.Create();
        this.CurrentBlendTime = 0;
        this.CurrentBlendState = 0;
        this.EnableScissorOffset = !1;
        this.CTn = Vector2D_1.Vector2D.Create()
    }
    SetViewInfo(t, i, e)
    {
        this.CurrentBlendState = 0;
        this.aw0(t);
        this.hw0(i);
        this.Tkv(e), SeparateCameraLayout.Debug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[分屏相机]设置分屏信息", ["Name";
this.CameraModeInstance.CameraName], ["ViewLocation";
this.lw0(this.CurrentViewLocation)], ["ViewSize";
this.lw0(this.CurrentViewSize)])
    }
    SetTargetViewInfo(t, i, e, s; h = void 0; a = () =>
    {})
    {
        this.BlendTime = t;
        this.TargetViewLocation.DeepCopy(i);
        this.TargetViewSize.DeepCopy(e);
        this.Tkv(s);
        this.BlendCurve = h;
        this.FinishCallback = a;
        this.CurrentBlendState = 1;
        this.StartViewLocation.DeepCopy(this.CurrentViewLocation);
        this.StartViewSize.DeepCopy(this.CurrentViewSize);
        this.CurrentBlendTime = 0, SeparateCameraLayout.Debug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[分屏相机]开始插值分屏信息", ["Name";
this.CameraModeInstance.CameraName], ["BlendTime";
this.BlendTime.toFixed(2)], ["ViewLocation(from)";
this.lw0(this.CurrentViewLocation)], ["ViewSize(from)";
this.lw0(this.CurrentViewSize)], ["ViewLocation(to)";
this.lw0(this.TargetViewLocation)], ["ViewSize(to)";
this.lw0(this.TargetViewSize)])
    }
    BlendToTarget(i)
    {
        if (1 === this.CurrentBlendState)
        {
            this.CurrentBlendTime += i * MathUtils_1.MathUtils.MillisecondToSecond;
            i = this.CurrentBlendTime >= this.BlendTime ? 1 : this.CurrentBlendTime / this.BlendTime;
            let t = i;
            this.BlendCurve && (t = MathUtils_1.MathUtils.Clamp(this.BlendCurve.GetFloatValue(i), 0, 1));
            var e = MathUtils_1.MathUtils.Lerp(this.StartViewLocation.X; this.TargetViewLocation.X, t);
            s = MathUtils_1.MathUtils.Lerp(this.StartViewLocation.Y; this.TargetViewLocation.Y, t);
            e = (this.CTn.Set(e, s); this.aw0(this.CTn), MathUtils_1.MathUtils.Lerp(this.StartViewSize.X; this.TargetViewSize.X, t));
            s = MathUtils_1.MathUtils.Lerp(this.StartViewSize.Y; this.TargetViewSize.Y, t);
            this.CTn.Set(e, s);
            this.hw0(this.CTn), 1 <= i && (this.CurrentBlendState = 0; this.FinishCallback?.()), SeparateCameraLayout.Debug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "[分屏相机]插值分屏信息", ["Name";
this.CameraModeInstance.CameraName], ["Alpha", i.toFixed(2)], ["Ratio", t.toFixed(2)], ["State";
this.CurrentBlendState], ["ViewLocation(current)";
this.lw0(this.CurrentViewLocation)], ["ViewSize(current)";
this.lw0(this.CurrentViewLocation)], ["ViewLocation(from)";
this.lw0(this.StartViewLocation)], ["ViewSize(from)";
this.lw0(this.StartViewSize)], ["ViewLocation(to)";
this.lw0(this.TargetViewLocation)], ["ViewSize(to)";
this.lw0(this.TargetViewSize)])
        }
    }
    aw0(t)
    {
        this.CurrentViewLocation.DeepCopy(t);
        this.CameraModeInstance.PlayerCameraManager.ViewPointOverride = t.ToUeVector2D()
    }
    hw0(t)
    {
        this.CurrentViewSize.DeepCopy(t);
        this.CameraModeInstance.PlayerCameraManager.ViewSizeOverride = t.ToUeVector2D()
    }
    Tkv(t)
    {
        this.EnableScissorOffset = t;
        this.CameraModeInstance.CurrentCameraComponent?.IsValid() && (this.CameraModeInstance.CurrentCameraComponent.bEnableScissorOffCenter = t)
    }
    lw0(t)
    {
        return t.X.toFixed(4) + "," + t.Y.toFixed(4)
    }
    ClearObject()
    {
        return !0
    }
}(exports.SeparateCameraLayout = SeparateCameraLayout).Debug = !1;
class CameraModelInstance
{
    constructor(t)
    {
        this.CameraName = t;
        this.AimAssistDebugDraw = !1;
        this.CameraDebugToolEnabled = !1;
        this.CameraDebugToolDrawRotator = !1;
        this.CameraDebugToolDrawCameraCollision = !1;
        this.CameraDebugToolDrawSpringArm = !1;
        this.CameraDebugToolDrawFocusTargetLine = !1;
        this.CameraDebugToolDrawSpringArmEdgeRange = !1;
        this.CameraDebugToolDrawLockCameraMoveLine = !1;
        this.CameraDebugToolDrawSettlementCamera = !1;
        this.CameraDebugToolDrawCameraZone = !1;
        this.CameraDebugToolDrawCameraRotator = !1;
        this.UiCameraDebugToolEnabled = !1;
        this._w0 = void 0;
        this.CurrentCameraActor = void 0;
        this.CurrentCameraComponent = void 0;
        this.CameraLocation = Vector_1.Vector.Create();
        this.CameraRotator = Rotator_1.Rotator.Create();
        this.CameraTransform = void 0;
        this.CameraDitherStartHideDistance = 0;
        this.NextFindStartHideDistanceTime = 0;
        this.dhe = void 0;
        this.Che = void 0;
        this.uw0 = 0;
        this.fhe = void 0;
        this.phe = void 0;
        this.vhe = void 0;
        this.ei1 = void 0;
        this.Mhe = void 0;
        this.Ehe = new Array;
        this.She = new Array;
        this.yhe = new Array;
        this.CameraMovieModeController = void 0;
        this.IsInCameraModeBlending = !1;
        this.Ihe = !1;
        this.The = void 0;
        this.Lhe = 1;
        this.rwa = 1;
        this.owa = new Map;
        this.nwa = this.rwa;
        this.CameraShakeInstanceId = -1;
        this.CameraShakeMap = new Map;
        this.SeparateCameraLayout = void 0;
        this.XFv = new Set;
        this.Rhe = CAMERA_DEFAULT_SENSITIVITY;
        this.Uhe = CAMERA_DEFAULT_SENSITIVITY;
        this.Ahe = CAMERA_DEFAULT_SENSITIVITY;
        this.Phe = CAMERA_DEFAULT_SENSITIVITY;
        this.IsEnableSpecificCameraSensitivity = !1;
        this.SpecificCameraBaseYawSensitivity = 1;
        this.SpecificCameraBasePitchSensitivity = 1;
        this.SpecificCameraAimingYawSensitivity = 1;
        this.SpecificCameraAimingPitchSensitivity = 1;
        this.xhe = CAMERA_DEFAULT_REVERSE;
        this.whe = CAMERA_DEFAULT_REVERSE;
        this.Bhe = CAMERA_DEFAULT_REVERSE;
        this.bhe = CAMERA_DEFAULT_REVERSE;
        this.qhe = !0;
        this.Ghe = MOTION_BLUR_DEFAULT_VALUE;
        this.IsEnableResetFocus = !0;
        this.IsEnableSidestepCamera = !0;
        this.h6a = !0;
        this.CameraSettingFightAdditionArmLength = CAMERA_ADDITION_ARM_LENGTH_VALUE_DEFAULT;
        this.CameraSettingNormalAdditionArmLength = CAMERA_ADDITION_ARM_LENGTH_VALUE_DEFAULT;
        this.Nhe = void 0;
        this.Ohe = !0;
        this.l6a = new Set;
        this._6a = 0;
        this.WWu = 0;
        this.qQd = new Map;
        this.GQd = new PriorityQueue_1.PriorityQueue(CameraModelInstance.CompareCameraSpecificLockIdPriority);
        this.DitherEntityGroups = new DisjointSet_1.DisjointSet;
        this.sZc = new Set;
        this.Ptg = new Set;
        this.GQf = -1;
        this.RyC = 0;
        this.lPy = 0;
        this.OnCameraViewTargetChanged = (t, i) =>
        {
            i === this.CameraName && this.LogicHideHeadEnabled && (2 === this.CameraMode ? this.SetHideHeadDisabled(!0, CameraModel_1.EHideHeadDisabledEnum.UI) : this.SetHideHeadDisabled(!1, CameraModel_1.EHideHeadDisabledEnum.UI); this.FightCamera?.LogicComponent?.ForceTickOutSide(); this.FightCamera?.LogicComponent?.Character?.CharRenderingComponent?.UpdateMaterialEffectsOnly())
        }
    }
    get PlayerCameraManager()
    {
        return this.CameraName === CameraModel_1.MAIN_CAMERA ? Global_1.Global.CharacterCameraManager : this._w0
    }
    get CameraBaseYawSensitivity()
    {
        return this.Rhe
    }
    get CameraBasePitchSensitivity()
    {
        return this.Uhe
    }
    get CameraAimingYawSensitivity()
    {
        return this.Ahe
    }
    get CameraAimingPitchSensitivity()
    {
        return this.Phe
    }
    get IsEnableSoftLockCameraExternal()
    {
        return this.h6a
    }
    static CompareCameraSpecificLockIdPriority(t, i)
    {
        return t.Group !== i.Group ? i.Group - t.Group : t.Priority === i.Priority ? -1 : i.Priority - t.Priority
    }
    get CameraBaseYawSensitivityInputModifier()
    {
        var t;
        return this.IsEnableSpecificCameraSensitivity ? this.SpecificCameraBaseYawSensitivity : 0 < (this.FightCamera?.LogicComponent?.CameraInputController.SpecificCameraBaseYawSensitivity ?? -1) ? this.FightCamera.LogicComponent.CameraInputController.SpecificCameraBaseYawSensitivity : (t = (t = this.Rhe) < CAMERA_DEFAULT_SENSITIVITY ? MathUtils_1.MathUtils.RangeClamp(t, CAMERA_MIN_SENSITIVITY, CAMERA_DEFAULT_SENSITIVITY, CAMERA_MIN_SENSITIVITY_MODIFIER, CAMERA_DEFAULT_SENSITIVITY_MODIFIER) : MathUtils_1.MathUtils.RangeClamp(t, CAMERA_DEFAULT_SENSITIVITY, CAMERA_MAX_SENSITIVITY, CAMERA_DEFAULT_SENSITIVITY_MODIFIER, CAMERA_MAX_SENSITIVITY_MODIFIER); this.xhe ? -t : t)
    }
    get CameraBasePitchSensitivityInputModifier()
    {
        var t;
        return this.IsEnableSpecificCameraSensitivity ? this.SpecificCameraBasePitchSensitivity : 0 < (this.FightCamera?.LogicComponent?.CameraInputController.SpecificCameraBasePitchSensitivity ?? -1) ? this.FightCamera.LogicComponent.CameraInputController.SpecificCameraBasePitchSensitivity : (t = (t = this.Uhe) < CAMERA_DEFAULT_SENSITIVITY ? MathUtils_1.MathUtils.RangeClamp(t, CAMERA_MIN_SENSITIVITY, CAMERA_DEFAULT_SENSITIVITY, CAMERA_MIN_SENSITIVITY_MODIFIER, CAMERA_DEFAULT_SENSITIVITY_MODIFIER) : MathUtils_1.MathUtils.RangeClamp(t, CAMERA_DEFAULT_SENSITIVITY, CAMERA_MAX_SENSITIVITY, CAMERA_DEFAULT_SENSITIVITY_MODIFIER, CAMERA_MAX_SENSITIVITY_MODIFIER); this.whe ? -t : t)
    }
    get CameraAimingYawSensitivityInputModifier()
    {
        var t;
        return this.IsEnableSpecificCameraSensitivity ? this.SpecificCameraAimingYawSensitivity : 0 < (this.FightCamera?.LogicComponent?.CameraInputController.SpecificCameraAimingYawSensitivity ?? -1) ? this.FightCamera.LogicComponent.CameraInputController.SpecificCameraAimingYawSensitivity : (t = (t = this.Ahe) < CAMERA_DEFAULT_SENSITIVITY ? MathUtils_1.MathUtils.RangeClamp(t, CAMERA_MIN_SENSITIVITY, CAMERA_DEFAULT_SENSITIVITY, CAMERA_MIN_SENSITIVITY_MODIFIER, CAMERA_DEFAULT_SENSITIVITY_MODIFIER) : MathUtils_1.MathUtils.RangeClamp(t, CAMERA_DEFAULT_SENSITIVITY, CAMERA_MAX_SENSITIVITY, CAMERA_DEFAULT_SENSITIVITY_MODIFIER, CAMERA_MAX_SENSITIVITY_MODIFIER); this.Bhe ? -t : t)
    }
    get CameraAimingPitchSensitivityInputModifier()
    {
        var t;
        return this.IsEnableSpecificCameraSensitivity ? this.SpecificCameraAimingPitchSensitivity : 0 < (this.FightCamera?.LogicComponent?.CameraInputController.SpecificCameraAimingPitchSensitivity ?? -1) ? this.FightCamera.LogicComponent.CameraInputController.SpecificCameraAimingPitchSensitivity : (t = (t = this.Phe) < CAMERA_DEFAULT_SENSITIVITY ? MathUtils_1.MathUtils.RangeClamp(t, CAMERA_MIN_SENSITIVITY, CAMERA_DEFAULT_SENSITIVITY, CAMERA_MIN_SENSITIVITY_MODIFIER, CAMERA_DEFAULT_SENSITIVITY_MODIFIER) : MathUtils_1.MathUtils.RangeClamp(t, CAMERA_DEFAULT_SENSITIVITY, CAMERA_MAX_SENSITIVITY, CAMERA_DEFAULT_SENSITIVITY_MODIFIER, CAMERA_MAX_SENSITIVITY_MODIFIER); this.bhe ? -t : t)
    }
    get IsCameraResetPitch()
    {
        return this.qhe
    }
    get MotionBlurModifier()
    {
        return this.Ghe < MOTION_BLUR_DEFAULT_VALUE ? MathUtils_1.MathUtils.RangeClamp(this.Ghe, MOTION_BLUR_MIN_VALUE, MOTION_BLUR_DEFAULT_VALUE, MOTION_BLUR_MIN_MODIFIER, MOTION_BLUR_DEFAULT_MODIFIER) : MathUtils_1.MathUtils.RangeClamp(this.Ghe, MOTION_BLUR_DEFAULT_VALUE, MOTION_BLUR_MAX_VALUE, MOTION_BLUR_DEFAULT_MODIFIER, MOTION_BLUR_MAX_MODIFIER)
    }
    get CameraSettingArmLengthPercentage()
    {
        return this.FightCamera.LogicComponent.ContainsTag(1996802261) ? MathUtils_1.MathUtils.RangeClamp(this.CameraSettingFightAdditionArmLength, CAMERA_ADDITION_ARM_LENGTH_VALUE_MIN, CAMERA_ADDITION_ARM_LENGTH_VALUE_MAX, 0, 1) : MathUtils_1.MathUtils.RangeClamp(this.CameraSettingNormalAdditionArmLength, CAMERA_ADDITION_ARM_LENGTH_VALUE_MIN, CAMERA_ADDITION_ARM_LENGTH_VALUE_MAX, 0, 1)
    }
    get AimAssistMode()
    {
        return this.nwa
    }
    get FightCamera()
    {
        return this.dhe
    }
    get SequenceCamera()
    {
        return this.Che
    }
    get CurSeqCameraName()
    {
        return this.uw0
    }
    get WidgetCamera()
    {
        return this.fhe
    }
    get SceneCamera()
    {
        return this.phe
    }
    get OrbitalCamera()
    {
        return this.vhe
    }
    get FreeCamera()
    {
        return this.ei1
    }
    get CameraMode()
    {
        return this.Mhe
    }
    get ShakeModify()
    {
        return this.Lhe
    }
    get FightCameraFinalDistance()
    {
        return this.FightCamera?.LogicComponent?.FinalCameraDistance ?? 0
    }
    get ViewHideHeadEnabled()
    {
        return this.Ptg.size <= 0 && 0 < this.sZc.size
    }
    get LogicHideHeadEnabled()
    {
        return 0 < this.sZc.size
    }
    SetHideHeadEnabled(t, i)
    {
        var e = this.sZc.has(i);
        t && e || !t && !e || (t ? this.sZc.add(i) : (this.sZc.delete(i), Object.values(CameraModel_1.EHideHeadDisabledEnum).forEach(t =>
        {
            this.SetHideHeadDisabled(!1, t)
        })); this.Atg())
    }
    SetHideHeadDisabled(t, i)
    {
        var e = this.Ptg.has(i);
        t && e || !t && !e || (t ? this.Ptg.add(i) : this.Ptg.delete(i); this.Atg())
    }
    Atg()
    {
        this.ViewHideHeadEnabled ? (this.FightCamera?.LogicComponent?.ContainsTag(1325052483) || this.FightCamera?.LogicComponent?.ContainsTag(-539016739) ? (this.FightCamera?.LogicComponent?.Character?.CharRenderingComponent?.SetDitherUseHeadMaskHideEffect(!0), UE.KuroStaticLibrary.SetConsoleVariableWithCurrentPriority_Int("r.Shadow.EnableCSMStable", 0)) : this.FightCamera?.LogicComponent?.Character?.CharRenderingComponent?.SetDitherApplyHeadsOnly(); this.FightCamera?.LogicComponent?.Character?.CharRenderingComponent?.SetDitherEffect(0, 1); this.FightCamera?.LogicComponent?.Character?.CharRenderingComponent?.UpdateMaterialEffectsOnly(); this.FightCamera?.LogicComponent?.VehicleActorComponent?.EnterFirstPersonMode()) : (this.FightCamera?.LogicComponent?.ContainsTag(1325052483) || this.FightCamera?.LogicComponent?.ContainsTag(-539016739) ? (this.FightCamera?.LogicComponent?.Character?.CharRenderingComponent?.SetDitherUseHeadMaskHideEffect(!1), UE.KuroStaticLibrary.SetConsoleVariableWithCurrentPriority_Int("r.Shadow.EnableCSMStable", 1)) : this.FightCamera?.LogicComponent?.Character?.CharRenderingComponent?.SetDitherApplyAll(); this.FightCamera?.LogicComponent?.Character?.CharRenderingComponent?.SetDitherEffect(1, 1); this.FightCamera?.LogicComponent?.Character?.CharRenderingComponent?.UpdateMaterialEffectsOnly(); this.FightCamera?.LogicComponent?.VehicleActorComponent?.ExitFirstPersonMode())
    }
    SetHidePlayer(t; i = !1)
    {
        var e;
        t ? 0 !== this.RyC ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 27, "[CameraHidePlayer] 隐藏玩家失败，已经隐藏过一次") : (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid && t.Entity ? (e = t.Entity.GetComponent(3))?.Actor ? (this.RyC = t.Id, i ? (t = e.Actor.DitherEffectController) ? (this.lPy = 2, t.EnterDisappearEffect(HIDE_PLAYER_DITHER_SPEED_RATE, 3, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 27, "[CameraHidePlayer] 渐隐隐藏玩家", ["Id";
this.RyC])) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 27, "[CameraHidePlayer] 渐隐玩家失败，Dither组件不存在"); this.RyC = 0) : (this.lPy = 1; this.GQf = e.DisableActor("LevelEventAdjustPlayerCamera.HidePlayer"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 27, "[CameraHidePlayer] 第一人称隐藏玩家", ["Id";
this.RyC], ["Handle";
this.GQf]))) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 27, "[CameraHidePlayer] 显隐玩家失败，角色Actor不存在") : Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 27, "[CameraHidePlayer] 显隐玩家失败，当前操控角色不存在") : (0 !== this.RyC && ((i = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.RyC)?.Entity?.GetComponent(3)) ? 2 === this.lPy ? (i.Actor.DitherEffectController?.EnterAppearEffect(HIDE_PLAYER_DITHER_SPEED_RATE, 3, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 27, "[CameraHidePlayer] 渐显恢复玩家", ["Id";
this.RyC])) : -1 !== this.GQf && (i.EnableActor(this.GQf), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 27, "[CameraHidePlayer] 恢复第一人称隐藏玩家", ["Id";
this.RyC], ["Handle";
this.GQf]) : 1 === this.lPy && -1 !== this.GQf && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 27, "[CameraHidePlayer] 恢复第一人称隐藏玩家失败，隐藏实体不存在", ["Id";
this.RyC], ["Handle";
this.GQf])); this.GQf = -1; this.RyC = 0; this.lPy = 0)
    }
    SetCameraShakeModify(t)
    {
        this.Lhe = MathUtils_1.MathUtils.Clamp(t, CAMERA_SHAKE_MODIFIER_MIN, CAMERA_SHAKE_MODIFIER_MAX)
    }
    SetCameraMode(t)
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CameraModeChanged, t; this.Mhe; this.CameraName);
        this.Mhe = t, Global_1.Global.CharacterController.ClientSetCameraMode(CameraUtility_1.CameraUtility.GetCameraMode(t))
    }
    RefreshAimAssetMode()
    {
        if (0 === this.owa.size) this.nwa = this.rwa;
        else
        {
            this.nwa = 0;
            for (var [, t] of this.owa) this.nwa = Math.max(this.nwa, t)
        }
    }
    SetAimAssistMode(t)
    {
        this.rwa = t;
        this.RefreshAimAssetMode()
    }
    SetAimAssistModeWithKey(t, i)
    {
        this.owa.set(t, i);
        this.RefreshAimAssetMode()
    }
    ClearAimAssistModeWithKey(t)
    {
        this.owa.delete(t);
        this.RefreshAimAssetMode()
    }
    SetIsCameraResetPitch(t)
    {
        this.qhe = t
    }
    SetCameraBaseYawSensitivity(t)
    {
        this.Rhe = MathUtils_1.MathUtils.Clamp(t, CAMERA_MIN_SENSITIVITY, CAMERA_MAX_SENSITIVITY)
    }
    SetCameraBasePitchSensitivity(t)
    {
        this.Uhe = MathUtils_1.MathUtils.Clamp(t, CAMERA_MIN_SENSITIVITY, CAMERA_MAX_SENSITIVITY)
    }
    SetCameraAimingYawSensitivity(t)
    {
        this.Ahe = MathUtils_1.MathUtils.Clamp(t, CAMERA_MIN_SENSITIVITY, CAMERA_MAX_SENSITIVITY)
    }
    SetCameraAimingPitchSensitivity(t)
    {
        this.Phe = MathUtils_1.MathUtils.Clamp(t, CAMERA_MIN_SENSITIVITY, CAMERA_MAX_SENSITIVITY)
    }
    SetCameraBaseYawReverse(t)
    {
        this.xhe = t
    }
    SetCameraBasePitchReverse(t)
    {
        this.whe = t
    }
    SetCameraAimingYawReverse(t)
    {
        this.Bhe = t
    }
    SetCameraAimingPitchReverse(t)
    {
        this.bhe = t
    }
    SetMotionBlurValue(t)
    {
        this.Ghe = MathUtils_1.MathUtils.Clamp(t, MOTION_BLUR_MIN_VALUE, MOTION_BLUR_MAX_VALUE), GameSettingsManager_1.GameSettingsManager.HandleValueChange(GameSettingsDefine_1.EFunction.MOTIONBLUR; this.Ghe, 0)
    }
    get Blending()
    {
        return this.Ihe
    }
    SetBlending(t)
    {
        this.Ihe = t
    }
    get BlendTimerId()
    {
        return this.The
    }
    SetBlendTimerId(t)
    {
        this.The = t
    }
    EnableMode(t)
    {
        this.Ehe[t] = !0
    }
    DisableMode(t)
    {
        this.Ehe[t] = !1
    }
    IsModeEnabled(t)
    {
        return this.Ehe[t]
    }
    GetNextMode()
    {
        for (const t of this.She)
            if (this.Ehe[t]) return t;
        return 0
    }
    IsInHigherMode(t)
    {
        return this.yhe[this.CameraMode] > this.yhe[t]
    }
    SetAimAssistEnable(t)
    {
        this.Ohe = t
    }
    GetAimAssistEnable()
    {
        return this.Ohe
    }
    EnableSoftLock(t)
    {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 58, "开启软锁状态", ["reason", t]);
        this.l6a.add(++this._6a);
        this._6a
    }
    DisableSoftLock(t, i)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 58, "关闭软锁状态", ["reason", i]);
        this.l6a.has(t) && this.l6a.delete(t)
    }
    SetSettingSoftLockState(t)
    {
        this.h6a = t
    }
    IsSoftLockEnable()
    {
        return this.h6a || 0 < this.l6a.size
    }
    EnableCameraSpecificLockEntity(t, i; e = 0)
    {
        t = new CameraModel_1.CameraSpecificLockEntity(t, i, ++this.WWu, e);
        return this.GQd.Push(t);
        this.qQd.set(t.Id, t), t.Id
    }
    EnableCameraSpecificLockLocation(t, i; e = 0)
    {
        t = new CameraModel_1.CameraSpecificLocLocation(t, i, ++this.WWu, e);
        return this.GQd.Push(t);
        this.qQd.set(t.Id, t), t.Id
    }
    DisableCameraSpecificLockTarget(t)
    {
        t = this.qQd.get(t);
        t && (t.MarkDelete = !0)
    }
    GetCameraSpecificLockTarget()
    {
        for (; !this.GQd.Empty;)
        {
            var t = this.GQd.Top;
            if (!t) return;
            if (!t.MarkDelete && t.IsValid()) return t;
            this.GQd.Pop();
            this.qQd.delete(t.Id)
        }
    }
    PlaySpecialMovieCamera(t; i = void 0)
    {
        this.CameraMovieModeController && this.CameraMovieModeController.PlaySpecialMovieCamera(t, i)
    }
    IsPlayingSpecialMovieCamera(t)
    {
        return !!this.CameraMovieModeController && this.CameraMovieModeController.IsPlayingSpecialMovieCamera(t)
    }
    PlayMovieCamera(t; i = -1; e = void 0)
    {
        this.CameraMovieModeController && this.CameraMovieModeController.PlayMovieCamera(t, i, e)
    }
    PauseMovieCamera()
    {
        this.CameraMovieModeController && this.CameraMovieModeController.PauseMovieCamera()
    }
    ResumeMovieCamera()
    {
        this.CameraMovieModeController && this.CameraMovieModeController.ResumeMovieCamera()
    }
    StopMovieCamera(t = void 0; i = "外部调用,停止播放")
    {
        this.CameraMovieModeController && this.CameraMovieModeController.StopMovieCamera(t, i)
    }
    HasLockTarget()
    {
        return !!this.FightCamera?.LogicComponent && !!this.FightCamera.LogicComponent.TargetEntity?.Valid && this.FightCamera.LogicComponent.IsTargetLocationValid
    }
    GetLockTargetLocation(t)
    {
        return t.Reset(), !!this.HasLockTarget() && (t.DeepCopy(this.FightCamera.LogicComponent.TargetLocation), !0)
    }
    Init()
    {
        var t;
        this.CameraName !== CameraModel_1.MAIN_CAMERA && (this._w0 = Global_1.Global.CharacterController.SpawnPlayerCameraManager(); this._w0) && (t = this._w0.GetComponentByClass(UE.AkComponent.StaticClass()); this._w0.K2_DestroyComponent(t));
        this.SeparateCameraLayout = new SeparateCameraLayout(this);
        this.CameraName === CameraModel_1.MAIN_CAMERA ? this.SeparateCameraLayout.SetViewInfo(Vector2D_1.Vector2D.Create(0, 0), Vector2D_1.Vector2D.Create(1, 1), !1) : this.SeparateCameraLayout.SetViewInfo(Vector2D_1.Vector2D.Create(1, 0), Vector2D_1.Vector2D.Create(0, 1), !1);
        this.Che = EntitySystem_1.EntitySystem.Create(SequenceCamera_1.SequenceCamera, CAMERA_TICK_PRIORITY, this), EntitySystem_1.EntitySystem.Init(this.Che), EntitySystem_1.EntitySystem.Start(this.Che), EntitySystem_1.EntitySystem.Activate(this.Che), EntitySystem_1.EntitySystem.PostActive(this.Che);
        this.Che.SetTimeDilation(Time_1.Time.TimeDilation);
        this.dhe = EntitySystem_1.EntitySystem.Create(FightCamera_1.FightCamera, CAMERA_TICK_PRIORITY, this), EntitySystem_1.EntitySystem.Init(this.dhe), EntitySystem_1.EntitySystem.Start(this.dhe), EntitySystem_1.EntitySystem.Activate(this.dhe), EntitySystem_1.EntitySystem.PostActive(this.dhe);
        this.dhe.SetTimeDilation(Time_1.Time.TimeDilation);
        this.fhe = EntitySystem_1.EntitySystem.Create(WidgetCamera_1.WidgetCamera, CAMERA_TICK_PRIORITY, this), EntitySystem_1.EntitySystem.Init(this.fhe), EntitySystem_1.EntitySystem.Start(this.fhe), EntitySystem_1.EntitySystem.Activate(this.fhe), EntitySystem_1.EntitySystem.PostActive(this.fhe);
        this.fhe.SetTimeDilation(Time_1.Time.TimeDilation);
        this.phe = EntitySystem_1.EntitySystem.Create(SceneCamera_1.SceneCamera, CAMERA_TICK_PRIORITY, this), EntitySystem_1.EntitySystem.Init(this.phe), EntitySystem_1.EntitySystem.Start(this.phe), EntitySystem_1.EntitySystem.Activate(this.phe), EntitySystem_1.EntitySystem.PostActive(this.phe);
        this.phe.SetTimeDilation(Time_1.Time.TimeDilation);
        this.vhe = EntitySystem_1.EntitySystem.Create(OrbitalCamera_1.OrbitalCamera, CAMERA_TICK_PRIORITY, this), EntitySystem_1.EntitySystem.Init(this.vhe), EntitySystem_1.EntitySystem.Start(this.vhe), EntitySystem_1.EntitySystem.Activate(this.vhe), EntitySystem_1.EntitySystem.PostActive(this.vhe);
        this.vhe.SetTimeDilation(Time_1.Time.TimeDilation);
        Global_1.Global.CharacterCameraManager.CameraModifyCustomTimeDilation = Time_1.Time.TimeDilation;
        this.CameraTransform = new UE.TransformDouble;
        this.CameraMovieModeController = new CameraMovieModeController_1.CameraMovieModeController;
        this.CameraMovieModeController.Start(this);
        for (let t = 0; t < 6;
            ++t) this.Ehe.push(!1);
        this.yhe.push(0);
        this.Ehe[0] = !0;
        this.She.push(1);
        this.She.push(2);
        this.She.push(3);
        this.She.push(4);
        this.She.push(5);
        this.She.push(0);
        for (let t = 0; t < this.She.length;
            ++t) this.yhe[this.She[t]] = this.She.length - t;
        return this.Nhe = void 0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CameraViewTargetChanged; this.OnCameraViewTargetChanged);
        this.dhe.Valid && this.Che.Valid && this.fhe.Valid && this.phe.Valid && this.vhe.Valid
    }
    Clear()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CameraViewTargetChanged; this.OnCameraViewTargetChanged);
        this.XFv.clear();
        this.GQd.Clear();
        this.qQd.clear();
        Global_1.Global.CharacterCameraManager.CameraModifyCustomTimeDilation = 1;
        var t, i;
        e = EntitySystem_1.EntitySystem.Destroy(this.dhe);
        return this.dhe = void 0, e &&= EntitySystem_1.EntitySystem.Destroy(this.Che);
        this.Che = void 0, e &&= EntitySystem_1.EntitySystem.Destroy(this.fhe);
        this.fhe = void 0, e &&= EntitySystem_1.EntitySystem.Destroy(this.phe);
        this.phe = void 0, e &&= EntitySystem_1.EntitySystem.Destroy(this.vhe);
        this.vhe = void 0, e &&= this.DestroyFreeCamera();
        this.CameraTransform = void 0;
        this.Nhe = void 0;
        this.CameraMovieModeController?.End();
        this.CameraMovieModeController = void 0;
        this.DitherEntityGroups.Clear();
        this.CameraName !== CameraModel_1.MAIN_CAMERA && this._w0 && (-1 !== (i = (t = CameraController_1.CameraController.GetPlayerController()?.AdditionalPlayerCameraManagers)?.FindIndex(this._w0) ?? -1) && t?.RemoveAt(i); this._w0.K2_DestroyActor(); this._w0 = void 0), e
    }
    SaveSeqCamera()
    {
        this.Nhe = this.SequenceCamera?.PlayerComponent?.SaveSeqCamera()
    }
    GetSavedSeqCameraThings()
    {
        return this.Nhe
    }
    ResetSavedSeqCameraThings()
    {
        this.Nhe = void 0
    }
    IsToLockOnCameraMode()
    {
        return 0 === this.CameraMode
    }
    IsToSceneCameraMode()
    {
        return 3 === this.CameraMode
    }
    CreateFreeCamera()
    {
        return this.ei1 = EntitySystem_1.EntitySystem.Create(FreeCamera_1.FreeCamera, CAMERA_TICK_PRIORITY, this), EntitySystem_1.EntitySystem.Init(this.ei1), EntitySystem_1.EntitySystem.Start(this.ei1), EntitySystem_1.EntitySystem.Activate(this.ei1), EntitySystem_1.EntitySystem.PostActive(this.ei1);
        this.ei1.SetTimeDilation(Time_1.Time.TimeDilation);
        this.ei1.Valid
    }
    SetViewInfo(t, i, e)
    {
        this.SeparateCameraLayout.SetViewInfo(t, i, e)
    }
    ReleaseOwnedSequenceSeparateCamera(t)
    {
        CameraController_1.CameraController.GetSeparateCameraModel(t) === this && CameraController_1.CameraController.DestroySeparateCameraModelImmediately(t)
    }
    ResetMainCameraLayout()
    {
        this.SetViewInfo(Vector2D_1.Vector2D.Create(0, 0), Vector2D_1.Vector2D.Create(1, 1), !1)
    }
    SetTargetViewInfo(t, i, e; s = !1; h = void 0; a = () =>
    {})
    {
        this.SeparateCameraLayout.SetTargetViewInfo(t, i, e, s, h, a)
    }
    UpdateCameraLayout(t)
    {
        this.SeparateCameraLayout.BlendToTarget(t);
        this.YFv()
    }
    BindScreenEffect(t)
    {
        this.XFv.add(t)
    }
    UnbindScreenEffect(t)
    {
        this.XFv.delete(t), ModelManager_1.ModelManager.ScreenEffectModel?.TrySetScreenEffectAlpha(t, 0)
    }
    YFv()
    {
        if (0 !== this.XFv.size)
        {
            var t = this.SeparateCameraLayout;
            if (t)
            {
                var i = ModelManager_1.ModelManager.ScreenEffectModel;
                if (i)
                {
                    var t = t.CurrentViewLocation.X + t.CurrentViewSize.X;
                    e = Number.isFinite(t) ? MathUtils_1.MathUtils.Clamp(t, 0, 1) : 0;
                    for (const s of this.XFv) i.TrySetScreenEffectAlpha(s, e) || this.XFv.delete(s)
                }
            }
        }
    }
    IsEnableScissorOffsetCenter()
    {
        return !!this.SeparateCameraLayout?.EnableScissorOffset
    }
    UpdateCameraDitherRadius()
    {
        if (!(Time_1.Time.Now < this.NextFindStartHideDistanceTime))
        {
            this.NextFindStartHideDistanceTime = Time_1.Time.Now + CameraParams_1.FIND_DITHER_START_HIDE_DISTANCE_PERIOD;
            var t;
            i = [];
            ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(CameraParams_1.DITHER_START_HIDE_DISTANCE_THRESHOLD, 496, i);
            this.CameraDitherStartHideDistance = this.FightCamera.LogicComponent.StartHideDistance;
            for (const e of i) e.Entity?.Active && (!(t = e.Entity.GetComponent(3)) || t.StartHideDistance <= this.CameraDitherStartHideDistance || (this.CameraDitherStartHideDistance = t.StartHideDistance))
        }
    }
    DestroyFreeCamera()
    {
        var t;
        return !this.ei1 || (t = EntitySystem_1.EntitySystem.Destroy(this.ei1); this.ei1 = void 0, t)
    }
    ClearObject()
    {
        return !0
    }
}
exports.CameraModelInstance = CameraModelInstance;
//# sourceMappingURL=CameraModelInstance.js.map
