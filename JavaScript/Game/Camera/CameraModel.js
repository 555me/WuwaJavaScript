"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CameraModel = exports.CameraSpecificLocLocation = exports.CameraSpecificLockEntity = exports.CameraSpecificLockTarget = exports.SeqCameraThings = exports.EHideHeadDisabledEnum = exports.CAMER_DEFAULT_NEAR_CLIP = void 0;
const cpp_1 = require("cpp");
UE = require("ue");
Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
Time_1 = require("../../Core/Common/Time");
DisjointSet_1 = require("../../Core/Container/DisjointSet");
PriorityQueue_1 = require("../../Core/Container/PriorityQueue");
EntitySystem_1 = require("../../Core/Entity/EntitySystem");
ModelBase_1 = require("../../Core/Framework/ModelBase");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
Platform_1 = require("../../Launcher/Platform/Platform");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
GameSettingsDefine_1 = require("../GameSettings/GameSettingsDefine");
GameSettingsDeviceRender_1 = require("../GameSettings/GameSettingsDeviceRender");
GameSettingsManager_1 = require("../GameSettings/GameSettingsManager");
Global_1 = require("../Global");
CloudGameManager_1 = require("../Manager/CloudGameManager");
ModelManager_1 = require("../Manager/ModelManager");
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
MIN_PHYSICAL_DENSITY_DPI = 160;
DEFAULT_DPI = 180;
var EHideHeadDisabledEnum;
exports.CAMER_DEFAULT_NEAR_CLIP = 10, (EHideHeadDisabledEnum = exports.EHideHeadDisabledEnum || (exports.EHideHeadDisabledEnum = {})).UI = "UI";
class SeqCameraThings
{

    constructor()
    {

        this.CameraLocation = Vector_1.Vector.Create().ToUeVector();
        this.CameraRotation = Rotator_1.Rotator.Create().ToUeRotator();
        this.CameraScale = Vector_1.Vector.Create().ToUeVector();
        this.OriginRootTransform = void 0;
        this.ConstrainAspectRatio = !1;
        this.CurrentAperture = 0;
        this.CurrentFocalLength = 0;
        this.FocusSettings = void 0;
        this.LensSettings = void 0;
        this.FieldOfView = 0
    }
}
exports.SeqCameraThings = SeqCameraThings;
class CameraSpecificLockTarget
{

    constructor(t, i, e)
    {

        this.Type = t;
        this.Id = i;
        this.Priority = e;
        this.MarkDelete = !1
    }
    IsValid()
    {

        return !0
    }
}
class CameraSpecificLockEntity extends(exports.CameraSpecificLockTarget = CameraSpecificLockTarget)
{

    constructor(t, i, e)
    {

        super(0, e, i);
        this.EntityId = t;
        this.Priority = i;
        this.Id = e
    }
    IsValid()
    {

        return ModelManager_1.ModelManager.CharacterModel.GetHandle(this.EntityId)?.Valid ?? !1
    }
}
exports.CameraSpecificLockEntity = CameraSpecificLockEntity;
class CameraSpecificLocLocation extends CameraSpecificLockTarget
{

    constructor(t, i, e)
    {

        super(1, e, i);
        this.Location = t;
        this.Priority = i;
        this.Id = e
    }
}
exports.CameraSpecificLocLocation = CameraSpecificLocLocation;
class CameraModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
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
        this.CurrentCameraActor = void 0;
        this.CameraLocation = Vector_1.Vector.Create();
        this.CameraRotator = Rotator_1.Rotator.Create();
        this.CameraTransform = void 0;
        this.CameraDitherStartHideDistance = 0;
        this.NextFindStartHideDistanceTime = 0;
        this.dhe = void 0;
        this.Che = void 0;
        this.ghe = 0;
        this.fhe = void 0;
        this.phe = void 0;
        this.vhe = void 0;
        this.ei1 = void 0;
        this.Mhe = void 0;
        this.Ehe = new Array;
        this.She = new Array;
        this.yhe = new Array;
        this.CameraMovieModeController = void 0;
        this.Ihe = !1;
        this.The = void 0;
        this.Lhe = 1;
        this.rwa = 1;
        this.owa = new Map;
        this.nwa = this.rwa;
        this.CameraShakeInstanceId = -1;
        this.CameraShakeMap = new Map;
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
        this.WWu = 0;
        this.qQd = new Map;
        this.GQd = new PriorityQueue_1.PriorityQueue(CameraModel.CompareCameraSpecificLockIdPriority);
        this.DitherEntityGroups = new DisjointSet_1.DisjointSet;
        this.sZc = new Set;
        this.Ptg = new Set;
        this.xOn = 0;
        this.POn = 0;
        this.BOn = 0;
        this.wOn = 0;
        this.OF_ = 0;
        this.GF_ = 0;
        this.FF_ = 0;
        this.NF_ = 0;
        this.bOn = 0;
        this.VF_ = 0;
        this.MobileDensityYawScale = 0;
        this.MobileDensityPitchScale = 0;
        this.GQf = -1;
        this.RyC = 0;
        this.OnCameraViewTargetChanged = () =>
        {

            this.LogicHideHeadEnabled && (2 === this.CameraMode ? this.SetHideHeadDisabled(!0, EHideHeadDisabledEnum.UI) : this.SetHideHeadDisabled(!1, EHideHeadDisabledEnum.UI); this.FightCamera?.LogicComponent?.ForceTickOutSide(); this.FightCamera?.LogicComponent?.Character?.CharRenderingComponent?.UpdateMaterialEffectsOnly())
        }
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

        return t.Priority === i.Priority ? -1 : i.Priority - t.Priority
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
    get CurSeqCameraIndex()
    {

        return this.ghe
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
        t && e || !t && !e || (t ? this.sZc.add(i) : (this.sZc.delete(i), Object.values(EHideHeadDisabledEnum).forEach(t =>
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
    SetHidePlayer(t)
    {

        t ? 0 !== this.RyC ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 26, "[CameraHidePlayer] 隐藏玩家失败，已经隐藏过一次") : Global_1.Global.BaseCharacter ? (this.RyC = Global_1.Global.BaseCharacter.GetEntityIdNoBlueprint(); this.GQf = Global_1.Global.BaseCharacter.CharacterActorComponent.DisableActor("LevelEventAdjustPlayerCamera.HidePlayer"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 26, "[CameraHidePlayer] 第一人称隐藏玩家", ["Id";
this.RyC], ["Handle";
this.GQf])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 26, "[CameraHidePlayer] 显隐玩家失败，BaseCharacter不存在") : (-1 !== this.GQf && 0 !== this.RyC && (t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.RyC)) && (t.Entity?.GetComponent(3)?.EnableActor(this.GQf), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 26, "[CameraHidePlayer] 恢复第一人称隐藏玩家", ["Id";
this.RyC], ["Handle";
this.GQf]); this.GQf = -1; this.RyC = 0)
    }
    SetCameraShakeModify(t)
    {

        this.Lhe = MathUtils_1.MathUtils.Clamp(t, CAMERA_SHAKE_MODIFIER_MIN, CAMERA_SHAKE_MODIFIER_MAX)
    }
    SetCameraMode(t)
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CameraModeChanged, t; this.Mhe);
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

        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "开启软锁状态", ["reason", t]);
        this.l6a.add(++CameraModel._6a), CameraModel._6a
    }
    DisableSoftLock(t, i)
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 57, "关闭软锁状态", ["reason", i]);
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
    EnableCameraSpecificLockEntity(t, i)
    {

        t = new CameraSpecificLockEntity(t, i, ++this.WWu);
        return this.GQd.Push(t);
        this.qQd.set(t.Id, t), t.Id
    }
    EnableCameraSpecificLockLocation(t, i)
    {

        t = new CameraSpecificLocLocation(t, i, ++this.WWu);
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
    OnInit()
    {

        this.jF_();
        this.Che = EntitySystem_1.EntitySystem.Create(SequenceCamera_1.SequenceCamera, CAMERA_TICK_PRIORITY), EntitySystem_1.EntitySystem.Init(this.Che), EntitySystem_1.EntitySystem.Start(this.Che), EntitySystem_1.EntitySystem.Activate(this.Che), EntitySystem_1.EntitySystem.PostActive(this.Che);
        this.Che.SetTimeDilation(Time_1.Time.TimeDilation);
        this.dhe = EntitySystem_1.EntitySystem.Create(FightCamera_1.FightCamera, CAMERA_TICK_PRIORITY), EntitySystem_1.EntitySystem.Init(this.dhe), EntitySystem_1.EntitySystem.Start(this.dhe), EntitySystem_1.EntitySystem.Activate(this.dhe), EntitySystem_1.EntitySystem.PostActive(this.dhe);
        this.dhe.SetTimeDilation(Time_1.Time.TimeDilation);
        this.fhe = EntitySystem_1.EntitySystem.Create(WidgetCamera_1.WidgetCamera, CAMERA_TICK_PRIORITY), EntitySystem_1.EntitySystem.Init(this.fhe), EntitySystem_1.EntitySystem.Start(this.fhe), EntitySystem_1.EntitySystem.Activate(this.fhe), EntitySystem_1.EntitySystem.PostActive(this.fhe);
        this.fhe.SetTimeDilation(Time_1.Time.TimeDilation);
        this.phe = EntitySystem_1.EntitySystem.Create(SceneCamera_1.SceneCamera, CAMERA_TICK_PRIORITY), EntitySystem_1.EntitySystem.Init(this.phe), EntitySystem_1.EntitySystem.Start(this.phe), EntitySystem_1.EntitySystem.Activate(this.phe), EntitySystem_1.EntitySystem.PostActive(this.phe);
        this.phe.SetTimeDilation(Time_1.Time.TimeDilation);
        this.vhe = EntitySystem_1.EntitySystem.Create(OrbitalCamera_1.OrbitalCamera, CAMERA_TICK_PRIORITY), EntitySystem_1.EntitySystem.Init(this.vhe), EntitySystem_1.EntitySystem.Start(this.vhe), EntitySystem_1.EntitySystem.Activate(this.vhe), EntitySystem_1.EntitySystem.PostActive(this.vhe);
        this.vhe.SetTimeDilation(Time_1.Time.TimeDilation);
        Global_1.Global.CharacterCameraManager.CameraModifyCustomTimeDilation = Time_1.Time.TimeDilation;
        this.CameraTransform = new UE.TransformDouble;
        this.CameraMovieModeController = new CameraMovieModeController_1.CameraMovieModeController;
        this.CameraMovieModeController.Start();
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
    OnClear()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CameraViewTargetChanged; this.OnCameraViewTargetChanged);
        this.GQd.Clear();
        this.qQd.clear();
        Global_1.Global.CharacterCameraManager.CameraModifyCustomTimeDilation = 1;
        var t = EntitySystem_1.EntitySystem.Destroy(this.dhe);
        return this.dhe = void 0, t &&= EntitySystem_1.EntitySystem.Destroy(this.Che);
        this.Che = void 0, t &&= EntitySystem_1.EntitySystem.Destroy(this.fhe);
        this.fhe = void 0, t &&= EntitySystem_1.EntitySystem.Destroy(this.phe);
        this.phe = void 0, t &&= EntitySystem_1.EntitySystem.Destroy(this.vhe);
        this.vhe = void 0, t &&= this.DestroyFreeCamera();
        this.CameraTransform = void 0;
        this.Nhe = void 0;
        this.CameraMovieModeController?.End();
        this.CameraMovieModeController = void 0;
        this.DitherEntityGroups.Clear(), t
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

        return this.ei1 = EntitySystem_1.EntitySystem.Create(FreeCamera_1.FreeCamera, CAMERA_TICK_PRIORITY), EntitySystem_1.EntitySystem.Init(this.ei1), EntitySystem_1.EntitySystem.Start(this.ei1), EntitySystem_1.EntitySystem.Activate(this.ei1), EntitySystem_1.EntitySystem.PostActive(this.ei1);
        this.ei1.SetTimeDilation(Time_1.Time.TimeDilation);
        this.ei1.Valid
    }
    DestroyFreeCamera()
    {

        var t;
        return !this.ei1 || (t = EntitySystem_1.EntitySystem.Destroy(this.ei1); this.ei1 = void 0, t)
    }
    jF_()
    {

        Info_1.Info.IsMobilePlatform() ? 2 === Info_1.Info.PlatformType && Platform_1.Platform.IsHuaWeiDevice() || Platform_1.Platform.IsHonorDevice() ? this.HF_() : this.$F_() : CloudGameManager_1.CloudGameManager.IsCloudGame ? this.WF_() : (this.MobileDensityYawScale = 1 / DEFAULT_DPI; this.MobileDensityPitchScale = 1 / DEFAULT_DPI)
    }
    HF_()
    {

        var t = cpp_1.KuroScreen.GetPhysicalScreenResolution();
        i = t.X;
        t = t.Y;
        e = cpp_1.KuroScreen.GetPhysicalScreenResolutionV2();
        s = e.X;
        e = e.Y;
        h = cpp_1.KuroScreen.GetDisplayScreenResolution();
        a = h.X;
        h = h.Y;
        r = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDefaultScreenResolution();
        _ = r.X;
        r = r.Y;
        this.BOn = Math.max(i, t);
        this.wOn = Math.min(i, t);
        this.OF_ = Math.max(s, e);
        this.GF_ = Math.min(s, e);
        this.FF_ = Math.max(a, h);
        this.NF_ = Math.min(a, h);
        this.xOn = Math.max(_, r);
        this.POn = Math.min(_, r);
        this.bOn = Math.max(cpp_1.KuroScreen.GetPhysicalScreenDensityDPI(), MIN_PHYSICAL_DENSITY_DPI);
        this.VF_ = this.BOn / this.FF_ * this.bOn, (MathUtils_1.MathUtils.IsNearlyEqual(this.OF_, 0) || MathUtils_1.MathUtils.IsNearlyEqual(this.GF_, 0)) && (this.OF_ = this.xOn; this.GF_ = this.POn);
        this.MobileDensityYawScale = this.OF_ / (this.xOn * this.VF_);
        this.MobileDensityPitchScale = this.GF_ / (this.POn * this.VF_), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "CameraModel HuaWeiParam", ["GameScreenWidth";
this.xOn], ["GameScreenHeight";
this.POn], ["PhysicalScreenWidth";
this.BOn], ["PhysicalScreenHeight";
this.wOn], ["PhysicalScreenWidthV2";
this.OF_], ["PhysicalScreenHeightV2";
this.GF_], ["DisplayScreenWidth";
this.FF_], ["DisplayScreenHeight";
this.NF_], ["PhysicalDensityDpi";
this.bOn], ["RealPhysicalDensityDpi";
this.VF_], ["MobileDensityYawScale";
this.MobileDensityYawScale], ["MobileDensityPitchScale";
this.MobileDensityPitchScale])
    }
    $F_()
    {

        var t = cpp_1.KuroScreen.GetPhysicalScreenResolution();
        i = t.X;
        t = t.Y;
        e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDefaultScreenResolution();
        s = e.X;
        e = e.Y;
        this.xOn = Math.max(s, e);
        this.POn = Math.min(s, e);
        this.BOn = Math.max(i, t);
        this.wOn = Math.min(i, t);
        1 === Info_1.Info.PlatformType ? this.bOn = Math.max(cpp_1.KuroScreen.ComputePhysicalScreenDensity(), MIN_PHYSICAL_DENSITY_DPI) : this.bOn = Math.max(cpp_1.KuroScreen.GetPhysicalScreenDensityDPI(), MIN_PHYSICAL_DENSITY_DPI), (MathUtils_1.MathUtils.IsNearlyEqual(this.BOn, 0) || MathUtils_1.MathUtils.IsNearlyEqual(this.wOn, 0)) && (this.BOn = this.xOn; this.wOn = this.POn);
        this.MobileDensityYawScale = this.BOn / (this.xOn * this.bOn);
        this.MobileDensityPitchScale = this.wOn / (this.POn * this.bOn), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "CameraModel MobileParam", ["GameScreenWidth";
this.xOn], ["GameScreenHeight";
this.POn], ["PhysicalScreenWidth";
this.BOn], ["PhysicalScreenHeight";
this.wOn], ["PhysicalDensityDpi";
this.bOn], ["MobileDensityYawScale";
this.MobileDensityYawScale], ["MobileDensityPitchScale";
this.MobileDensityPitchScale])
    }
    WF_()
    {

        var t = CloudGameManager_1.CloudGameManager.DeviceScreenWidth;
        i = CloudGameManager_1.CloudGameManager.DeviceScreenHeight;
        e = (this.bOn = CloudGameManager_1.CloudGameManager.CloudGameDpi, CloudGameManager_1.CloudGameManager.ScreenWidth);
        s = CloudGameManager_1.CloudGameManager.ScreenHeight;
        this.xOn = Math.max(e, s);
        this.POn = Math.min(e, s);
        this.BOn = Math.max(t, i);
        this.wOn = Math.min(t, i), (MathUtils_1.MathUtils.IsNearlyEqual(this.BOn, 0) || MathUtils_1.MathUtils.IsNearlyEqual(this.wOn, 0)) && (this.BOn = this.xOn; this.wOn = this.POn);
        this.MobileDensityYawScale = this.BOn / (this.xOn * this.bOn);
        this.MobileDensityPitchScale = this.wOn / (this.POn * this.bOn), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "CameraModel CloundGameParam", ["GameScreenWidth";
this.xOn], ["GameScreenHeight";
this.POn], ["PhysicalScreenWidth";
this.BOn], ["PhysicalScreenHeight";
this.wOn], ["PhysicalDensityDpi";
this.bOn], ["MobileDensityYawScale";
this.MobileDensityYawScale], ["MobileDensityPitchScale";
this.MobileDensityPitchScale])
    }
}(exports.CameraModel = CameraModel)._6a = 0;
//# sourceMappingURL=CameraModel.js.map
