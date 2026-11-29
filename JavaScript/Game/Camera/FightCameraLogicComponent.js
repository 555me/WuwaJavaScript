"use strict";
var FightCameraLogicComponent_1;
__decorate = this && this.__decorate || function (t, i, s, h)
{
    var e;
    a = arguments.length;
    r = a < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, h);
    else
        for (var o = t.length - 1; 0 <= o; o--)(e = t[o]) && (r = (a < 3 ? e(r) : 3 < a ? e(i, s, r) : e(i, s)) || r);
    return 3 < a && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightCameraLogicComponent = exports.VirtualCamera = exports.CLEAN_TARGET_SPEED_THRESHOLD = exports.WALKING_CAMERA_SHAKE_CURVE_PATH = exports.WALKING_CAMERA_SHAKE_PATH = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
Stats_1 = require("../../Core/Common/Stats");
Time_1 = require("../../Core/Common/Time");
CommonParamById_1 = require("../../Core/Define/ConfigCommon/CommonParamById");
EntityComponent_1 = require("../../Core/Entity/EntityComponent");
EntitySystem_1 = require("../../Core/Entity/EntitySystem");
RegisterComponent_1 = require("../../Core/Entity/RegisterComponent");
Macro_1 = require("../../Core/Preprocessor/Macro");
ResourceSystem_1 = require("../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../Core/Timer/TimerSystem");
CurveUtils_1 = require("../../Core/Utils/Curve/CurveUtils");
FNameUtil_1 = require("../../Core/Utils/FNameUtil");
MathCommon_1 = require("../../Core/Utils/Math/MathCommon");
Quat_1 = require("../../Core/Utils/Math/Quat");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
Global_1 = require("../Global");
GlobalData_1 = require("../GlobalData");
CloudGameManager_1 = require("../Manager/CloudGameManager");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
CharacterNameDefines_1 = require("../NewWorld/Character/Common/CharacterNameDefines");
CharacterUnifiedStateTypes_1 = require("../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes");
CharacterGlideComponent_1 = require("../NewWorld/Character/Common/Component/CharacterGlideComponent");
BaseLockOnComponent_1 = require("../NewWorld/Character/Common/Component/LockOn/BaseLockOnComponent");
LockOnUtils_1 = require("../NewWorld/Character/Common/Component/LockOn/LockOnUtils");
RenderUtil_1 = require("../Render/Utils/RenderUtil");
ColorUtils_1 = require("../Utils/ColorUtils");
GravityUtils_1 = require("../Utils/GravityUtils");
CameraCollision_1 = require("./CameraCollision");
CameraRotationZone_1 = require("./CameraRotationZone");
CameraTransformBuffer_1 = require("./CameraTransformBuffer");
CameraUtility_1 = require("./CameraUtility");
CameraAdjustController_1 = require("./FightCameraController/CameraAdjustController");
CameraAutoController_1 = require("./FightCameraController/CameraAutoController");
CameraClimbController_1 = require("./FightCameraController/CameraClimbController");
CameraConfigController_1 = require("./FightCameraController/CameraConfigController");
CameraDialogueController_1 = require("./FightCameraController/CameraDialogueController");
CameraDiveController_1 = require("./FightCameraController/CameraDiveController");
CameraExploreController_1 = require("./FightCameraController/CameraExploreController");
CameraFixedController_1 = require("./FightCameraController/CameraFixedController");
CameraFocusController_1 = require("./FightCameraController/CameraFocusController");
CameraGravityController_1 = require("./FightCameraController/CameraGravityController");
CameraGuideController_1 = require("./FightCameraController/CameraGuideController");
CameraHookController_1 = require("./FightCameraController/CameraHookController");
CameraInputController_1 = require("./FightCameraController/CameraInputController");
CameraModifyController_1 = require("./FightCameraController/CameraModifyController");
CameraRotatorController_1 = require("./FightCameraController/CameraRotatorController");
CameraSidestepController_1 = require("./FightCameraController/CameraSidestepController");
CameraSpecialGameplayController_1 = require("./FightCameraController/CameraSpecialGameplayController");
CameraSplineMoveController_1 = require("./FightCameraController/CameraSplineMoveController");
SettlementCamera_1 = require("./SettlementCamera");
CONFIG_PATH = "/Game/Aki/Data/Camera/DA_FightcameraConfig.DA_FightCameraConfig";
MOBILE_CONFIG_PATH = "/Game/Aki/Data/Camera/DA_FightCameraConfig_Mobile.DA_FightCameraConfig_Mobile";
CAMERA_LOCATION_NEARLY_DISTANCE = (exports.WALKING_CAMERA_SHAKE_PATH = "/Game/Aki/Character/Role/Common/Data/CameraShake/Camera/NCS_Role_Walking.NCS_Role_Walking_C"; exports.WALKING_CAMERA_SHAKE_CURVE_PATH = "/Game/Aki/Character/Role/Common/Data/CameraShake/Camera/CameraShake_Curve_Walking.CameraShake_Curve_Walking", 1);
LOOK_AT_FORWARD_DISTANCE = 1e3;
RESET_FOCUS_ROTATION_TIME = .2;
MAX_TARGET_HAS_BLOCK_TIME = 1e3;
SHOW_TARGET_VALID_TIME = 100;
BREAK_BLEND_OUT_TIME = .2;
LANDSCAPE_LOD_SCALE_FOV = 80;
CAMER_TARGET_BUFFER_TIME = .25;
MAX_DIAGNOSTIC_OUTPUT_TIME = 5;
VALID_DISGNOSTIC_DISTANCE_SQR = 900;
vehicleWaterFall = 401464757;
hideHeadTag = 1878618325;
MAX_NAN_OUTPUT_TIME = 5;
POINT_SIZE = 20;
LINELEHGTH = 2e3;
LINE_SIZE = 5;
CIRCLE_SEGMENT = 48;
CAMERA_DIRECTION_LENGTH = 500;
CAMERA_DIRECTION_ARROW_SIZE = 2e3;
exports.CLEAN_TARGET_SPEED_THRESHOLD = 70;
class VirtualCamera
{
    constructor()
    {
        this.ArmOffset = Vector_1.Vector.Create();
        this.ArmLength = 0;
        this.MinArmLength = 0;
        this.MaxArmLength = 0;
        this.YawLimitMin = 0;
        this.YawLimitMax = 0;
        this.PitchLimitMin = 0;
        this.PitchLimitMax = 0;
        this.LookDownOffsetZ = 0;
        this.LookUpOffsetZ = 0;
        this.CameraOffset = Vector_1.Vector.Create();
        this.Fov = 0;
        this.EnableDynamicFov = !1;
        this.DynamicFov = 0;
        this.DynamicFovMin = 0;
        this.DynamicFovMax = 0;
        this.DynamicFovParamMin = 0;
        this.DynamicFovParamMax = 0;
        this.DynamicFovLerpSpeed = 0;
        this.ArmLocation = Vector_1.Vector.Create();
        this.ArmRotation = Rotator_1.Rotator.Create();
        this.ZoomModifier = 1;
        this.WorldYawMin = 0;
        this.WorldYawMax = 0;
        this.WorldRollMin = 0;
        this.WorldRollMax = 0;
        this.CameraOffsetFloatUpMin = 0;
        this.CameraOffsetFloatUpMax = 0;
        this.CharAddArmLength = 0;
        this.CharAddZ = 0
    }
    ClearObject()
    {
        return !0
    }
}
exports.VirtualCamera = VirtualCamera;
let FightCameraLogicComponent = FightCameraLogicComponent_1 = class FightCameraLogicComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.cw0 = void 0;
        this.ArmLength = 0;
        this.ArmOffsetX = 0;
        this.ArmOffsetY = 0;
        this.ArmOffsetZ = 0;
        this.MinArmLength = 0;
        this.MaxArmLength = 0;
        this.CameraOffsetX = 0;
        this.CameraOffsetY = 0;
        this.CameraOffsetZ = 0;
        this.Fov = 0;
        this.CameraLocationFadeTime = 0;
        this.CollisionProbeSize = 0;
        this.NearCollisionProbeSize = 0;
        this.CurrentCollisionSize = 0;
        this.CheckCollisionProbeSize = 0;
        this.CheckWidth = 0;
        this.CollisionAdditionalHeightInWater = 0;
        this.DefaultPitchHorizontalOffset = 0;
        this.DefaultPitchVerticalOffset = 0;
        this.DefaultPitchInRangeMin = 0;
        this.DefaultPitchInRangeCenter = 0;
        this.DefaultPitchInRangeMax = 0;
        this.DefaultPitchOutRangeMin = 0;
        this.DefaultPitchOutRangeCenter = 0;
        this.DefaultPitchOutRangeMax = 0;
        this.FloatUpArmLengthMin = 0;
        this.FloatUpArmLengthMax = 0;
        this.CameraOffsetFloatUpArmLengthMin = 0;
        this.CameraOffsetFloatUpArmLengthMax = 0;
        this.CameraOffsetFloatUpMin = 0;
        this.CameraOffsetFloatUpMax = 0;
        this.MaxDistance = 0;
        this.InSpeed = 0;
        this.OutSpeed = 0;
        this.CenterCollisionSize = 0;
        this.CollisionSizePercentage = 0;
        this.SPn = 0;
        this.yPn = 0;
        this.CompleteHideDistance = 0;
        this.StartHidePitch = 0;
        this.CompleteHidePitch = 0;
        this.StartDitherValue = 0;
        this.YawLimitMin = 0;
        this.YawLimitMax = 0;
        this.PitchLimitMin = 0;
        this.PitchLimitMax = 0;
        this.LookDownOffsetZ = 0;
        this.LookUpOffsetZ = 0;
        this.ArmCenterUpSpeedMin = 0;
        this.ArmCenterUpSpeedMax = 0;
        this.ArmCenterUpEdgeMin = 0;
        this.ArmCenterUpEdgeMax = 0;
        this.ArmCenterUpCurve = void 0;
        this.ArmCenterUpInputEnableTime = 0;
        this.ArmCenterUpRollbackEnableTime = 0;
        this.ArmCenterForwardSpeedMin = 0;
        this.ArmCenterForwardSpeedMax = 0;
        this.ArmCenterForwardEdgeMin = 0;
        this.ArmCenterForwardEdgeMax = 0;
        this.ArmCenterForwardCurve = void 0;
        this.ArmCenterForwardInputEnableTime = 0;
        this.ArmCenterForwardRollbackEnableTime = 0;
        this.ArmCenterRightSpeedMin = 0;
        this.ArmCenterRightSpeedMax = 0;
        this.ArmCenterRightEdgeMin = 0;
        this.ArmCenterRightEdgeMax = 0;
        this.ArmCenterRightCurve = void 0;
        this.ArmCenterRightReverseSpeed = 0;
        this.ArmCenterRightReverseRotationEdge = 0;
        this.ArmCenterRightInputEnableTime = 0;
        this.ArmCenterRightRollbackEnableTime = 0;
        this.InitialCameraPitch = 0;
        this.CameraRotateToTargetMinAlpha = 0;
        this.CameraRotateToTargetMaxAlpha = 0;
        this.CameraRotateToTargetCurve = void 0;
        this.IsDisableResetFocus = 0;
        this.AdditionPitchMax = 0;
        this.AdditionPitchMin = 0;
        this.AdditionPitchDeltaHeight = 0;
        this.AdditionPitchCurve = void 0;
        this.WorldYawMin = 0;
        this.WorldYawMax = 0;
        this.WorldRollMin = 0;
        this.WorldRollMax = 0;
        this.CameraZoneMode = 0;
        this.YawZoneSpeedMin = 0;
        this.YawZoneSpeedMax = 0;
        this.YawSoftZoneMin = 0;
        this.YawSoftZoneMax = 0;
        this.YawDeadZoneMin = 0;
        this.YawDeadZoneMax = 0;
        this.YawSoftZoneSpeedRatio = 0;
        this.YawDeadZoneTransToSoftZoneSpeedRatio = 0;
        this.YawTransToForwardSpeedRatio = 0;
        this.YawInputEnableTime = 0;
        this.YawRollbackEnableTime = 0;
        this.PitchInputEnableTime = 0;
        this.PitchRollbackEnableTime = 0;
        this.PitchSoftZoneMin = 0;
        this.PitchSoftZoneMax = 0;
        this.PitchDeadZoneMin = 0;
        this.PitchDeadZoneMax = 0;
        this.PitchBasis = 0;
        this.PitchZoneSpeedMin = 0;
        this.PitchZoneSpeedMax = 0;
        this.CharAddArmLength = 0;
        this.CharAddZ = 0;
        this.EnableDynamicFov = 0;
        this.DynamicFovMin = 0;
        this.DynamicFovMax = 0;
        this.DynamicFovParamMin = 0;
        this.DynamicFovParamMax = 0;
        this.DynamicFovLerpSpeed = 0;
        this.DynamicFovCurve = void 0;
        this.TargetDynamicFov = 0;
        this.VIg = 0;
        this.HIg = .15;
        this.LastFrameCameraArmLocationSocketName = FNameUtil_1.FNameUtil.EMPTY;
        this.CameraArmLocationSocketName = FNameUtil_1.FNameUtil.EMPTY;
        this.EnableFocusOnVehicle = !1;
        this.AttachToVehicle = !1;
        this.BzS = Vector_1.Vector.Create();
        this.kzS = !1;
        this.cPr = !1;
        this.Character = void 0;
        this.CharacterController = void 0;
        this.CharacterEntityHandle = void 0;
        this.CharacterInputComponent = void 0;
        this.mPr = void 0;
        this.CharacterDriveVehicleComponent = void 0;
        this.CharacterMoveEnterState = CharacterUnifiedStateTypes_1.ECharMoveState.Other;
        this.FollowShooterEntityHandle = void 0;
        this.FollowShooterTagComponentInternal = void 0;
        this.IsSpecificLockTarget = !1;
        this.SpecificLockTargetType = 0;
        this._yS = void 0;
        this.TargetEntity = void 0;
        this.dPr = void 0;
        this.TargetSocketName = void 0;
        this.CPr = void 0;
        this.IsFollowing = !0;
        this.IsFixingX = !1;
        this.IsFixingY = !1;
        this.IsFixingZ = !1;
        this.RestoreFollowingOnChangeRole = !1;
        this.ArmLocationFadeElapseTime = -0;
        this.ArmLocationFadeCurve = void 0;
        this.sbS = new UE.VectorDouble(0);
        this.abS = Vector_1.Vector.Create();
        this.VehicleEntityHandle = void 0;
        this.VehicleActorComponent = void 0;
        this.VehicleMoveComponent = void 0;
        this.VehicleInputComponent = void 0;
        this.VehicleAnimationComponent = void 0;
        this.BaseVehiclePerformComponent = void 0;
        this.GongduolaPerformComponent = void 0;
        this.PlayerRotator = Rotator_1.Rotator.Create();
        this.PlayerLocation = Vector_1.Vector.Create();
        this.PlayerLocationForDither = Vector_1.Vector.Create();
        this.LastFramePlayerLocation = Vector_1.Vector.Create();
        this.PlayerVelocity = Vector_1.Vector.Create();
        this.TargetLocation = Vector_1.Vector.Create();
        this.PlayerVehicleDeltaLocation = Vector_1.Vector.Create();
        this.PlayerMoveVector = Vector_1.Vector.Create();
        this.TempArmLength = 0;
        this.TmpArmLocation = Vector_1.Vector.Create();
        this.gPr = !1;
        this.fPr = -0;
        this.Fading = !1;
        this.EUo = !1;
        this.pPr = !1;
        this.vPr = !1;
        this.MPr = !1;
        this.FadeDuration = -0;
        this.MUo = void 0;
        this.IsUniqueFade = !1;
        this.vUo = -0;
        this.gug = -0;
        this.Cug = -0;
        this.pug = !1;
        this.vug = !1;
        this.CurrentCamera = new VirtualCamera;
        this.CameraLocation = Vector_1.Vector.Create();
        this.CameraForward = Vector_1.Vector.Create();
        this.LastCamera = new VirtualCamera;
        this.DesiredCamera = new VirtualCamera;
        this.DebugDesiredCameraProps = new Map;
        this.DebugCurrentCameraProps = new Map;
        this.DebugLogicComponentsProps = new Map;
        this.DebugControllersProps = new Map;
        this.DebugControllerModifications = new Map;
        this.DebugCameraPropsRaw = void 0;
        this.CameraConfigController = new CameraConfigController_1.CameraConfigController(this);
        this.CameraFocusController = new CameraFocusController_1.CameraFocusController(this);
        this.CameraInputController = new CameraInputController_1.CameraInputController(this);
        this.CameraGravityController = new CameraGravityController_1.CameraGravityController(this);
        this.CameraModifyController = new CameraModifyController_1.CameraModifyController(this);
        this.CameraAdjustController = new CameraAdjustController_1.CameraAdjustController(this);
        this.CameraSidestepController = new CameraSidestepController_1.CameraSidestepController(this);
        this.CameraAutoController = new CameraAutoController_1.CameraAutoController(this);
        this.CameraGuideController = new CameraGuideController_1.CameraGuideController(this);
        this.CameraRunningController = new CameraExploreController_1.CameraExploreController(this);
        this.CameraRotatorController = new CameraRotatorController_1.CameraRotatorController(this);
        this.CameraDialogueController = new CameraDialogueController_1.CameraDialogueController(this);
        this.CameraFixedController = new CameraFixedController_1.CameraFixedController(this);
        this.CameraClimbController = new CameraClimbController_1.CameraClimbController(this);
        this.CameraHookController = new CameraHookController_1.CameraHookController(this);
        this.CameraSplineMoveController = new CameraSplineMoveController_1.CameraSplineMoveController(this);
        this.CameraSpecialGameplayController = new CameraSpecialGameplayController_1.CameraSpecialGameplayController(this);
        this.CameraDiveController = new CameraDiveController_1.CameraDiveController(this);
        this.EPr = [this.CameraConfigController;
this.CameraGravityController;
this.CameraModifyController;
this.CameraInputController;
this.CameraFocusController;
this.CameraHookController;
this.CameraDialogueController;
this.CameraFixedController;
this.CameraGuideController;
this.CameraAdjustController;
this.CameraSidestepController;
this.CameraAutoController;
this.CameraRunningController;
this.CameraClimbController;
this.CameraSplineMoveController;
this.CameraRotatorController;
this.CameraSpecialGameplayController;
this.CameraDiveController];
        this.Nl1 = [this.CameraConfigController];
        this.Vl1 = [this.CameraGravityController;
this.CameraModifyController;
this.CameraInputController;
this.CameraFocusController;
this.CameraHookController;
this.CameraDialogueController;
this.CameraFixedController;
this.CameraGuideController;
this.CameraAdjustController;
this.CameraSidestepController;
this.CameraAutoController;
this.CameraRunningController;
this.CameraClimbController;
this.CameraSplineMoveController;
this.CameraRotatorController;
this.CameraSpecialGameplayController;
this.CameraDiveController];
        this.CameraRotation = Rotator_1.Rotator.Create();
        this.IsModifiedArmLocation = !1;
        this.IsModifiedArmLength = !1;
        this.IsModifiedArmOffset = !1;
        this.IsModifiedZoomModifier = !1;
        this.IsModifiedArmRotationYaw = !1;
        this.IsModifiedArmRotationPitch = !1;
        this.IsModifiedArmRotationRoll = !1;
        this.IsModifiedCameraOffset = !1;
        this.IsModifiedFov = !1;
        this.g_v = 0;
        this.SPr = 0;
        this.ele = void 0;
        this.yPr = Vector_1.Vector.Create();
        this.k7a = Vector_1.Vector.Create();
        this.N7a = Vector_1.Vector.Create();
        this.F7a = Quat_1.Quat.Create();
        this.V7a = Quat_1.Quat.Create();
        this.M1h = Vector_1.Vector.Create();
        this.TempVector = Vector_1.Vector.Create();
        this.TempVector2 = Vector_1.Vector.Create();
        this.TempVector3 = Vector_1.Vector.Create();
        this.TempVector4 = Vector_1.Vector.Create();
        this.TempRotator = Rotator_1.Rotator.Create();
        this.TempQuat = Quat_1.Quat.Create();
        this.TempQuat2 = Quat_1.Quat.Create();
        this.TempQuat3 = Quat_1.Quat.Create();
        this.TempQuatInverse = Quat_1.Quat.Create();
        this.TempDesireLocation = Vector_1.Vector.Create();
        this.IPr = !0;
        this.Initialized = !1;
        this.CameraConfig = void 0;
        this.DefaultConfigs = new Map;
        this.DefaultCurveConfigs = new Map;
        this.$ = new Map;
        this.C1e = new Map;
        this.VehicleConfigs = new Map;
        this.VehicleCurveConfigs = new Map;
        this.thm = new Map;
        this.ihm = new Map;
        this.CameraCollision = void 0;
        this.CameraRotationZone = void 0;
        this.CameraTransformBuffer = void 0;
        this.SettlementCamera = void 0;
        this.QZh = void 0;
        this.KZh = void 0;
        this.zzc = !1;
        this.Jzc = void 0;
        this.Zzc = void 0;
        this.pYi = void 0;
        this.CurrentArmCenterForwardEdgeMin = 0;
        this.CurrentArmCenterForwardEdgeMax = 0;
        this.CurrentArmCenterRightEdgeMin = 0;
        this.CurrentArmCenterRightEdgeMax = 0;
        this.CurrentArmCenterUpEdgeMin = 0;
        this.CurrentArmCenterUpEdgeMax = 0;
        this.pTn = 0;
        this.vTn = 0;
        this.yP_ = 0;
        this.SP_ = 0;
        this.EnableVehicleWaterFallCamera = !1;
        this.LastFrameAttachToVehicle = !1;
        this.TPr = 0;
        this.dW1 = MAX_NAN_OUTPUT_TIME;
        this.GravityMode = 2;
        this.GravityDirect = Vector_1.Vector.Create(0, 0, -1);
        this.GravityUp = Vector_1.Vector.Create(0, 0, 1);
        this.GravityQuat = Quat_1.Quat.Create();
        this.GravityInverseQuat = Quat_1.Quat.Create();
        this.CameraRotationInGravity = Rotator_1.Rotator.Create();
        this.PlayerLocationInGravity = Vector_1.Vector.Create();
        this.PlayerRotatorInGravity = Rotator_1.Rotator.Create();
        this.CacheTargetGravity = Vector_1.Vector.Create(0, 0, -1);
        this.feu = !0;
        this.geu = new Map;
        this.Ceu = !1;
        this.peu = 0;
        this.veu = 0;
        this.zYC = new Map;
        this.JYC = [];
        this.NeedValueCheckPairKeySet = new Set;
        this.zQu = 1;
        this.LPr = !1;
        this.DPr = Vector_1.Vector.Create(0, 0, 0);
        this.RPr = Rotator_1.Rotator.Create(0, 0, 0);
        this.fii = (0, puerts_1.$ref)(void 0);
        this.UPr = (0, puerts_1.$ref)(0);
        this.APr = (0, puerts_1.$ref)(0);
        this.H6_ = CAMER_TARGET_BUFFER_TIME;
        this.$6_ = 0;
        this.W6_ = !1;
        this.PPr = (t, i) =>
        {
            ModelManager_1.ModelManager.CreatureModel.GetEntityById(t.Id) === this.CharacterEntityHandle && (this.CharacterController = i)
        };
        this.xPr = (t, i) =>
        {
            ModelManager_1.ModelManager.CreatureModel.GetEntityById(t.Id) === this.CharacterEntityHandle && (this.CharacterController = void 0)
        };
        this.Wzm = t =>
        {
            this.SetFollowShooter(t)
        };
        this.Qzm = () =>
        {
            this.SetFollowShooter(void 0)
        };
        this.MEu = (t, i) =>
        {
            TimerSystem_1.TimerSystem.Next(() =>
            {
                this.zQu = ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation
            })
        };
        this.cae = Vector_1.Vector.Create();
        this.wPr = Vector_1.Vector.Create();
        this.Ilt = t =>
        {
            t?.KeepCameraRelativeRotation || this.ResetInitialCameraRotation()
        };
        this.nye = () =>
        {
            ModelManager_1.ModelManager.SeamlessTravelModel.IsSeamlessTravel || (this.ResetFightCameraLogic(!1); this.ResetInitialCameraRotation())
        };
        this.BPr = (t, i) =>
        {
            i !== this.CameraModel?.CameraName || t || this.ResetFightCameraLogic(!1)
        };
        this.xJd = (t; i = void 0; s = !0) =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "Adjust相机恢复", ["cameraName";
this.CameraModel.CameraName]);
            this.CameraConfigController.DisableHookConfig(t), RenderUtil_1.RenderUtil.EnableVelocityScreenSizeCull();
            this.ExitCameraSpline();
            this.ExitDepthOfField();
            this.ExitZoneFollowCamera();
            this.ExitLockTargetCamera();
            this.UnlockCameraCollision(1);
            this.UnlockCameraNpcDither(1);
            this.CameraModel.SetHidePlayer(!1);
            this.CameraModel.SequenceCamera.PlayerComponent.SetPlayCameraSequenceEnabled(!0);
            this.CameraModel.SceneCamera.PlayerComponent.ExitFixSceneSubCamera(i, s), ControllerHolder_1.ControllerHolder.CameraNearClipController.ClearLevelEventAdjustPlayerCameraNearClip(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetCameraAimVisible, !1, 0, void 0; this.CameraModel.CameraName), ModelManager_1.ModelManager.InteractionModel.RecoverInteractFromLock(), ControllerHolder_1.ControllerHolder.CameraController.SetHideHeadEnable(!1, 0; this.CameraModel.CameraName);
            this.SetCameraGravityMode(2)
        };
        this.M6l = t =>
        {
            t.IsRolePassenger(!0) && t.VehicleEntity?.Valid && (this.VehicleEntityHandle = ModelManager_1.ModelManager.CharacterModel.GetHandle(t.VehicleEntity.Id); this.VehicleActorComponent = t.VehicleEntity.GetComponent(259); this.VehicleMoveComponent = t.VehicleEntity.GetComponent(261); this.VehicleInputComponent = t.VehicleEntity.GetComponent(266); this.VehicleAnimationComponent = t.VehicleEntity.GetComponent(260); this.BaseVehiclePerformComponent = t.VehicleEntity.GetComponent(258); this.GongduolaPerformComponent = t.VehicleEntity.GetComponent(273); this.CameraRotationZone.SetVehicle(this.VehicleEntityHandle))
        };
        this.E6l = t =>
        {
            t.IsRolePassenger(!0) && (this.VehicleEntityHandle = void 0; this.VehicleActorComponent = void 0; this.VehicleMoveComponent = void 0; this.VehicleInputComponent = void 0; this.VehicleAnimationComponent = void 0; this.BaseVehiclePerformComponent = void 0; this.GongduolaPerformComponent = void 0; this.PlayerVehicleDeltaLocation.Reset(); this.CameraRotationZone.SetVehicle(void 0))
        };
        this.sa1 = t =>
        {
            t.IsRolePassenger(!0) && t.VehicleEntity?.Valid && (this.VehicleActorComponent?.Valid && this.VehicleAnimationComponent?.Valid ? (this.GetPlayerLocation(this.TempVector2); this.VehicleAnimationComponent.GetCameraPosition(this.TempVector3); this.TempVector2.Subtraction(this.TempVector3; this.PlayerVehicleDeltaLocation), (this.VehicleAnimationComponent.HasModelBuffer() ? (this.TempQuat.DeepCopy(this.VehicleAnimationComponent.GetMeshTransform().GetRotation()); this.TempQuat) : this.VehicleActorComponent.ActorQuatProxy).Inverse(this.TempQuat); this.TempQuat.RotateVector(this.PlayerVehicleDeltaLocation; this.PlayerVehicleDeltaLocation)) : this.PlayerVehicleDeltaLocation.Reset())
        };
        this.hUe = (t, i) =>
        {
            this.CharacterMoveEnterState = i, TimerSystem_1.TimerSystem.Next(t =>
            {
                this.CharacterMoveEnterState = CharacterUnifiedStateTypes_1.ECharMoveState.Other
            })
        };
        this.Udc = (t, i) =>
        {
            this.Ddc()
        };
        this.UWi = (t, i) =>
        {
            t !== vehicleWaterFall || this.EnableVehicleWaterFallCamera || this.W6_ || (this.W6_ = !0; this.$6_ = 0)
        };
        this.aZc = (t, i) =>
        {
            this.CameraModel.SetHideHeadEnabled(i, 1)
        }
    }
    get CameraModel()
    {
        return this.cw0
    }
    get StartHideDistance()
    {
        return this.SPn
    }
    set StartHideDistance(t)
    {
        this.SPn = t;
        this.yPn = t * t
    }
    get StartHideDistanceSquared()
    {
        return this.yPn
    }
    get IsTargetLocationValid()
    {
        return !this.TargetLocation.ContainsNaN()
    }
    SetSuppressClearRoll(t)
    {
        this.g_v |= t
    }
    ClearSuppressClearRoll(t)
    {
        this.g_v &= ~t
    }
    get ShouldClearRoll()
    {
        return 0 === this.g_v
    }
    get CameraActor()
    {
        return this.ele.CameraActor
    }
    get FinalCameraDistance()
    {
        return this.TPr
    }
    GetArmLengthWithSetting(t)
    {
        return MathUtils_1.MathUtils.Lerp(t.ArmLength, t.MaxArmLength; this.CameraModel.CameraSettingArmLengthPercentage)
    }
    GetArmLengthWithSettingAndZoom(t; i = !0)
    {
        var s = this.GetArmLengthWithSetting(t) * t.ZoomModifier;
        return i ? MathUtils_1.MathUtils.Clamp(s, t.MinArmLength, t.MaxArmLength) : s
    }
    static TArrayToArray(i)
    {
        if (!i) return [];
        var s = [];
        h = i.Num();
        for (let t = 0; t < h; t++) s.push(i.Get(t));
        return s
    }
    static TMapToMap(i)
    {
        if (!(i.Num() < 0))
        {
            var s = new Map;
            for (let t = 0; t < i.Num(); t++)
            {
                var h = i.GetKey(t);
                s.set(h; i.Get(h))
            }
            return s
        }
    }
    static TMapListToMap(t)
    {
        if (0 !== t.length)
        {
            var i = new Map;
            for (const h of t)
                for (let t = 0; t < h.Num(); t++)
                {
                    var s = h.GetKey(t);
                    i.set(s; h.Get(s))
                }
            return i
        }
    }
    static TMapToCurveMap(i)
    {
        if (!(i.Num() < 0))
        {
            var s = new Map;
            for (let t = 0; t < i.Num(); t++)
            {
                var h = i.GetKey(t);
                s.set(h, CurveUtils_1.CurveUtils.CreateCurveByStruct(i.Get(h)))
            }
            return s
        }
    }
    static TMapListToCurveMap(t)
    {
        if (0 !== t.length)
        {
            var i = new Map;
            for (const h of t)
                for (let t = 0; t < h.Num(); t++)
                {
                    var s = h.GetKey(t);
                    i.set(s, CurveUtils_1.CurveUtils.CreateCurveByStruct(h.Get(s)))
                }
            return i
        }
    }
    SetConfigMap(t, i)
    {
        this.$.set(t, i)
    }
    SetCurveConfigMap(t, i)
    {
        this.C1e.set(t, i)
    }
    SetVehicleConfigMap(t, i)
    {
        this.thm.set(t, i)
    }
    SetVehicleCurveConfigMap(t, i)
    {
        this.ihm.set(t, i)
    }
    ZYC()
    {
        this.zYC.clear();
        this.JYC.length = 0;
        var t = (t, i; s = !0) =>
        {
            this.zYC.has(t) || this.zYC.has(i) || this.JYC.push([t, i]);
            this.zYC.set(t, i);
            this.zYC.set(i, t), s && this.NeedValueCheckPairKeySet.add(t)
        };
        t(2, 3), t(24, 25), t(88, 89), t(90, 91), t(41, 40), t(42, 43), t(33, 34), t(45, 46), t(60, 61), t(118, 119), t(20, 21), t(22, 23), t(26, 27), t(28, 29), t(47, 48), t(49, 50), t(53, 54), t(57, 58), t(66, 67), t(68, 69), t(71, 72), t(81, 82), t(83, 84), t(86, 87), t(103, 104), t(105, 106)
    }
    f1e(t, i)
    {
        this[t] = i
    }
    p1e(t, i)
    {
        this[t] = i
    }
    SetConfigs(t, i, s, h, e, a, r, o)
    {
        if (!o && FNameUtil_1.FNameUtil.IsEmpty(a) && 1 !== r || (this.CameraArmLocationSocketName = a), t)
        {
            for (var [n, l] of t)
            {
                n = this.$.get(n);
                this.f1e(n, l)
            }
            this.ezC(t, e);
            for (var [_, C] of this.$) void 0 === this[C] && (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 58, "CameraDefault缺少配置", ["tagName", e], ["key", _], ["value", C]); this.f1e(C, 1));
            (0 <= this.ArmCenterForwardEdgeMin || 0 <= this.ArmCenterRightEdgeMin || 0 <= this.ArmCenterUpEdgeMin || this.ArmCenterForwardEdgeMax <= 0 || this.ArmCenterRightEdgeMax <= 0 || this.ArmCenterUpEdgeMax <= 0) && Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 58, "CameraDefault配置上下界有误", ["tagName", e], ["ForwardMin";
this.ArmCenterForwardEdgeMin], ["RightMin";
this.ArmCenterRightEdgeMin], ["UpMin";
this.ArmCenterUpEdgeMin], ["ForwardMax";
this.ArmCenterForwardEdgeMax], ["RightMax";
this.ArmCenterRightEdgeMax], ["UpMax";
this.ArmCenterUpEdgeMax])
        }
        if (i)
        {
            for (var [m, c] of i)
            {
                m = this.C1e.get(m);
                this.p1e(m, c)
            }
            for (var [d, p] of this.C1e) void 0 === this[p] && (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 58, "CameraDefault缺少曲线配置", ["tagName", e], ["key", d], ["value", p]); this.p1e(p, CurveUtils_1.CurveUtils.CreateCurve(0)))
        }
        if (s)
            for (var [g, v] of s)
            {
                g = this.thm.get(g);
                this.f1e(g, v)
            }
        if (h)
            for (var [M, u] of h)
            {
                M = this.ihm.get(M);
                this.p1e(M, u)
            }
    }
    ResetDefaultConfig()
    {
        this.SetConfigs(this.DefaultConfigs; this.DefaultCurveConfigs; this.VehicleConfigs; this.VehicleCurveConfigs, "DefaultConfig"; this.CameraConfigController.GetDefaultConfig().CameraArmLocationSocketName; this.CameraConfigController.GetDefaultConfig().CameraArmLocationSocketOverrideType, !0)
    }
    ApplyConfig()
    {
        this.DesiredCamera.ArmLength = this.ArmLength;
        this.DesiredCamera.MinArmLength = this.MinArmLength;
        this.DesiredCamera.MaxArmLength = this.MaxArmLength;
        this.DesiredCamera.YawLimitMin = this.YawLimitMin;
        this.DesiredCamera.YawLimitMax = this.YawLimitMax;
        this.DesiredCamera.PitchLimitMin = CameraUtility_1.CameraUtility.GetValidPitchAngle(this.PitchLimitMin, !0);
        this.DesiredCamera.PitchLimitMax = CameraUtility_1.CameraUtility.GetValidPitchAngle(this.PitchLimitMax, !1);
        this.DesiredCamera.LookDownOffsetZ = this.LookDownOffsetZ;
        this.DesiredCamera.LookUpOffsetZ = this.LookUpOffsetZ;
        this.DesiredCamera.CameraOffset.X = this.CameraOffsetX;
        this.DesiredCamera.CameraOffset.Y = this.CameraOffsetY;
        this.DesiredCamera.CameraOffset.Z = this.CameraOffsetZ;
        this.DesiredCamera.ArmOffset.X = this.ArmOffsetX;
        this.DesiredCamera.ArmOffset.Y = this.ArmOffsetY;
        this.DesiredCamera.ArmOffset.Z = this.ArmOffsetZ;
        this.DesiredCamera.Fov = this.Fov;
        this.DesiredCamera.EnableDynamicFov = 0 < this.EnableDynamicFov;
        this.DesiredCamera.DynamicFovMin = this.DynamicFovMin;
        this.DesiredCamera.DynamicFovMax = this.DynamicFovMax;
        this.DesiredCamera.DynamicFovParamMin = this.DynamicFovParamMin;
        this.DesiredCamera.DynamicFovParamMax = this.DynamicFovParamMax;
        this.DesiredCamera.DynamicFovLerpSpeed = this.DynamicFovLerpSpeed;
        this.DesiredCamera.WorldYawMin = this.WorldYawMin;
        this.DesiredCamera.WorldYawMax = this.WorldYawMax;
        this.DesiredCamera.WorldRollMin = this.WorldRollMin;
        this.DesiredCamera.WorldRollMax = this.WorldRollMax;
        this.DesiredCamera.CameraOffsetFloatUpMin = this.CameraOffsetFloatUpMin;
        this.DesiredCamera.CameraOffsetFloatUpMax = this.CameraOffsetFloatUpMax;
        this.DesiredCamera.CharAddArmLength = this.CharAddArmLength;
        this.DesiredCamera.CharAddZ = this.CharAddZ;
        this.Initialized || (this.CopyVirtualCamera(this.CurrentCamera; this.DesiredCamera); this.Initialized = !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UpdateCameraInfo; this.CharacterEntityHandle.Id; this.CameraModel.CameraName)
    }
    OnCreate(t)
    {
        return t ? (this.cw0 = t, !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 58, "Invalid CameraModelInstance on Create FightCameraLogicComponent"), !1)
    }
    OnInit()
    {
        return this.SetConfigMap(1, "ArmLength");
        this.SetConfigMap(2, "MinArmLength");
        this.SetConfigMap(3, "MaxArmLength");
        this.SetConfigMap(6, "CameraOffsetX");
        this.SetConfigMap(7, "CameraOffsetY");
        this.SetConfigMap(8, "CameraOffsetZ");
        this.SetConfigMap(62, "ArmOffsetX");
        this.SetConfigMap(63, "ArmOffsetY");
        this.SetConfigMap(64, "ArmOffsetZ");
        this.SetConfigMap(5, "Fov");
        this.SetConfigMap(35, "MaxDistance");
        this.SetConfigMap(36, "InSpeed");
        this.SetConfigMap(37, "OutSpeed");
        this.SetConfigMap(39, "CenterCollisionSize");
        this.SetConfigMap(38, "CollisionSizePercentage");
        this.SetConfigMap(9, "CameraLocationFadeTime");
        this.SetConfigMap(11, "CollisionProbeSize");
        this.SetConfigMap(32, "NearCollisionProbeSize");
        this.SetConfigMap(30, "CheckCollisionProbeSize");
        this.SetConfigMap(31, "CheckWidth");
        this.SetConfigMap(10, "CollisionAdditionalHeightInWater");
        this.SetConfigMap(12, "DefaultPitchHorizontalOffset");
        this.SetConfigMap(13, "DefaultPitchVerticalOffset");
        this.SetConfigMap(14, "DefaultPitchInRangeMin");
        this.SetConfigMap(15, "DefaultPitchInRangeCenter");
        this.SetConfigMap(16, "DefaultPitchInRangeMax");
        this.SetConfigMap(17, "DefaultPitchOutRangeMin");
        this.SetConfigMap(18, "DefaultPitchOutRangeCenter");
        this.SetConfigMap(19, "DefaultPitchOutRangeMax");
        this.SetConfigMap(24, "FloatUpArmLengthMin");
        this.SetConfigMap(25, "FloatUpArmLengthMax");
        this.SetConfigMap(88, "CameraOffsetFloatUpArmLengthMin");
        this.SetConfigMap(89, "CameraOffsetFloatUpArmLengthMax");
        this.SetConfigMap(90, "CameraOffsetFloatUpMin");
        this.SetConfigMap(91, "CameraOffsetFloatUpMax");
        this.SetConfigMap(40, "StartHideDistance");
        this.SetConfigMap(41, "CompleteHideDistance");
        this.SetConfigMap(42, "StartHidePitch");
        this.SetConfigMap(43, "CompleteHidePitch");
        this.SetConfigMap(44, "StartDitherValue");
        this.SetConfigMap(33, "YawLimitMin");
        this.SetConfigMap(34, "YawLimitMax");
        this.SetConfigMap(45, "PitchLimitMin");
        this.SetConfigMap(46, "PitchLimitMax");
        this.SetConfigMap(115, "IsFixingY");
        this.SetConfigMap(116, "IsFixingZ");
        this.SetConfigMap(117, "IsFixingX");
        this.SetConfigMap(20, "ArmCenterUpSpeedMin");
        this.SetConfigMap(21, "ArmCenterUpSpeedMax");
        this.SetConfigMap(22, "ArmCenterUpEdgeMin");
        this.SetConfigMap(23, "ArmCenterUpEdgeMax");
        this.SetConfigMap(109, "ArmCenterUpInputEnableTime");
        this.SetConfigMap(110, "ArmCenterUpRollbackEnableTime");
        this.SetCurveConfigMap(23, "ArmCenterUpCurve");
        this.SetConfigMap(26, "ArmCenterForwardSpeedMin");
        this.SetConfigMap(27, "ArmCenterForwardSpeedMax");
        this.SetConfigMap(28, "ArmCenterForwardEdgeMin");
        this.SetConfigMap(29, "ArmCenterForwardEdgeMax");
        this.SetConfigMap(111, "ArmCenterForwardInputEnableTime");
        this.SetConfigMap(112, "ArmCenterForwardRollbackEnableTime");
        this.SetCurveConfigMap(29, "ArmCenterForwardCurve");
        this.SetConfigMap(47, "ArmCenterRightSpeedMin");
        this.SetConfigMap(48, "ArmCenterRightSpeedMax");
        this.SetConfigMap(49, "ArmCenterRightEdgeMin");
        this.SetConfigMap(50, "ArmCenterRightEdgeMax");
        this.SetCurveConfigMap(50, "ArmCenterRightCurve");
        this.SetConfigMap(111, "ArmCenterRightInputEnableTime");
        this.SetConfigMap(112, "ArmCenterRightRollbackEnableTime");
        this.SetConfigMap(75, "ArmCenterRightReverseSpeed");
        this.SetConfigMap(76, "ArmCenterRightReverseRotationEdge");
        this.SetConfigMap(51, "LookDownOffsetZ");
        this.SetConfigMap(52, "LookUpOffsetZ");
        this.SetConfigMap(54, "CameraRotateToTargetMaxAlpha");
        this.SetConfigMap(53, "CameraRotateToTargetMinAlpha");
        this.SetCurveConfigMap(55, "CameraRotateToTargetCurve");
        this.SetConfigMap(56, "IsDisableResetFocus");
        this.SetConfigMap(57, "AdditionPitchMin");
        this.SetConfigMap(58, "AdditionPitchMax");
        this.SetConfigMap(59, "AdditionPitchDeltaHeight");
        this.SetCurveConfigMap(59, "AdditionPitchCurve");
        this.SetConfigMap(60, "WorldYawMin");
        this.SetConfigMap(61, "WorldYawMax");
        this.SetConfigMap(118, "WorldRollMin");
        this.SetConfigMap(119, "WorldRollMax");
        this.SetConfigMap(70, "CameraZoneMode");
        this.SetConfigMap(66, "YawSoftZoneMin");
        this.SetConfigMap(67, "YawSoftZoneMax");
        this.SetConfigMap(68, "YawDeadZoneMin");
        this.SetConfigMap(69, "YawDeadZoneMax");
        this.SetConfigMap(71, "YawZoneSpeedMin");
        this.SetConfigMap(72, "YawZoneSpeedMax");
        this.SetConfigMap(108, "YawSoftZoneSpeedRatio");
        this.SetConfigMap(73, "YawDeadZoneTransToSoftZoneSpeedRatio");
        this.SetConfigMap(74, "YawTransToForwardSpeedRatio");
        this.SetConfigMap(77, "YawInputEnableTime");
        this.SetConfigMap(78, "YawRollbackEnableTime");
        this.SetConfigMap(79, "PitchInputEnableTime");
        this.SetConfigMap(80, "PitchRollbackEnableTime");
        this.SetConfigMap(81, "PitchSoftZoneMin");
        this.SetConfigMap(82, "PitchSoftZoneMax");
        this.SetConfigMap(83, "PitchDeadZoneMin");
        this.SetConfigMap(84, "PitchDeadZoneMax");
        this.SetConfigMap(85, "PitchBasis");
        this.SetConfigMap(86, "PitchZoneSpeedMin");
        this.SetConfigMap(87, "PitchZoneSpeedMax");
        this.SetConfigMap(92, "CharAddArmLength");
        this.SetConfigMap(93, "CharAddZ");
        this.SetConfigMap(102, "EnableDynamicFov");
        this.SetConfigMap(103, "DynamicFovMin");
        this.SetConfigMap(104, "DynamicFovMax");
        this.SetConfigMap(105, "DynamicFovParamMin");
        this.SetConfigMap(106, "DynamicFovParamMax");
        this.SetConfigMap(107, "DynamicFovLerpSpeed");
        this.SetCurveConfigMap(104, "DynamicFovCurve");
        this.SetVehicleConfigMap(1, "EnableFocusOnVehicle");
        this.SetVehicleConfigMap(2, "AttachToVehicle");
        this.ZYC();
        this.InitialCameraPitch = CommonParamById_1.configCommonParamById.GetFloatConfig("InitialCameraPitch");
        this.CameraCollision = new CameraCollision_1.CameraCollision;
        this.CameraCollision.Init(this);
        this.CameraRotationZone = new CameraRotationZone_1.CameraRotationZone;
        this.CameraRotationZone.Init(this);
        this.SettlementCamera = new SettlementCamera_1.SettlementCamera;
        this.SettlementCamera.Init(this);
        this.CameraTransformBuffer = new CameraTransformBuffer_1.CameraTransformBuffer;
        this.CameraTransformBuffer.Init(this);
        this.AddUnResetProperty("LastCamera", "DesiredCamera", "CameraConfigController", "CameraGravityController", "CameraFocusController", "CameraInputController", "CameraModifyController", "CameraAdjustController", "CameraSidestepController", "CameraAutoController", "CameraGuideController", "CameraRunningController", "CameraRotatorController", "CameraDialogueController", "CameraFixedController", "CameraClimbController", "CameraHookController", "CameraSplineMoveController", "CameraDiveController", "CameraCollision", "CameraRotationZone", "SettlementCamera", "CameraTransformBuffer"), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle; this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle; this.E6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAfterAttachVehicle; this.sa1), !0
    }
    LoadConfig()
    {
        this.ele = this.Entity.GetComponent(4);
        var t = Info_1.Info.IsMobileInputModel() || CloudGameManager_1.CloudGameManager.IsCloudGame ? MOBILE_CONFIG_PATH : CONFIG_PATH;
        ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.BP_FightCameraConfig_C; t =>
        {
            this.CameraConfig = t;
            this.DefaultConfigs = FightCameraLogicComponent_1.TMapToMap(t.基础);
            this.DefaultCurveConfigs = FightCameraLogicComponent_1.TMapToCurveMap(t.基础曲线配置);
            this.VehicleConfigs = FightCameraLogicComponent_1.TMapToMap(t.载具镜头);
            this.VehicleCurveConfigs = FightCameraLogicComponent_1.TMapToCurveMap(t.载具镜头曲线配置);
            this.CameraFocusController.SetDefaultConfigs(t.锁定镜头, t.锁定镜头曲线配置);
            this.CameraInputController.SetDefaultConfigs(t.镜头输入, t.镜头输入曲线配置);
            this.CameraModifyController.SetDefaultConfigs(t.Modify镜头, t.Modify镜头曲线配置);
            this.CameraAdjustController.SetDefaultConfigs(t.技能修正, t.技能修正曲线配置);
            this.CameraSidestepController.SetDefaultConfigs(t.移动自动镜头, t.移动自动镜头曲线配置);
            this.CameraAutoController.SetDefaultConfigs(t.自动镜头, t.自动镜头曲线配置);
            this.CameraGuideController.SetDefaultConfigs(t.引导镜头, t.引导镜头曲线配置);
            this.CameraRunningController.SetDefaultConfigs(t.跑图镜头, t.跑图镜头曲线配置);
            this.CameraDialogueController.SetDefaultConfigs(t.对话镜头, t.对话镜头曲线配置);
            this.CameraFixedController.SetDefaultConfigs(t.对话镜头, t.对话镜头曲线配置);
            this.CameraClimbController.SetDefaultConfigs(t.攀爬镜头, t.攀爬镜头曲线配置);
            this.CameraDiveController.SetDefaultConfigs(t.潜水镜头, t.潜水镜头曲线配置);
            this.CameraCollision?.SetCameraConfig(t.基础.Get(11), t.基础.Get(65));
            this.CameraGravityController.SetDefaultConfigs(t.镜头重力, t.镜头重力曲线配置)
        })
    }
    ApplyCameraModify(t, i, s, h, e, a; r = BREAK_BLEND_OUT_TIME; o = void 0; n = void 0; l = void 0; _ = ""; C = void 0)
    {
        return this.CameraModifyController.ApplyCameraModify(t, i, s, h, r, e, a, o, n, l, _, C)
    }
    StopCameraModify(t, i)
    {
        this.CameraModifyController.StopCameraModify(t, i)
    }
    ForceStopModify(t)
    {
        this.CameraModifyController.ForceStopModify(t)
    }
    HasCameraModify()
    {
        return this.CameraModifyController.IsModified
    }
    GetCameraModifyInstance()
    {
        return this.CameraModifyController.ModifyInstance
    }
    ApplyCameraGuide(t, i, s, h, e, a, r; o = !1; n = !1; l = 0; _ = !1, C; m = !1)
    {
        this.CameraGuideController.ApplyCameraGuide(t, i, s, h, e, a, r, o, n, l, _, C, m)
    }
    CameraGuideFinishStaying()
    {
        this.CameraGuideController.CameraGuideFinishStaying()
    }
    ApplyCameraHook(t; i = void 0)
    {
        this.CameraHookController.ApplyCameraHook(t, i)
    }
    ExitCameraHook(t = !0)
    {
        this.CameraHookController.ExitCameraHook(t)
    }
    ExitCameraGuide()
    {
        this.CameraGuideController.ExitCameraGuide()
    }
    ExitCameraGuideAtOnce()
    {
        this.CameraGuideController.ExitCameraGuideAtOnce()
    }
    ApplyDepthOfField(t, i, s, h)
    {
        var e = this.CameraActor?.CameraComponent?.PostProcessSettings;
        e && (void 0 !== t && (e.bOverride_DepthOfFieldFstop = !0; e.DepthOfFieldFstop = t), void 0 !== i ? (e.bOverride_DepthOfFieldFocalDistance = !0; e.DepthOfFieldFocalDistance = i) : (e.bOverride_DepthOfFieldFocalDistance = !0; this.LPr = !0), void 0 !== s && (e.bOverride_DepthOfFieldDepthBlurAmount = !0; e.DepthOfFieldDepthBlurAmount = s), void 0 !== h) && (e.bOverride_DepthOfFieldDepthBlurRadius = !0; e.DepthOfFieldDepthBlurRadius = h)
    }
    ApplyRadialBlur(t, i, s, h, e, a)
    {
        var r = this.CameraActor?.CameraComponent?.PostProcessSettings;
        r && (void 0 !== t ? (r.bOverride_KuroRadialBlurIntensity = !0; r.KuroRadialBlurIntensity = t) : r.bOverride_KuroRadialBlurIntensity = !1, void 0 !== i ? (r.bOverride_KuroRadialBlurCenter = !0; r.KuroRadialBlurCenter = i) : r.bOverride_KuroRadialBlurCenter = !1, void 0 !== s ? (r.bOverride_KuroRadialBlurRadius = !0; r.KuroRadialBlurRadius = s) : r.bOverride_KuroRadialBlurRadius = !1, void 0 !== h ? (r.bOverride_KuroRadialBlurHardness = !0; r.KuroRadialBlurHardness = h) : r.bOverride_KuroRadialBlurHardness = !1, void 0 !== e ? (r.bOverride_KuroRadialBlurPassNumber = !0; r.KuroRadialBlurPassNumber = e) : r.bOverride_KuroRadialBlurPassNumber = !1, void 0 !== a ? (r.bOverride_KuroRadialBlurSampleNumber = !0; r.KuroRadialBlurSampleNumber = a) : r.bOverride_KuroRadialBlurSampleNumber = !1)
    }
    ExitDepthOfField()
    {
        var t = this.CameraActor?.CameraComponent?.PostProcessSettings;
        t && (t.bOverride_DepthOfFieldFstop = !1; t.bOverride_DepthOfFieldFocalDistance = !1; t.bOverride_DepthOfFieldDepthBlurAmount = !1; t.bOverride_DepthOfFieldDepthBlurRadius = !1);
        this.LPr = !1
    }
    ExitRadialBlur()
    {
        var t = this.CameraActor?.CameraComponent?.PostProcessSettings;
        t && (t.bOverride_KuroRadialBlurIntensity = !1; t.bOverride_KuroRadialBlurCenter = !1; t.bOverride_KuroRadialBlurRadius = !1; t.bOverride_KuroRadialBlurHardness = !1; t.bOverride_KuroRadialBlurPassNumber = !1; t.bOverride_KuroRadialBlurSampleNumber = !1)
    }
    ApplyCameraSpline(t, i, s, h; e = !1; a = 0)
    {
        this.CameraSplineMoveController.ApplyCameraSpline(t, i, s, h, e, a)
    }
    ExitCameraSpline()
    {
        this.CameraSplineMoveController.EndCameraSpline()
    }
    EnterCameraExplore(t, i, s, h, e, a, r)
    {
        this.CameraRunningController.EnterCameraExplore(t, i, s, h, e, a, r)
    }
    ExitCameraExplore(t)
    {
        this.CameraRunningController.ExitCameraExplore(t)
    }
    EnterSequenceDialogue(t; i = !1; s = void 0; h = void 0)
    {
        this.cPr && this.CameraDialogueController.EnterSequenceDialogue(t, i, s, h)
    }
    AdjustDialogueCamera(t, i, s, h)
    {
        this.CameraDialogueController.AdjustDialogueParams(t, i, s, h)
    }
    ExitSequenceDialogue()
    {
        this.CameraDialogueController.ExitSequenceDialogue()
    }
    SetRotation(t)
    {
        !t || t.ContainsNaN() ? Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 58, "rotation is invalid: ", ["rotation", t]) : (this.DesiredCamera.ArmRotation.DeepCopy(t); this.CurrentCamera.ArmRotation.DeepCopy(t); this.SetRotationInternal(t); this.CurrentCamera.ArmRotation.Quaternion().RotateVector(Vector_1.Vector.ForwardVectorProxy; this.CameraForward))
    }
    SetPawn(t)
    {
        t instanceof TsBaseCharacter_1.default ? this.SetCharacter(t) : t?.IsValid() || this.SetCharacter(void 0)
    }
    SetCharacter(t)
    {
        this.CameraModel?.ViewHideHeadEnabled && this.Character !== t && this.CameraModel.SetHideHeadEnabled(!1, 1);
        this.CharacterEntityHandle?.Valid && (EventSystem_1.EventSystem.RemoveWithTarget(this.CharacterEntityHandle.Entity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.hUe), EventSystem_1.EventSystem.RemoveWithTarget(this.CharacterEntityHandle.Entity, EventDefine_1.EEventName.CharGravityDirectChanged; this.Udc));
        this.mPr?.Valid && (this.mPr.RemoveTagAddOrRemoveListener(vehicleWaterFall; this.UWi); this.mPr.RemoveTagAddOrRemoveListener(hideHeadTag; this.aZc));
        this.Character?.SetDitherEffect(1, 1);
        this.RestoreFollowingOnChangeRole && (this.IsFollowing = !0), (this.Character = t) ? (this.cPr = this.Character?.IsValid() ?? !1; this.CharacterEntityHandle = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.Character.EntityId); this.CharacterInputComponent = this.CharacterEntityHandle?.Entity?.GetComponent(71); this.CharacterController = this.CharacterInputComponent?.CharacterController; this.mPr = this.CharacterEntityHandle?.Entity?.GetComponent(229); this.CharacterDriveVehicleComponent = this.CharacterEntityHandle?.Entity?.GetComponent(254); this.Character.SetDitherEffect(1, 1); this.CameraCollision.SetCharacter(t); this.CameraRotationZone.SetCharacter(this.CharacterEntityHandle); t = this.CharacterEntityHandle.Entity.GetComponent(0).GetRoleConfig(); this.SPr = t.CameraFloatHeight; this.Ddc(); this.hZc(), EventSystem_1.EventSystem.AddWithTarget(this.CharacterEntityHandle.Entity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.hUe), EventSystem_1.EventSystem.AddWithTarget(this.CharacterEntityHandle.Entity, EventDefine_1.EEventName.CharGravityDirectChanged; this.Udc); this.mPr?.Valid && (this.mPr.AddTagAddOrRemoveListener(vehicleWaterFall; this.UWi); this.mPr.AddTagAddOrRemoveListener(hideHeadTag; this.aZc))) : (this.cPr = !1; this.CharacterEntityHandle = void 0; this.CharacterInputComponent = void 0; this.mPr = void 0; this.CharacterDriveVehicleComponent = void 0; this.CharacterController = void 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CameraCharacterChanged; this.CharacterEntityHandle; this.CameraModel.CameraName)
    }
    SetFollowShooter(t)
    {
        this.FollowShooterEntityHandle = t;
        this.FollowShooterEntityHandle ? this.FollowShooterTagComponentInternal = this.FollowShooterEntityHandle?.Entity?.GetComponent(229) : this.FollowShooterTagComponentInternal = void 0
    }
    bPr(t)
    {
        CameraUtility_1.CameraUtility.GetSocketLocation(void 0; this.TargetSocketName, t; this.TargetEntity)
    }
    ResetArmLengthAndRotation(t)
    {
        this.cPr && (this.DesiredCamera.ArmLength = this.ArmLength; this.SetRotation(CameraUtility_1.CameraUtility.GetCameraDefaultFocusUeRotator().op_Addition(t)))
    }
    ResetInitialCameraRotation()
    {
        CameraUtility_1.CameraUtility.SetPitchInGravity(this.CameraRotation; this.InitialCameraPitch; this.CameraRotation);
        this.SetRotation(this.CameraRotation.ToUeRotator())
    }
    GetCharacter()
    {
        return this.Character
    }
    CopyVirtualCamera(t, i; s = !1)
    {
        t.ArmLength = i.ArmLength;
        t.MinArmLength = i.MinArmLength;
        t.MaxArmLength = i.MaxArmLength, t.ArmLength < MathUtils_1.MathUtils.SmallNumber && (t.ArmLength = 1), t.MinArmLength < MathUtils_1.MathUtils.SmallNumber && (t.MinArmLength = 1), t.MaxArmLength < MathUtils_1.MathUtils.SmallNumber && (t.MaxArmLength = 1), s && this.Character && this.TPn(i.YawLimitMin, i.YawLimitMax) ? (s = Math.abs(MathUtils_1.MathUtils.WrapAngle(i.ArmRotation.Yaw - this.PlayerRotatorInGravity.Yaw)); t.YawLimitMin = -Math.abs(s); t.YawLimitMax = Math.abs(s)) : (t.YawLimitMin = i.YawLimitMin; t.YawLimitMax = i.YawLimitMax);
        t.PitchLimitMin = CameraUtility_1.CameraUtility.GetValidPitchAngle(i.PitchLimitMin, !0);
        t.PitchLimitMax = CameraUtility_1.CameraUtility.GetValidPitchAngle(i.PitchLimitMax, !1);
        t.LookDownOffsetZ = i.LookDownOffsetZ;
        t.LookUpOffsetZ = i.LookUpOffsetZ;
        t.WorldYawMin = i.WorldYawMin;
        t.WorldYawMax = i.WorldYawMax;
        t.WorldRollMin = i.WorldRollMin;
        t.WorldRollMax = i.WorldRollMax;
        t.CameraOffsetFloatUpMin = i.CameraOffsetFloatUpMin;
        t.CameraOffsetFloatUpMax = i.CameraOffsetFloatUpMax;
        t.CharAddArmLength = i.CharAddArmLength;
        t.CharAddZ = i.CharAddZ, t.ArmOffset.DeepCopy(i.ArmOffset), t.CameraOffset.DeepCopy(i.CameraOffset), t.ArmLocation.DeepCopy(i.ArmLocation), t.ArmRotation.DeepCopy(i.ArmRotation);
        t.Fov = i.Fov;
        t.EnableDynamicFov = i.EnableDynamicFov;
        t.DynamicFov = i.DynamicFov;
        t.DynamicFovMin = i.DynamicFovMin;
        t.DynamicFovMax = i.DynamicFovMax;
        t.DynamicFovParamMin = i.DynamicFovParamMin;
        t.DynamicFovParamMax = i.DynamicFovParamMax;
        t.DynamicFovLerpSpeed = i.DynamicFovLerpSpeed, t.Fov < MathUtils_1.MathUtils.SmallNumber && (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 6, "Fov is Zero"); t.Fov = 1);
        t.ZoomModifier = i.ZoomModifier, t.ZoomModifier < MathUtils_1.MathUtils.SmallNumber && (t.ZoomModifier = 1)
    }
    StartFade(t, i, s, h, e, a, r)
    {
        this.CurrentCamera.ArmRotation.Pitch = MathUtils_1.MathUtils.StandardizingPitch(this.CurrentCamera.ArmRotation.Pitch);
        this.CopyVirtualCamera(this.LastCamera; this.CurrentCamera, !0);
        this.EUo = s;
        this.pPr = h;
        this.vPr = e;
        this.MPr = a;
        this.Fading = !0;
        this.FadeDuration = !r && this.IsUniqueFade ? Math.max(this.FadeDuration - this.vUo, 0) : t;
        this.vUo = 0;
        this.MUo = i;
        this.IsUniqueFade = r;
        this.yP_ = this.SP_, 0 < this.FadeDuration && !this.MUo && (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 6, "No Fade Curve."); this.MUo = CurveUtils_1.CurveUtils.CreateCurve(0))
    }
    ResetArmLocation(t; i = 0; s = void 0)
    {
        t && (this.gPr = !0; this.fPr = i; this.ArmLocationFadeElapseTime = 0; this.ArmLocationFadeCurve = s, 0 < this.fPr) && void 0 === this.ArmLocationFadeCurve && (this.ArmLocationFadeCurve = CurveUtils_1.CurveUtils.CreateCurve(0))
    }
    SetArmLocation(t)
    {
        this.IsModifiedArmLocation || (this.DesiredCamera.ArmLocation.DeepCopy(t); this.IsModifiedArmLocation = !0)
    }
    OnStart()
    {
        this.LoadConfig();
        this.CameraCollision.InitTraceElements();
        this.CurrentCollisionSize = 0;
        this.pTn = -1;
        this.SetCameraGravityMode(2), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete; this.Ilt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSequenceCameraStatus; this.BPr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharPossessed; this.PPr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharUnpossessed; this.xPr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerFollowerPossessed; this.Wzm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerFollowerUnPossessed; this.Qzm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSwitchSelfCenteredMode; this.MEu);
        for (const t of this.EPr) t.OnStart();
        return !0
    }
    OnEnd()
    {
        this.CameraCollision.Clear();
        this.CameraRotationZone.Clear();
        this.SettlementCamera.Clear();
        this.CameraTransformBuffer.Clear();
        this.CameraConfig = void 0;
        this.ele = void 0;
        this.zQu = 1;
        this.g_v = 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete; this.Ilt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSequenceCameraStatus; this.BPr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharPossessed; this.PPr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharUnpossessed; this.xPr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerFollowerPossessed; this.Wzm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerFollowerUnPossessed; this.Qzm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSwitchSelfCenteredMode; this.MEu);
        for (const t of this.EPr) t.OnEnd();
        return !0
    }
    ForceTickOutSide()
    {
        this.OnAfterTick(0)
    }
    OnAfterTick(t)
    {
        this.yeu();
        this.Seu();
        this.cPr = this.Character?.IsValid() ?? !1;
        this.CameraActor?.IsValid() && this.cPr && (0 !== this.CameraModel.CameraMode ? (ControllerHolder_1.ControllerHolder.PhotographController.IsOpenPhotograph() || this.CameraModel?.ViewHideHeadEnabled || 1 === this.CameraModel.CameraMode && this.CameraModel.SequenceCamera?.PlayerComponent?.IsDitherEffectEnabled || this.Character.SetDitherEffect(1, 1); this.CameraCollision?.ResetAllNpcDither()) : (t = t * MathUtils_1.MathUtils.MillisecondToSecond * this.zQu; this.ClearDebugControllerModifications(); this.BeginSampleLogicComponentDebugProps(FightCameraLogicComponent_1.Rza); this.TUo(t); this.qPr(); this.EndSampleLogicComponentDebugProps("UpdatePlayer", FightCameraLogicComponent_1.Rza), FightCameraLogicComponent_1.Uza.Start(); this.GPr(); this.jl1(t); this.Hl1(t); this.Bdc(); this.RefreshPlayerLocation(t); this.AGf(t); this.kdc(); this.nvm(); this.$l1(t), FightCameraLogicComponent_1.Uza.Stop(); this.BeginSampleLogicComponentDebugProps(FightCameraLogicComponent_1.xza); this.OPr() && (this.DesiredCamera.ArmLength = MathUtils_1.MathUtils.Clamp(this.DesiredCamera.ArmLength; this.DesiredCamera.MinArmLength; this.DesiredCamera.MaxArmLength)); this.EndSampleLogicComponentDebugProps("ClampArmLength", FightCameraLogicComponent_1.xza); this.BeginSampleLogicComponentDebugProps(FightCameraLogicComponent_1.Pza); this.kPr(t); this.EndSampleLogicComponentDebugProps("UpdateArmLocation", FightCameraLogicComponent_1.Pza); this.BeginSampleLogicComponentDebugProps(FightCameraLogicComponent_1.MP_); this.DUo(); this.EndSampleLogicComponentDebugProps("UpdateArmLength", FightCameraLogicComponent_1.MP_); this.BeginSampleLogicComponentDebugProps(FightCameraLogicComponent_1.wza); this.LUo(t); this.EndSampleLogicComponentDebugProps("UpdatePitch", FightCameraLogicComponent_1.wza); this.BeginSampleLogicComponentDebugProps(FightCameraLogicComponent_1.Bza); this.FPr(t); this.EndSampleLogicComponentDebugProps("UpdateYaw", FightCameraLogicComponent_1.Bza); this.BeginSampleLogicComponentDebugProps(FightCameraLogicComponent_1.f_v); this.C_v(t); this.EndSampleLogicComponentDebugProps("UpdateRoll", FightCameraLogicComponent_1.f_v); this.BeginSampleLogicComponentDebugProps(FightCameraLogicComponent_1.bza); this.RUo(t); this.EndSampleLogicComponentDebugProps("UpdateFading", FightCameraLogicComponent_1.bza); this.BeginSampleLogicComponentDebugProps(FightCameraLogicComponent_1.qza); this.VPr(t); this.EndSampleLogicComponentDebugProps("UpdateActorTransform", FightCameraLogicComponent_1.qza), FightCameraLogicComponent_1.Oza.Start(); this.ZQi(t); this.HPr(); this.jPr(); this.MTn(), FightCameraLogicComponent_1.Oza.Stop(); this.CharacterController?.SetControlRotation(this.CurrentCamera.ArmRotation.ToUeRotator()); this.LastFramePlayerLocation.DeepCopy(this.PlayerLocation); this.LastFrameAttachToVehicle = this.AttachToVehicle; this.LastFrameCameraArmLocationSocketName = this.CameraArmLocationSocketName; this.DrawCameraDebugInfo(); this.$Zh(); this.eJc(); this.Meu()))
    }
    jl1(t)
    {
        for (const i of this.Nl1) this.BeginSampleDesiredCameraAndLogicComponentDebugProps(i), i.Update(t);
        this.EndSampleDesiredCameraAndLogicComponentDebugProps(i)
    }
    $l1(t)
    {
        for (const i of this.Vl1) this.BeginSampleDesiredCameraAndLogicComponentDebugProps(i), i.Update(t);
        this.EndSampleDesiredCameraAndLogicComponentDebugProps(i)
    }
    OPr()
    {
        return !(this.CameraModifyController?.ModifySettings?.IsModifiedArmLength || this.CameraModifyController?.ModifyArmLength || this.CameraModifyController.IsModifyFadeOut && this.CameraModifyController?.ModifyFadeOutData?.ModifyArmLength)
    }
    GetConfigMapValue(t)
    {
        return String(this.$.get(t))
    }
    SaveDesiredCameraAndLogicComponentDebugProps(t)
    {
        const h = t.Name();
        Object.entries(this.DesiredCamera).forEach(([t, i]) =>
        {
            var s;
            i instanceof Vector_1.Vector ? ((s = Vector_1.Vector.Create()).DeepCopy(i); this.DebugDesiredCameraProps.set(t, s)) : i instanceof Rotator_1.Rotator ? ((s = Rotator_1.Rotator.Create()).DeepCopy(i); this.DebugDesiredCameraProps.set(t, s)) : "function" != typeof i && "object" != typeof i && this.DebugDesiredCameraProps.set(t, i)
        }), Object.entries(this.CurrentCamera).forEach(([t, i]) =>
        {
            var s;
            i instanceof Vector_1.Vector ? ((s = Vector_1.Vector.Create()).DeepCopy(i); this.DebugCurrentCameraProps.set(t, s)) : i instanceof Rotator_1.Rotator ? ((s = Rotator_1.Rotator.Create()).DeepCopy(i); this.DebugCurrentCameraProps.set(t, s)) : "function" != typeof i && "object" != typeof i && this.DebugCurrentCameraProps.set(t, i)
        }), Object.entries(this).forEach(([t, i]) =>
        {
            var s;
            i instanceof Vector_1.Vector ? ((s = Vector_1.Vector.Create()).DeepCopy(i); this.DebugLogicComponentsProps.set(t, s)) : i instanceof Rotator_1.Rotator ? ((s = Rotator_1.Rotator.Create()).DeepCopy(i); this.DebugLogicComponentsProps.set(t, s)) : "function" != typeof i && "object" != typeof i && this.DebugLogicComponentsProps.set(t, i)
        });
        this.DebugControllersProps.has(String(h)) || this.DebugControllersProps.set(String(h), new Map), Object.entries(t).forEach(([t, i]) =>
        {
            var s;
            i instanceof Vector_1.Vector ? ((s = Vector_1.Vector.Create()).DeepCopy(i); this.DebugControllersProps.get(String(h)).set(t, s)) : i instanceof Rotator_1.Rotator ? ((s = Rotator_1.Rotator.Create()).DeepCopy(i); this.DebugControllersProps.get(String(h)).set(t, s)) : "function" != typeof i && "object" != typeof i && this.DebugControllersProps.get(String(h)).set(t, i)
        })
    }
    SaveLogicComponentDebugProps()
    {
        Object.entries(this.DesiredCamera).forEach(([t, i]) =>
        {
            var s;
            i instanceof Vector_1.Vector ? ((s = Vector_1.Vector.Create()).DeepCopy(i); this.DebugDesiredCameraProps.set(t, s)) : i instanceof Rotator_1.Rotator ? ((s = Rotator_1.Rotator.Create()).DeepCopy(i); this.DebugDesiredCameraProps.set(t, s)) : "function" != typeof i && "object" != typeof i && this.DebugDesiredCameraProps.set(t, i)
        }), Object.entries(this.CurrentCamera).forEach(([t, i]) =>
        {
            var s;
            i instanceof Vector_1.Vector ? ((s = Vector_1.Vector.Create()).DeepCopy(i); this.DebugCurrentCameraProps.set(t, s)) : i instanceof Rotator_1.Rotator ? ((s = Rotator_1.Rotator.Create()).DeepCopy(i); this.DebugCurrentCameraProps.set(t, s)) : "function" != typeof i && "object" != typeof i && this.DebugCurrentCameraProps.set(t, i)
        }), Object.entries(this).forEach(([t, i]) =>
        {
            var s;
            i instanceof Vector_1.Vector ? ((s = Vector_1.Vector.Create()).DeepCopy(i); this.DebugLogicComponentsProps.set(t, s)) : i instanceof Rotator_1.Rotator ? ((s = Rotator_1.Rotator.Create()).DeepCopy(i); this.DebugLogicComponentsProps.set(t, s)) : "function" != typeof i && "object" != typeof i && this.DebugLogicComponentsProps.set(t, i)
        })
    }
    ClearDebugControllerModifications()
    {
        this.CameraModel.CameraDebugToolEnabled && this.DebugControllerModifications.clear()
    }
    BeginSampleDesiredCameraAndLogicComponentDebugProps(t)
    {
        this.GetControllerStat(t.Name()).Start();
        this.CameraModel.CameraDebugToolEnabled && this.SaveDesiredCameraAndLogicComponentDebugProps(t)
    }
    EndSampleDesiredCameraAndLogicComponentDebugProps(t)
    {
        this.CameraModel.CameraDebugToolEnabled && this.UpdateControllerModifications(t);
        this.GetControllerStat(t.Name()).Stop()
    }
    BeginSampleLogicComponentDebugProps(t)
    {
        t.Start();
        this.CameraModel.CameraDebugToolEnabled && this.SaveLogicComponentDebugProps()
    }
    EndSampleLogicComponentDebugProps(t, i)
    {
        this.CameraModel.CameraDebugToolEnabled && this.UpdateLogicComponentDebugProps(t), i.Stop()
    }
    GetControllerStat(t)
    {
        var i;
        return FightCameraLogicComponent_1.Gza.has(t) ? FightCameraLogicComponent_1.Gza.get(t) : (i = Stats_1.Stat.CreateNoFlameGraph(t + "Stat"), FightCameraLogicComponent_1.Gza.set(t, i), i)
    }
    DebugValueToString(t; i = 4; s = 4; h = 4)
    {
        return t instanceof Vector_1.Vector ? `(X=${t.X.toFixed(i)};
 Y=${t.Y.toFixed(i)};
 Z=${t.Z.toFixed(i)})` : t instanceof Rotator_1.Rotator ? `(Pitch=${(i=t=>MathUtils_1.MathUtils.RangeClamp((t+180)%360,0,360,-180,180).toFixed(s))(t.Pitch)};
 Yaw=${i(t.Yaw)};
 Roll=${i(t.Roll)})` : "number" == typeof t ? t.toFixed(h) : String(t)
    }
    UpdateControllerModifications(h)
    {
        const e = h.Name();
        a = [];
        r = (t, i) => t instanceof Vector_1.Vector && i instanceof Vector_1.Vector || t instanceof Rotator_1.Rotator && i instanceof Rotator_1.Rotator ? !t.Equals(i, MathCommon_1.MathCommon.ThreshVectorNormalized) : "number" == typeof t && "number" == typeof i ? !MathUtils_1.MathUtils.IsNearlyEqual(t, i, MathCommon_1.MathCommon.ThreshVectorNormalized) : "object" != typeof t && typeof t == typeof i && t !== i;
        Object.entries(this.DesiredCamera).forEach(([t, i]) =>
        {
            var s = this.DebugDesiredCameraProps.get(t);
            r(s, i) && a.push(
            {
                PropertyName: "DesiredCamera." + t,
                OldValue: this.DebugValueToString(s),
                NewValue: this.DebugValueToString(i)
            })
        }), Object.entries(this.CurrentCamera).forEach(([t, i]) =>
        {
            var s = this.DebugCurrentCameraProps.get(t);
            r(s, i) && a.push(
            {
                PropertyName: "CurrentCamera." + t,
                OldValue: this.DebugValueToString(s),
                NewValue: this.DebugValueToString(i)
            })
        });
        this.DebugLogicComponentsProps.forEach((t, i) =>
        {
            var s;
            i.includes("TempVector") || i.includes("Tmp") || (s = this[i], r(t, s) && a.push(
            {
                PropertyName: "FightCameraLogicComponent." + i,
                OldValue: this.DebugValueToString(t),
                NewValue: this.DebugValueToString(s)
            }))
        });
        this.DebugControllersProps.get(String(e))?.forEach((t, i) =>
        {
            var s = h[i];
            r(t, s) && a.push(
            {
                PropertyName: String(e) + "." + i,
                OldValue: this.DebugValueToString(t),
                NewValue: this.DebugValueToString(s)
            })
        }), 0 < a.length && this.DebugControllerModifications.set(String(e), a)
    }
    UpdateLogicComponentDebugProps(t)
    {
        const h = [];
        e = (t, i) => t instanceof Vector_1.Vector && i instanceof Vector_1.Vector || t instanceof Rotator_1.Rotator && i instanceof Rotator_1.Rotator ? !t.Equals(i, MathCommon_1.MathCommon.ThreshVectorNormalized) : "number" == typeof t && "number" == typeof i ? !MathUtils_1.MathUtils.IsNearlyEqual(t, i, MathCommon_1.MathCommon.ThreshVectorNormalized) : "object" != typeof t && typeof t == typeof i && t !== i;
        Object.entries(this.DesiredCamera).forEach(([t, i]) =>
        {
            var s = this.DebugDesiredCameraProps.get(t);
            e(s, i) && h.push(
            {
                PropertyName: "DesiredCamera." + t,
                OldValue: this.DebugValueToString(s),
                NewValue: this.DebugValueToString(i)
            })
        }), Object.entries(this.CurrentCamera).forEach(([t, i]) =>
        {
            var s = this.DebugCurrentCameraProps.get(t);
            e(s, i) && h.push(
            {
                PropertyName: "CurrentCamera." + t,
                OldValue: this.DebugValueToString(s),
                NewValue: this.DebugValueToString(i)
            })
        });
        this.DebugLogicComponentsProps.forEach((t, i) =>
        {
            var s;
            i.includes("TempVector") || i.includes("Tmp") || (s = this[i], e(t, s) && h.push(
            {
                PropertyName: "FightCameraLogicComponent." + i,
                OldValue: this.DebugValueToString(t),
                NewValue: this.DebugValueToString(s)
            }))
        }), 0 < h.length && this.DebugControllerModifications.set(String(t), h)
    }
    GPr()
    {
        this.IsModifiedArmLocation = !1;
        this.IsModifiedArmLength = !1;
        this.IsModifiedArmOffset = !1;
        this.IsModifiedZoomModifier = !1;
        this.IsModifiedArmRotationYaw = !1;
        this.IsModifiedArmRotationPitch = !1;
        this.IsModifiedArmRotationRoll = !1;
        this.IsModifiedCameraOffset = !1;
        this.IsModifiedFov = !1
    }
    XPr(t, i, s, h, e, a, r, o)
    {
        var n = t - i;
        r = Math.abs(n) / ((r - a) / 2);
        a = MathUtils_1.MathUtils.Lerp(h, e; o.GetCurrentValue(r)) * s;
        return n < 0 ? MathUtils_1.MathUtils.Clamp(t + a, t, i) : MathUtils_1.MathUtils.Clamp(t - a, i, t)
    }
    $Pr(t, i, s, h, e, a, r, o)
    {
        var n = t - i;
        if (n < 0)
        {
            const l = MathUtils_1.MathUtils.Lerp(h, e; o.GetCurrentValue(n / a));
            _ = l * s;
            return MathUtils_1.MathUtils.Clamp(t + _, i + a, i)
        }
        const l = MathUtils_1.MathUtils.Lerp(h, e; o.GetCurrentValue(n / r));
        _ = l * s;
        return MathUtils_1.MathUtils.Clamp(t - _, i, i + r)
    }
    S1h(t, i, s, h, e, a, r, o)
    {
        var n = t - i;
        h = MathUtils_1.MathUtils.Lerp(h, e; o.GetCurrentValue(Math.abs(n) / Math.abs(a))) * s;
        return this.CameraRotationZone.IsHasPitchHorizontalMovement() ? this.CameraRotationZone.IsPitchRollback() ? 0 < n ? t - MathUtils_1.MathUtils.Clamp(h, 0, n) : t + MathUtils_1.MathUtils.Clamp(h, 0, -n) : t : this.CameraRotationZone.IsHasPitchUpMovement() ? MathUtils_1.MathUtils.Clamp(t - h, i + a, i + r) : MathUtils_1.MathUtils.Clamp(t + h, i + a, i + r)
    }
    jgm(t, i, s, h, e, a, r, o, n, l)
    {
        var _ = this.Character.CharacterActorComponent.InputDirectProxy;
        if (MathUtils_1.MathUtils.IsNearlyZero(_.Y, MathUtils_1.MathUtils.KindaSmallNumber))
        {
            var C = t - i;
            if (0 < C)
            {
                const d = a * s;
                var m = MathUtils_1.MathUtils.Clamp(d, 0, C);
                return MathUtils_1.MathUtils.Clamp(t - m, i + r, i + o)
            }
            const d = a * s;
            m = MathUtils_1.MathUtils.Clamp(d, 0, -C);
            return MathUtils_1.MathUtils.Clamp(t + m, i + r, i + o)
        }
        if (!this.CameraRotationZone.IsYawInputEnable()) return t;
        a = this.PlayerRotatorInGravity.Yaw;
        C = CameraUtility_1.CameraUtility.GetYawInGravity(this.CameraRotation);
        m = MathUtils_1.MathUtils.WrapAngle(C - a);
        if (_.Y < 0)
        {
            if (m < 0) return t;
            const c = MathUtils_1.MathUtils.Lerp(h, e; n.GetCurrentValue(m / l));
            d = c * s;
            return MathUtils_1.MathUtils.Clamp(t - d, i + r, i + o)
        }
        if (0 < m) return t;
        const c = MathUtils_1.MathUtils.Lerp(h, e; n.GetCurrentValue(-m / l));
        d = c * s;
        return MathUtils_1.MathUtils.Clamp(t + d, i + r, i + o)
    }
    Hgm(t, i, s, h, e, a, r, o, n, l)
    {
        var _ = this.TempVector3;
        if (this.GetCameraTargetInput(_), !this.CameraRotationZone.IsHasYawHorizontalMovement())
        {
            var C = t - i;
            if (0 < C)
            {
                const d = a * s;
                var m = MathUtils_1.MathUtils.Clamp(d, 0, C);
                return MathUtils_1.MathUtils.Clamp(t - m, i + r, i + o)
            }
            const d = a * s;
            m = MathUtils_1.MathUtils.Clamp(d, 0, -C);
            return MathUtils_1.MathUtils.Clamp(t + m, i + r, i + o)
        }
        if (!this.CameraRotationZone.IsYawInputEnable()) return t;
        a = Math.abs(this.PlayerRotatorInGravity.Roll);
        if (_.Y < 0)
        {
            const c = MathUtils_1.MathUtils.Lerp(h, e; n.GetCurrentValue(a / l));
            d = c * s;
            return MathUtils_1.MathUtils.Clamp(t - d, i + r, i + o)
        }
        const c = MathUtils_1.MathUtils.Lerp(h, e; n.GetCurrentValue(a / l));
        d = c * s;
        return MathUtils_1.MathUtils.Clamp(t + d, i + r, i + o)
    }
    yug(t, i, s, h, e, a, r, o)
    {
        if (this.Sug())
        {
            const n = t - i;
            if (n < 0)
            {
                const l = MathUtils_1.MathUtils.Lerp(h, e; o.GetCurrentValue(n / a));
                _ = l * s;
                return MathUtils_1.MathUtils.Clamp(t + _, i + a, i)
            }
            const l = MathUtils_1.MathUtils.Lerp(h, e; o.GetCurrentValue(n / r));
            _ = l * s;
            return MathUtils_1.MathUtils.Clamp(t - _, i, i + r)
        }
        if (!this.Mug()) return t;
        const n = t - i;
        if (this.PlayerMoveVector.Y < 0)
        {
            const l = MathUtils_1.MathUtils.Lerp(h, e; o.GetCurrentValue((a - n) / a));
            _ = l * s;
            return MathUtils_1.MathUtils.Clamp(t - _, i + a, i + r)
        }
        const l = MathUtils_1.MathUtils.Lerp(h, e; o.GetCurrentValue((r - n) / r));
        _ = l * s;
        return MathUtils_1.MathUtils.Clamp(t + _, i + a, i + r)
    }
    kPr(i)
    {
        if (this.IsFollowing && (this.CameraRotationZone.UpdateInputState(i); this.H7a(); this.V7a.RotateVector(this.PlayerLocation; this.TempVector); this.V7a.RotateVector(this.TmpArmLocation; this.TempVector2); this.IsFixingX || (this.CurrentArmCenterForwardEdgeMin = this.XPr(this.CurrentArmCenterForwardEdgeMin; this.ArmCenterForwardEdgeMin, i; this.ArmCenterForwardSpeedMin; this.ArmCenterForwardSpeedMax; this.ArmCenterForwardEdgeMin; this.ArmCenterForwardEdgeMax; this.ArmCenterForwardCurve); this.CurrentArmCenterForwardEdgeMax = this.XPr(this.CurrentArmCenterForwardEdgeMax; this.ArmCenterForwardEdgeMax, i; this.ArmCenterForwardSpeedMin; this.ArmCenterForwardSpeedMax; this.ArmCenterForwardEdgeMin; this.ArmCenterForwardEdgeMax; this.ArmCenterForwardCurve)); this.IsFixingY || (this.CurrentArmCenterRightEdgeMin = this.XPr(this.CurrentArmCenterRightEdgeMin; this.ArmCenterRightEdgeMin, i; this.ArmCenterRightSpeedMin; this.ArmCenterRightSpeedMax; this.ArmCenterRightEdgeMin; this.ArmCenterRightEdgeMax; this.ArmCenterRightCurve); this.CurrentArmCenterRightEdgeMax = this.XPr(this.CurrentArmCenterRightEdgeMax; this.ArmCenterRightEdgeMax, i; this.ArmCenterRightSpeedMin; this.ArmCenterRightSpeedMax; this.ArmCenterRightEdgeMin; this.ArmCenterRightEdgeMax; this.ArmCenterRightCurve)); this.IsFixingZ || (this.CurrentArmCenterUpEdgeMin = this.XPr(this.CurrentArmCenterUpEdgeMin; this.ArmCenterUpEdgeMin, i; this.ArmCenterUpSpeedMin; this.ArmCenterUpSpeedMax; this.ArmCenterUpEdgeMin; this.ArmCenterUpEdgeMax; this.ArmCenterUpCurve); this.CurrentArmCenterUpEdgeMax = this.XPr(this.CurrentArmCenterUpEdgeMax; this.ArmCenterUpEdgeMax, i; this.ArmCenterUpSpeedMin; this.ArmCenterUpSpeedMax; this.ArmCenterUpEdgeMin; this.ArmCenterUpEdgeMax; this.ArmCenterUpCurve)); this.IsFixingX || this.$gm(i); this.IsFixingY || this.Wgm(i); this.IsFixingZ || this.Qgm(i); this.TempVector2.Subtraction(this.TempVector; this.M1h); this.F7a.RotateVector(this.TempVector2; this.TmpArmLocation)), !this.IsModifiedArmLocation)
            if (this.gPr)
                if (this.wPr.Reset(); this.DesiredCamera.ArmLocation.Subtraction(this.TmpArmLocation; this.wPr); this.wPr.GetAbsMax() < CAMERA_LOCATION_NEARLY_DISTANCE) this.DesiredCamera.ArmLocation.DeepCopy(this.TmpArmLocation);
        this.gPr = !1;
        else if (this.ArmLocationFadeElapseTime += i; this.fPr - this.ArmLocationFadeElapseTime < MathUtils_1.MathUtils.KindaSmallNumber) this.gPr = !1;
        this.DesiredCamera.ArmLocation.DeepCopy(this.TmpArmLocation);
        else
        {
            var i = 0 < this.fPr ? (this.ArmLocationFadeElapseTime - i) / this.fPr : 0;
            i = MathUtils_1.MathUtils.Clamp(i, 0, 1);
            i = this.ArmLocationFadeCurve.GetCurrentValue(i);
            s = 0 < this.fPr ? this.ArmLocationFadeElapseTime / this.fPr : 0;
            s = MathUtils_1.MathUtils.Clamp(s, 0, 1);
            s = this.ArmLocationFadeCurve.GetCurrentValue(s);
            let t = MathUtils_1.MathUtils.IsNearlyZero(1 - i) ? 1 : (s - i) / (1 - i);
            1 < t && (t = 1), MathUtils_1.MathUtils.LerpVector(Vector_1.Vector.ZeroVectorDouble; this.wPr.ToUeVector(), t; this.sbS);
            this.abS.FromUeVector(this.sbS);
            this.DesiredCamera.ArmLocation.SubtractionEqual(this.abS)
        }
        else this.DesiredCamera.ArmLocation.DeepCopy(this.TmpArmLocation)
    }
    $gm(t)
    {
        1 === this.CameraZoneMode ? this.TempVector2.X = this.S1h(this.M1h.X + this.TempVector.X; this.TempVector.X, t; this.ArmCenterForwardSpeedMin; this.ArmCenterForwardSpeedMax; this.CurrentArmCenterForwardEdgeMin; this.CurrentArmCenterForwardEdgeMax; this.ArmCenterForwardCurve) : this.TempVector2.X = this.$Pr(this.TempVector2.X; this.TempVector.X, t; this.ArmCenterForwardSpeedMin; this.ArmCenterForwardSpeedMax; this.CurrentArmCenterForwardEdgeMin; this.CurrentArmCenterForwardEdgeMax; this.ArmCenterForwardCurve)
    }
    Wgm(t)
    {
        1 === this.CameraZoneMode ? this.TempVector2.Y = this.jgm(this.M1h.Y + this.TempVector.Y; this.TempVector.Y, t; this.ArmCenterRightSpeedMin; this.ArmCenterRightSpeedMax; this.ArmCenterRightReverseSpeed; this.CurrentArmCenterRightEdgeMin; this.CurrentArmCenterRightEdgeMax; this.ArmCenterRightCurve; this.ArmCenterRightReverseRotationEdge) : 3 === this.CameraZoneMode || 5 === this.CameraZoneMode ? this.TempVector2.Y = this.Hgm(this.M1h.Y + this.TempVector.Y; this.TempVector.Y, t; this.ArmCenterRightSpeedMin; this.ArmCenterRightSpeedMax; this.ArmCenterRightReverseSpeed; this.CurrentArmCenterRightEdgeMin; this.CurrentArmCenterRightEdgeMax; this.ArmCenterRightCurve; this.ArmCenterRightReverseRotationEdge) : 4 === this.CameraZoneMode ? this.TempVector2.Y = this.yug(this.M1h.Y + this.TempVector.Y; this.TempVector.Y, t; this.ArmCenterRightSpeedMin; this.ArmCenterRightSpeedMax; this.CurrentArmCenterRightEdgeMin; this.CurrentArmCenterRightEdgeMax; this.ArmCenterRightCurve) : this.TempVector2.Y = this.$Pr(this.TempVector2.Y; this.TempVector.Y, t; this.ArmCenterRightSpeedMin; this.ArmCenterRightSpeedMax; this.CurrentArmCenterRightEdgeMin; this.CurrentArmCenterRightEdgeMax; this.ArmCenterRightCurve)
    }
    Qgm(t)
    {
        1 === this.CameraZoneMode ? this.TempVector2.Z = this.S1h(this.M1h.Z + this.TempVector.Z; this.TempVector.Z, t; this.ArmCenterUpSpeedMin; this.ArmCenterUpSpeedMax; this.CurrentArmCenterUpEdgeMin; this.CurrentArmCenterUpEdgeMax; this.ArmCenterUpCurve) : this.TempVector2.Z = this.$Pr(this.TempVector2.Z; this.TempVector.Z, t; this.ArmCenterUpSpeedMin; this.ArmCenterUpSpeedMax; this.CurrentArmCenterUpEdgeMin; this.CurrentArmCenterUpEdgeMax; this.ArmCenterUpCurve)
    }
    YPr()
    {
        return this.SP_ = this.Fading ? this.SP_ : MathUtils_1.MathUtils.RangeClamp(this.TempArmLength; this.CameraOffsetFloatUpArmLengthMin; this.CameraOffsetFloatUpArmLengthMax, 0, 1), MathUtils_1.MathUtils.Lerp(this.CurrentCamera.CameraOffsetFloatUpMin; this.CurrentCamera.CameraOffsetFloatUpMax; this.SP_) + MathUtils_1.MathUtils.RangeClamp(this.TempArmLength; this.FloatUpArmLengthMax; this.FloatUpArmLengthMin, 0; this.SPr)
    }
    Hl1(t)
    {
        this.Fading && (this.vUo += t, !MathUtils_1.MathUtils.IsNearlyZero(this.FadeDuration) && this.vUo >= this.FadeDuration || (t = this.MUo.GetCurrentValue(MathUtils_1.MathUtils.IsNearlyZero(this.FadeDuration) ? 1 : this.vUo / this.FadeDuration); this.EUo && !this.IsModifiedArmLength ? this.CurrentCamera.ArmLength = MathUtils_1.MathUtils.Lerp(this.LastCamera.ArmLength; this.DesiredCamera.ArmLength, t) : (this.EUo = !1; this.CurrentCamera.ArmLength = this.DesiredCamera.ArmLength); this.CurrentCamera.MinArmLength = MathUtils_1.MathUtils.Lerp(this.LastCamera.MinArmLength; this.DesiredCamera.MinArmLength, t); this.CurrentCamera.MaxArmLength = MathUtils_1.MathUtils.Lerp(this.LastCamera.MaxArmLength; this.DesiredCamera.MaxArmLength, t)))
    }
    RUo(t)
    {
        var i, s, h, e, a;
        this.Fading ? this.vUo >= this.FadeDuration ? (this.Fading = !1; this.vUo = 0; this.IsUniqueFade = !1; this.yP_ = this.SP_; this.CopyVirtualCamera(this.CurrentCamera; this.DesiredCamera), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AdjustCameraSync; this.CameraModel.CameraName)) : (this.CurrentCamera.ArmLocation.DeepCopy(this.DesiredCamera.ArmLocation); this.CurrentCamera.ZoomModifier = this.DesiredCamera.ZoomModifier; i = this.MUo.GetCurrentValue(this.vUo / this.FadeDuration); this.CurrentCamera.YawLimitMin = MathUtils_1.MathUtils.Lerp(this.LastCamera.YawLimitMin; this.DesiredCamera.YawLimitMin, i); this.CurrentCamera.YawLimitMax = MathUtils_1.MathUtils.Lerp(this.LastCamera.YawLimitMax; this.DesiredCamera.YawLimitMax, i); this.CurrentCamera.PitchLimitMin = CameraUtility_1.CameraUtility.GetValidPitchAngle(MathUtils_1.MathUtils.Lerp(this.LastCamera.PitchLimitMin; this.DesiredCamera.PitchLimitMin, i), !0); this.CurrentCamera.PitchLimitMax = CameraUtility_1.CameraUtility.GetValidPitchAngle(MathUtils_1.MathUtils.Lerp(this.LastCamera.PitchLimitMax; this.DesiredCamera.PitchLimitMax, i), !1); this.CurrentCamera.LookDownOffsetZ = MathUtils_1.MathUtils.Lerp(this.LastCamera.LookDownOffsetZ; this.DesiredCamera.LookDownOffsetZ, i); this.CurrentCamera.LookUpOffsetZ = MathUtils_1.MathUtils.Lerp(this.LastCamera.LookUpOffsetZ; this.DesiredCamera.LookUpOffsetZ, i); this.CurrentCamera.WorldYawMin = MathUtils_1.MathUtils.Lerp(this.LastCamera.WorldYawMin; this.DesiredCamera.WorldYawMin, i); this.CurrentCamera.WorldYawMax = MathUtils_1.MathUtils.Lerp(this.LastCamera.WorldYawMax; this.DesiredCamera.WorldYawMax, i); e = .5 * (this.LastCamera.WorldRollMin + this.LastCamera.WorldRollMax); a = .5 * (this.LastCamera.WorldRollMax - this.LastCamera.WorldRollMin); h = .5 * (this.DesiredCamera.WorldRollMin + this.DesiredCamera.WorldRollMax); s = .5 * (this.DesiredCamera.WorldRollMax - this.DesiredCamera.WorldRollMin); h = e + MathUtils_1.MathUtils.WrapAngle(h - e) * i; e = MathUtils_1.MathUtils.Lerp(a, s, i); this.CurrentCamera.WorldRollMin = h - e; this.CurrentCamera.WorldRollMax = h + e; this.CurrentCamera.CameraOffsetFloatUpMin = MathUtils_1.MathUtils.Lerp(this.LastCamera.CameraOffsetFloatUpMin; this.DesiredCamera.CameraOffsetFloatUpMin, i); this.CurrentCamera.CameraOffsetFloatUpMax = MathUtils_1.MathUtils.Lerp(this.LastCamera.CameraOffsetFloatUpMax; this.DesiredCamera.CameraOffsetFloatUpMax, i); a = MathUtils_1.MathUtils.RangeClamp(this.TempArmLength; this.CameraOffsetFloatUpArmLengthMin; this.CameraOffsetFloatUpArmLengthMax, 0, 1); this.SP_ = MathUtils_1.MathUtils.Lerp(this.yP_, a, i); this.pPr ? Vector_1.Vector.Lerp(this.LastCamera.ArmOffset; this.DesiredCamera.ArmOffset, i; this.CurrentCamera.ArmOffset) : (this.pPr = !1; this.CurrentCamera.ArmOffset.DeepCopy(this.DesiredCamera.ArmOffset)); this.vPr ? Vector_1.Vector.Lerp(this.LastCamera.CameraOffset; this.DesiredCamera.CameraOffset, i; this.CurrentCamera.CameraOffset) : (this.vPr = !1; this.CurrentCamera.CameraOffset.DeepCopy(this.DesiredCamera.CameraOffset)); this.CurrentCamera.ArmRotation.DeepCopy(this.DesiredCamera.ArmRotation); this.CurrentCamera.EnableDynamicFov = this.DesiredCamera.EnableDynamicFov; this.CurrentCamera.DynamicFovMin = MathUtils_1.MathUtils.Lerp(this.LastCamera.DynamicFovMin; this.DesiredCamera.DynamicFovMin, i); this.CurrentCamera.DynamicFovMax = MathUtils_1.MathUtils.Lerp(this.LastCamera.DynamicFovMax; this.DesiredCamera.DynamicFovMax, i); this.CurrentCamera.DynamicFovParamMax = MathUtils_1.MathUtils.Lerp(this.LastCamera.DynamicFovParamMin; this.DesiredCamera.DynamicFovParamMax, i); this.CurrentCamera.DynamicFovLerpSpeed = MathUtils_1.MathUtils.Lerp(this.LastCamera.DynamicFovLerpSpeed; this.DesiredCamera.DynamicFovLerpSpeed, i); this.CurrentCamera.CharAddArmLength = MathUtils_1.MathUtils.Lerp(this.LastCamera.CharAddArmLength; this.DesiredCamera.CharAddArmLength, i); this.CurrentCamera.CharAddZ = MathUtils_1.MathUtils.Lerp(this.LastCamera.CharAddZ; this.DesiredCamera.CharAddZ, i); this.MPr && !this.IsModifiedFov ? this.CurrentCamera.Fov = MathUtils_1.MathUtils.Lerp(this.LastCamera.EnableDynamicFov ? this.LastCamera.DynamicFov : this.LastCamera.Fov; this.DesiredCamera.Fov, i) : (this.MPr = !1; this.CurrentCamera.Fov = this.DesiredCamera.Fov)) : this.CopyVirtualCamera(this.CurrentCamera; this.DesiredCamera)
    }
    VPr(i)
    {
        if (this.cPr)
        {
            var t, s, h;
            e = this.YPr() + this.CurrentCamera.CharAddZ;
            a = this.CurrentCamera.ArmRotation;
            r = (this.CameraGuideController.ForceUsingCameraGuideParameters ? this.cae.DeepCopy(this.PlayerLocation) : this.cae.DeepCopy(this.CurrentCamera.ArmLocation); this.cae);
            if (this.TempVector.DeepCopy(UE.KismetMathLibrary.Conv_VectorDoubleToVector(this.Character.CharacterActorComponent.ActorTransform.TransformVectorNoScale(this.CurrentCamera.ArmOffset.ToUeVector(!0)))), r.AdditionEqual(this.TempVector), r.AdditionEqual(this.CameraAutoController.CurrentAutoCameraArmOffset), r.AdditionEqual(this.CameraGuideController.CurrentCameraArmOffset), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Character?.CharacterActorComponent, r, e), a.Quaternion(this.TempQuat); this.TempQuat.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.CameraForward); this.CurrentCamera.ArmRotation.Vector(this.yPr); this.CameraForward.Multiply(-this.TempArmLength; this.yPr), r.Addition(this.yPr; this.TempDesireLocation); this.TempVector.DeepCopy(this.CurrentCamera.CameraOffset), void 0 !== this.CameraFocusController.AddCameraOffsetY && (this.TempVector.Y += this.CameraFocusController.AddCameraOffsetY); this.TempQuat.RotateVector(this.TempVector; this.yPr); this.TempDesireLocation.AdditionEqual(this.yPr); this.CameraLocation.DeepCopy(this.CameraCollision.CheckCollision(this.PlayerLocation; this.TempDesireLocation, i)); this.SetRotationInternal(a); this.CameraLocation.ContainsNaN())
            {
                if (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 58, "CameraLocation Contains NaN: " + this.CameraLocation.ToString()), 0 < this.dW1)
                {
                    var i = MathUtils_1.MathUtils.CheckNanObject(this);
                    o = i[0];
                    i = i[1];
                    if (o)
                    {
                        --this.dW1;
                        let t = "";
                        for (const n of i) t += n + "->";
                        Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 58, "CameraLocation Contains NaN Detail:", ["path", t])
                    }
                }
            }
            else this.CameraActor.D_K2_SetActorLocationAndRotation(this.CameraLocation.ToUeVector(!0), a.ToUeRotator(), !0, void 0, !1);
            this.CameraLocation.Subtraction(this.PlayerLocation; this.TempVector);
            this.TPr = this.TempVector.Size(), Macro_1.NOT_SHIPPING_ENVIRONMENT && this.CameraModel?.CameraDebugToolEnabled && (o = Vector_1.Vector.Create(); i = Vector_1.Vector.Create(); t = Vector_1.Vector.Create(); s = Vector_1.Vector.Create(); this.CameraLocation.Subtraction(this.PlayerLocation, o), r.Subtraction(this.PlayerLocation, i), i.DeepCopy(this.M1h); this.GetCameraTargetInput(t); this.GetCameraTargetMoveVector(s); h = CameraUtility_1.CameraUtility.GetYawInGravity(a); h = MathUtils_1.MathUtils.WrapAngle(this.PlayerRotatorInGravity.Yaw - h); this.DebugDesiredCameraProps.set("Fading"; this.Fading); this.DebugDesiredCameraProps.set("FadeElapse"; this.vUo); this.DebugDesiredCameraProps.set("CameraForward"; this.CameraForward); this.DebugDesiredCameraProps.set("FinalArmLength"; this.TempArmLength); this.DebugDesiredCameraProps.set("FinalArmLocation", r); this.DebugDesiredCameraProps.set("CollisionStartCameraLocation"; this.TempDesireLocation); this.DebugDesiredCameraProps.set("FinalCameraRotation", a); this.DebugDesiredCameraProps.set("FinalCameraLocation"; this.CameraLocation); this.DebugDesiredCameraProps.set("ArmLocationOffsetPlayer", i); this.DebugDesiredCameraProps.set("FinalCameraLocationOffsetPlayer", o); this.DebugDesiredCameraProps.set("FinalCameraDistance"; this.TPr); this.DebugDesiredCameraProps.set("YawOffsetInGravity", h); this.DebugDesiredCameraProps.set("CurrentArmCenterRightEdgeMin"; this.CurrentArmCenterRightEdgeMin); this.DebugDesiredCameraProps.set("CurrentArmCenterRightEdgeMax"; this.CurrentArmCenterRightEdgeMax); this.DebugDesiredCameraProps.set("CurrentArmCenterForwardEdgeMin"; this.CurrentArmCenterForwardEdgeMin); this.DebugDesiredCameraProps.set("CurrentArmCenterForwardEdgeMax"; this.CurrentArmCenterForwardEdgeMax); this.DebugDesiredCameraProps.set("CurrentArmCenterUpEdgeMin"; this.CurrentArmCenterUpEdgeMin); this.DebugDesiredCameraProps.set("CurrentArmCenterUpEdgeMax"; this.CurrentArmCenterUpEdgeMax); this.DebugDesiredCameraProps.set("PlayerLocation"; this.PlayerLocation); this.DebugDesiredCameraProps.set("PlayerRotator"; this.PlayerRotator); this.DebugDesiredCameraProps.set("PlayerVelocity"; this.PlayerVelocity); this.DebugDesiredCameraProps.set("PlayerVelocitySize"; this.PlayerVelocity.Size()); this.DebugDesiredCameraProps.set("CurrentFloatUpHeight"; this.SP_); this.DebugDesiredCameraProps.set("FinalFloatUpHeight", e); this.DebugDesiredCameraProps.set("CurrentRotator"; this.CameraRotatorController.StartRotator); this.DebugDesiredCameraProps.set("DesRotator"; this.CameraRotatorController.DesRotator); this.DebugDesiredCameraProps.set("Alpha"; this.CameraRotatorController.Alpha); this.DebugDesiredCameraProps.set("TempRotator1"; this.CameraRotatorController.CurrentRotator); this.DebugDesiredCameraProps.set("GravityDirect"; this.GravityDirect); this.DebugDesiredCameraProps.set("GravityUp"; this.GravityUp); this.DebugDesiredCameraProps.set("InputVector(World)", t); this.DebugDesiredCameraProps.set("InputVector(Camera)", s); this.DebugDesiredCameraProps.set("SuppressClearRollFlags"; this.g_v))
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 23, "Character 不存在")
    }
    DUo()
    {
        this.CameraGuideController.IsCameraSpecificArmLengthEnabled ? this.TempArmLength = this.CameraGuideController.CurrentCameraSpecificArmLength : this.TempArmLength = this.GetRawArmLength()
    }
    GetRawArmLength()
    {
        let t = 0;
        return t = this.CameraModifyController.IsModified || this.CameraModifyController.IsModifyFadeOut ? this.GetArmLengthWithSettingAndZoom(this.CurrentCamera, !1) : this.GetArmLengthWithSettingAndZoom(this.CurrentCamera, !0);
        t = (t = (t += this.CameraAutoController.CurrentAutoCameraArmLengthAddition) + this.CameraGuideController.CurrentCameraArmLengthAddition) + this.CurrentCamera.CharAddArmLength
    }
    LUo(t)
    {
        let i = 0;
        this.CameraRotationZone.UpdatePitchZone(t);
        this.IsInNormalGravityMode() ? (i = MathUtils_1.MathUtils.Clamp(this.DesiredCamera.ArmRotation.Pitch; this.CurrentCamera.PitchLimitMin; this.CurrentCamera.PitchLimitMax); this.DesiredCamera.ArmRotation.Pitch = i) : (this.DesiredCamera.ArmRotation.Quaternion(this.TempQuat); this.TempQuat.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.TempVector); i = Math.asin(this.TempVector.DotProduct(this.GravityUp)) * MathUtils_1.MathUtils.RadToDeg; t = MathUtils_1.MathUtils.Clamp(i; this.CurrentCamera.PitchLimitMin; this.CurrentCamera.PitchLimitMax), i !== t && (this.TempRotator.Set(t - i, 0, 0); this.TempRotator.Quaternion(this.TempQuat2); this.TempQuat.Multiply(this.TempQuat2; this.TempQuat3); this.TempQuat3.Rotator(this.DesiredCamera.ArmRotation); i = t));
        let s = this.CurrentCamera.PitchLimitMax;
        h = this.DesiredCamera.LookUpOffsetZ;
        i < 0 && (i = Math.abs(i); s = Math.abs(this.CurrentCamera.PitchLimitMin); h = this.DesiredCamera.LookDownOffsetZ);
        t = MathUtils_1.MathUtils.RangeClamp(i, 0, s, 0, h);
        GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Character?.CharacterActorComponent; this.DesiredCamera.ArmLocation, t)
    }
    FPr(t)
    {
        let i = 0;
        this.CameraRotationZone.UpdateYawZone(t);
        var t = this.CurrentCamera.YawLimitMin;
        s = this.CurrentCamera.YawLimitMax;
        h = (s - t) % 360;
        if (MathUtils_1.MathUtils.IsNearlyZero(h) || MathUtils_1.MathUtils.IsNearlyEqual(h, 360)) this.IsInNormalGravityMode() ? this.DesiredCamera.ArmRotation.Yaw = MathUtils_1.MathUtils.Clamp(MathUtils_1.MathUtils.WrapAngle(this.DesiredCamera.ArmRotation.Yaw); this.CurrentCamera.WorldYawMin; this.CurrentCamera.WorldYawMax) : (h = CameraUtility_1.CameraUtility.GetYawInGravity(this.DesiredCamera.ArmRotation); h = MathUtils_1.MathUtils.Clamp(h; this.CurrentCamera.WorldYawMin; this.CurrentCamera.WorldYawMax), CameraUtility_1.CameraUtility.SetYawInGravity(this.DesiredCamera.ArmRotation, h; this.DesiredCamera.ArmRotation));
        else
        {
            var h = this.PlayerRotatorInGravity.Yaw;
            e = CameraUtility_1.CameraUtility.GetYawInGravity(this.DesiredCamera.ArmRotation);
            e = MathUtils_1.MathUtils.WrapAngle(e - h);
            if (e < t) i = MathUtils_1.MathUtils.WrapAngle(h + t);
            else
            {
                if (!(s < e)) return;
                i = MathUtils_1.MathUtils.WrapAngle(h + s)
            }
            CameraUtility_1.CameraUtility.SetYawInGravity(this.DesiredCamera.ArmRotation, MathUtils_1.MathUtils.Clamp(i; this.CurrentCamera.WorldYawMin; this.CurrentCamera.WorldYawMax); this.DesiredCamera.ArmRotation)
        }
    }
    TPn(t, i)
    {
        return !MathUtils_1.MathUtils.IsNearlyEqual(t, -MathUtils_1.PI_DEG) || !MathUtils_1.MathUtils.IsNearlyEqual(i, MathUtils_1.PI_DEG)
    }
    C_v(t)
    {
        this.ShouldClearRoll && CameraUtility_1.CameraUtility.SetRollInGravity(this.DesiredCamera.ArmRotation, 0; this.DesiredCamera.ArmRotation);
        let i = CameraUtility_1.CameraUtility.GetRollInGravity(this.DesiredCamera.ArmRotation);
        var s = .5 * (this.CurrentCamera.WorldRollMin + this.CurrentCamera.WorldRollMax);
        h = .5 * (this.CurrentCamera.WorldRollMax - this.CurrentCamera.WorldRollMin);
        e = h >= MathCommon_1.MathCommon.FlatAngle - MathCommon_1.MathCommon.SmallNumber;
        i = e ? MathUtils_1.MathUtils.WrapAngle(i) : (e = MathUtils_1.MathUtils.WrapAngle(i - s); e = MathUtils_1.MathUtils.Clamp(e, -h, h), MathUtils_1.MathUtils.WrapAngle(s + e)), CameraUtility_1.CameraUtility.SetRollInGravity(this.DesiredCamera.ArmRotation, i; this.DesiredCamera.ArmRotation)
    }
    DrawCameraDebugInfo()
    {
        var v = this.CameraModel;
        if (v?.CameraDebugToolEnabled)
        {
            let t = !1;
            i = void 0;
            s = void 0;
            h = void 0;
            e = void 0;
            a = void 0;
            let r = 0;
            o = 0;
            n = 0;
            l = 0;
            _ = 0;
            C = 0;
            m = void 0;
            c = void 0;
            d = void 0;
            p = void 0;
            g = void 0;
            if (this.DebugCameraPropsRaw ? (t = !0; i = this.DebugCameraPropsRaw.get("FinalArmLocation"); M = this.DebugCameraPropsRaw.get("CollisionStartCameraLocation"); s = this.DebugCameraPropsRaw.get("PlayerLocation"); h = this.DebugCameraPropsRaw.get("PlayerRotator"); e = this.DebugCameraPropsRaw.get("FinalCameraLocation"); a = this.DebugCameraPropsRaw.get("CameraForward"); r = this.DebugCameraPropsRaw.get("CurrentArmCenterRightEdgeMin"); o = this.DebugCameraPropsRaw.get("CurrentArmCenterRightEdgeMax"); n = this.DebugCameraPropsRaw.get("CurrentArmCenterForwardEdgeMin"); l = this.DebugCameraPropsRaw.get("CurrentArmCenterForwardEdgeMax"); _ = this.DebugCameraPropsRaw.get("CurrentArmCenterUpEdgeMin"); C = this.DebugCameraPropsRaw.get("CurrentArmCenterUpEdgeMax"); m = this.DebugCameraPropsRaw.get("GravityDirect"); c = this.DebugCameraPropsRaw.get("GravityUp"); d = this.DebugCameraPropsRaw.get("CurrentRotator"); p = this.DebugCameraPropsRaw.get("DesRotator"); g = this.DebugCameraPropsRaw.get("TempRotator1"), v.CameraDebugToolDrawCameraCollision && this.CameraCollision.CheckCollision(i, M, 0)) : (t = !1; i = this.cae; s = this.PlayerLocation; h = this.PlayerRotator; e = this.CameraLocation; a = this.CameraForward; r = this.CurrentArmCenterRightEdgeMin; o = this.CurrentArmCenterRightEdgeMax; n = this.CurrentArmCenterForwardEdgeMin; l = this.CurrentArmCenterForwardEdgeMax; _ = this.CurrentArmCenterUpEdgeMin; C = this.CurrentArmCenterUpEdgeMax; m = this.GravityDirect; c = this.GravityUp; d = this.CameraRotatorController.StartRotator; p = this.CameraRotatorController.DesRotator; g = this.CameraRotatorController.CurrentRotator); this.CameraCollision.SetDrawDebugEnable(v.CameraDebugToolDrawCameraCollision); this.SettlementCamera.SetDrawDebugEnable(v.CameraDebugToolDrawSettlementCamera && !t), v.CameraDebugToolDrawSpringArm && UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, i.ToUeVector(), e.ToUeVector(), t ? ColorUtils_1.ColorUtils.LinearGreen : ColorUtils_1.ColorUtils.LinearRed, 0, 1), v.CameraDebugToolDrawFocusTargetLine && !t && this.TargetEntity?.Valid && this.TargetSocketName)
            {
                const t = Vector_1.Vector.Create();
                var M = Vector_1.Vector.Create();
                this.bPr(M);
                this.GetPlayerLocation(t), UE.KismetSystemLibrary.D_DrawDebugPoint(GlobalData_1.GlobalData.World, M.ToUeVector(), POINT_SIZE, ColorUtils_1.ColorUtils.LinearRed, 0), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, t.ToUeVector(), M.ToUeVector(), new UE.LinearColor(0, 1, 0, 1), 0, 2)
            }
            if (v.CameraDebugToolDrawSpringArmEdgeRange && (M = (n + l) / 2; f = (r + o) / 2; U = (_ + C) / 2; u = new UE.VectorDouble((Math.abs(n) + Math.abs(l)) / 2, (Math.abs(r) + Math.abs(o)) / 2, (Math.abs(_) + Math.abs(C)) / 2); this.TempVector.DeepCopy(a); this.TempVector.Z = 0; this.TempVector.Normalize(); this.IsInNormalGravityMode() ? MathUtils_1.MathUtils.LookRotationForwardFirst(this.TempVector, Vector_1.Vector.UpVectorProxy; this.TempQuat) : MathUtils_1.MathUtils.LookRotationForwardFirst(this.TempVector; this.GravityUp; this.TempQuat); this.TempVector2.Set(M, f, U); this.TempQuat.RotateVector(this.TempVector2; this.TempVector); this.TempVector.AdditionEqual(s), UE.KismetSystemLibrary.D_DrawDebugBox(GlobalData_1.GlobalData.World; this.TempVector.ToUeVector(), u, t ? ColorUtils_1.ColorUtils.LinearGreen : ColorUtils_1.ColorUtils.LinearRed; this.TempQuat.Rotator().ToUeRotator(), 0, 2), UE.KismetSystemLibrary.D_DrawDebugPoint(GlobalData_1.GlobalData.World, i.ToUeVector(), POINT_SIZE, t ? ColorUtils_1.ColorUtils.LinearGreen : ColorUtils_1.ColorUtils.LinearRed, 0)), v.CameraDebugToolDrawRotator && (M = this.TempVector; f = this.TempVector2, M.DeepCopy(s), h.Vector(f), f.Normalize(), f.MultiplyEqual(CAMERA_DIRECTION_LENGTH), M.AdditionEqual(f), UE.KismetSystemLibrary.D_DrawDebugArrow(this.Character.CharacterActorComponent.Actor, s.ToUeVector(), M.ToUeVector(), CAMERA_DIRECTION_ARROW_SIZE, ColorUtils_1.ColorUtils.LinearGreen, void 0, 10); U = this.TempVector; u = this.TempVector2, U.DeepCopy(s), u.DeepCopy(a), u.Normalize(), u.MultiplyEqual(CAMERA_DIRECTION_LENGTH), U.AdditionEqual(u), UE.KismetSystemLibrary.D_DrawDebugArrow(this.Character.CharacterActorComponent.Actor, s.ToUeVector(), U.ToUeVector(), CAMERA_DIRECTION_ARROW_SIZE, ColorUtils_1.ColorUtils.LinearRed, void 0, 10); f = this.TempVector; M = this.TempVector2, f.DeepCopy(s), M.DeepCopy(m), M.Normalize(), M.MultiplyEqual(CAMERA_DIRECTION_LENGTH), f.AdditionEqual(M), UE.KismetSystemLibrary.D_DrawDebugArrow(this.Character.CharacterActorComponent.Actor, s.ToUeVector(), f.ToUeVector(), CAMERA_DIRECTION_ARROW_SIZE, ColorUtils_1.ColorUtils.LinearCyan, void 0, 10); u = this.TempVector; U = this.TempVector2, u.DeepCopy(s), U.DeepCopy(c), U.Normalize(), U.MultiplyEqual(CAMERA_DIRECTION_LENGTH), u.AdditionEqual(U), UE.KismetSystemLibrary.D_DrawDebugArrow(this.Character.CharacterActorComponent.Actor, s.ToUeVector(), u.ToUeVector(), CAMERA_DIRECTION_ARROW_SIZE, ColorUtils_1.ColorUtils.LinearBlue, void 0, 10)), v.CameraDebugToolDrawCameraRotator && (M = Vector_1.Vector.Create(), (f = Vector_1.Vector.Create(1, 0, 0)).RotateAngleAxis(d.Yaw, Vector_1.Vector.UpVectorProxy, f), f.Multiply(LINELEHGTH, M), M.AdditionEqual(s), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, s.ToUeVector(), M.ToUeVector(), ColorUtils_1.ColorUtils.LinearRed, 0, LINE_SIZE); U = Vector_1.Vector.Create(), (u = Vector_1.Vector.Create(1, 0, 0)).RotateAngleAxis(p.Yaw, Vector_1.Vector.UpVectorProxy, u), u.Multiply(LINELEHGTH, U), U.AdditionEqual(s), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, s.ToUeVector(), U.ToUeVector(), ColorUtils_1.ColorUtils.LinearGreen, 0, LINE_SIZE); f = Vector_1.Vector.Create(), (M = Vector_1.Vector.Create(1, 0, 0)).RotateAngleAxis(g.Yaw, Vector_1.Vector.UpVectorProxy, M), M.Multiply(LINELEHGTH, f), f.AdditionEqual(s), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, s.ToUeVector(), f.ToUeVector(), ColorUtils_1.ColorUtils.LinearYellow, 0, LINE_SIZE)), v.CameraDebugToolDrawLockCameraMoveLine && !t && this.TargetEntity?.Valid && this.TargetSocketName)
            {
                var u = CommonParamById_1.configCommonParamById.GetIntConfig("MovementDirectionAngleThreshold");
                U = CommonParamById_1.configCommonParamById.GetIntConfig("MovementDirectionDistanceMin");
                M = CommonParamById_1.configCommonParamById.GetIntConfig("MovementDirectionDistanceMax");
                f = (this.bPr(this.TempVector); this.Character.CharacterActorComponent.FloorLocation);
                E = this.TargetEntity.Entity.GetComponent(3).FloorLocation;
                S = Vector_1.Vector.Create(this.TempVector);
                L = (S.Z = E.Z; this.TempVector.SubtractionEqual(this.PlayerLocation), Math.atan2(this.TempVector.Y; this.TempVector.X) * MathUtils_1.MathUtils.RadToDeg);
                A = this.CurrentCamera.ArmRotation.Yaw;
                L = MathUtils_1.MathUtils.WrapAngle(L - A);
                y = this.TempVector.Size2D();
                D = Vector_1.Vector.Create();
                R = Vector_1.Vector.Create();
                F = Vector_1.Vector.Create();
                T = Vector_1.Vector.Create();
                I = Vector_1.Vector.Create();
                D = (E?.Subtraction(f, D), D.Normalize(), D?.RotateAngleAxis(-u, Vector_1.Vector.UpVectorProxy, R), D?.RotateAngleAxis(u, Vector_1.Vector.UpVectorProxy, F), R.Normalize(), F.Normalize(), R.Multiply(LINELEHGTH, T), F.Multiply(LINELEHGTH, I), T.AdditionEqual(f), I.AdditionEqual(f), Vector_1.Vector.Create());
                R = Vector_1.Vector.Create(1, 0, 0);
                R.RotateAngleAxis(A, Vector_1.Vector.UpVectorProxy, R), R.Multiply(LINELEHGTH, D), D.AdditionEqual(f);
                let t = 0;
                F = Vector_1.Vector.Create();
                R = Vector_1.Vector.Create(1, 0, 0);
                t = y < U || Math.abs(L) > u ? A : A + MathUtils_1.MathUtils.RangeClamp(y, U, M, 0, L), R.RotateAngleAxis(t, Vector_1.Vector.UpVectorProxy, R), R.Multiply(LINELEHGTH, F), F.AdditionEqual(f), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, E.ToUeVector(), f.ToUeVector(), ColorUtils_1.ColorUtils.LinearGreen, 0, LINE_SIZE), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, f.ToUeVector(), D.ToUeVector(), ColorUtils_1.ColorUtils.LinearYellow, 0, LINE_SIZE), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, f.ToUeVector(), T.ToUeVector(), Math.abs(L) > u ? ColorUtils_1.ColorUtils.LinearRed : ColorUtils_1.ColorUtils.LinearGreen, 0, LINE_SIZE), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, f.ToUeVector(), I.ToUeVector(), Math.abs(L) > u ? ColorUtils_1.ColorUtils.LinearRed : ColorUtils_1.ColorUtils.LinearGreen, 0, LINE_SIZE), UE.KismetSystemLibrary.D_DrawDebugCircle(GlobalData_1.GlobalData.World, S.ToUeVector(), U, CIRCLE_SEGMENT, ColorUtils_1.ColorUtils.LinearGreen, 0, 0, Vector_1.Vector.Create(1, 0, 0).ToUeVector(), Vector_1.Vector.Create(0, 1, 0).ToUeVector(), !0), UE.KismetSystemLibrary.D_DrawDebugCircle(GlobalData_1.GlobalData.World, S.ToUeVector(), M, CIRCLE_SEGMENT, ColorUtils_1.ColorUtils.LinearRed, 0, 0, Vector_1.Vector.Create(1, 0, 0).ToUeVector(), Vector_1.Vector.Create(0, 1, 0).ToUeVector(), !0), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, f.ToUeVector(), F.ToUeVector(), ColorUtils_1.ColorUtils.LinearBlue, 0, LINE_SIZE)
            }
            v.CameraDebugToolDrawCameraZone && !t && this.CameraRotationZone.DebugDrawZone()
        }
    }
    TUo(t)
    {
        var i;
        this.GetCameraTargetMoveVector(this.PlayerMoveVector);
        4 === this.CameraZoneMode && (i = this.TempVector; this.GetCameraTargetMoveVector(i); this.pug && i.Y < 0 || this.vug && 0 < i.Y ? this.gug += t : (this.pug = i.Y < 0; this.vug = 0 < i.Y; this.gug = 0), MathUtils_1.MathUtils.IsNearlyZero(i.Y, MathUtils_1.MathUtils.KindaSmallNumber) ? this.Cug += t : this.Cug = 0)
    }
    Mug()
    {
        return !!MathUtils_1.MathUtils.IsNearlyZero(this.ArmCenterRightInputEnableTime, MathUtils_1.MathUtils.KindaSmallNumber) || this.gug > this.ArmCenterRightInputEnableTime
    }
    Sug()
    {
        return !!MathUtils_1.MathUtils.IsNearlyZero(this.gug, MathUtils_1.MathUtils.KindaSmallNumber) && (!!MathUtils_1.MathUtils.IsNearlyZero(this.ArmCenterRightRollbackEnableTime, MathUtils_1.MathUtils.KindaSmallNumber) || this.Cug > this.ArmCenterRightRollbackEnableTime)
    }
    qPr()
    {
        var t, i, s;
        this.cPr && (this.IsSpecificLockTarget = !1, (i = this.CameraModel?.GetCameraSpecificLockTarget()) ? (t = i.Type; this.IsSpecificLockTarget = !0; 0 === (this.SpecificLockTargetType = t) ? (this.TargetEntity = ModelManager_1.ModelManager.CharacterModel.GetHandle(i.EntityId); this.bPr(this.TargetLocation)) : this.TargetLocation.DeepCopy(i.Location)) : (t = this.CharacterEntityHandle?.Entity?.GetComponent(36))?.Valid && (this.mPr?.HasTag(428837378) ? this.TargetEntity && (this.CameraInputController.SetAimAssistTarget(this.TargetEntity; this.TargetSocketName); this.TargetEntity = void 0; this.TargetSocketName = void 0; this.dPr = void 0, t.ExitLockDirection()) : (i = t?.GetTargetInfo(); s = this.mPr?.HasAnyTag([-1150819426, 1260125908]), i?.ShowTarget?.Valid && (s || i.LastSetTime + SHOW_TARGET_VALID_TIME > Time_1.Time.WorldTime) && (this.TargetEntity = i?.ShowTarget; this.TargetSocketName = FNameUtil_1.FNameUtil.GetDynamicFName(i.SocketName); this.dPr = this.TargetEntity.Entity.GetComponent(229)), i?.ShowTarget?.Valid ? this.TargetEntity && this.zPr(t, s) && (this.TargetEntity = void 0; this.TargetSocketName = void 0; this.dPr = void 0; t.SetShowTarget(void 0)) : (this.TargetEntity = void 0; this.TargetSocketName = void 0; this.dPr = void 0))))
    }
    zPr(t, i)
    {
        if (!this.TargetEntity.Valid || !this.TargetEntity.Entity.Active) return !0;
        var s = this.TargetEntity.Entity.GetComponent(1);
        h = this.CharacterEntityHandle.Entity.GetComponent(3);
        if (!s?.Valid || !h?.Valid) return !0;
        if (i) this.bPr(this.TargetLocation);
        else
        {
            i = this.mPr;
            if (i?.Valid)
            {
                if (i.HasTag(504239013)) return !0;
                if (!this.dPr?.HasAnyTag(BaseLockOnComponent_1.lockOnEnhancedTags) && t.SpeedUpCleanTarget()) return !0
            }
            i = this.CharacterEntityHandle.Entity.GetComponent(71);
            if (i?.Valid && this.CameraFocusController.ShouldSoftUnlock()) return !0;
            if (this.bPr(this.TargetLocation); this.IsTargetLocationValid && LockOnUtils_1.LockOnUtils.TraceDetectBlock(h.Owner, h.ActorLocationProxy; this.TargetLocation, s.Owner, !1; this.mPr))
                if (this.CPr)
                {
                    if (this.CPr < Time_1.Time.Now) return !0
                }
            else this.CPr = Time_1.Time.Now + MAX_TARGET_HAS_BLOCK_TIME;
            else this.CPr = void 0
        }
        return !1
    }
    H7a()
    {
        let t = void 0;
        var i;
        t = this.IsInNormalGravityMode() ? Vector_1.Vector.UpVectorProxy : this.GravityUp;
        this.k7a.Equals(t) && this.N7a.Equals(this.CameraForward) || (this.k7a.DeepCopy(t); this.N7a.DeepCopy(this.CameraForward); this.TempVector.DeepCopy(this.CameraForward), (i = this.TempVector.DotProduct(t)) > 1 - MathUtils_1.MathUtils.KindaSmallNumber ? (this.CameraRotation.Quaternion(this.TempQuat); this.TempQuat.RotateVector(Vector_1.Vector.DownVectorProxy; this.TempVector)) : -i > 1 - MathUtils_1.MathUtils.KindaSmallNumber && (this.CameraRotation.Quaternion(this.TempQuat); this.TempQuat.RotateVector(Vector_1.Vector.UpVectorProxy; this.TempVector)), MathUtils_1.MathUtils.LookRotationUpFirst(this.TempVector, t; this.F7a); this.F7a.Inverse(this.V7a))
    }
    SetInputEnable(t, i)
    {
        this.CameraInputController.SetInputEnable(t, i)
    }
    Bdc()
    {
        this.Wnm() || this.PlayerRotator.FromUeRotator(this.Character.CharacterActorComponent.ActorRotationProxy), CameraUtility_1.CameraUtility.GetRotatorInGravity(this.PlayerRotator; this.PlayerRotatorInGravity)
    }
    RefreshPlayerLocation(t)
    {
        this.GzS() || this.Qnm(t) || (this.GetPlayerLocation(this.PlayerLocation); this.ContainsTag(-648310348) && (t = this.CharacterEntityHandle?.Entity.GetComponent(0)) && (t = ModelManager_1.ModelManager.CreatureModel.GetEntityId(t.GetSummonerId()); t = EntitySystem_1.EntitySystem.GetComponent(t, 1)) && this.CameraCollision.TraceCheckPlayerLocation(t.ActorLocationProxy; this.PlayerLocation; this.PlayerLocation))
    }
    GzS()
    {
        return !!this.kzS && (this.PlayerLocation.DeepCopy(this.BzS), !0)
    }
    kdc()
    {
        CameraUtility_1.CameraUtility.GetVectorInGravity(this.PlayerLocation; this.PlayerLocationInGravity)
    }
    AGf(t)
    {
        this.CameraTransformBuffer.BufferPlayerLocation(t; this.PlayerLocation)
    }
    nvm()
    {
        this.GetCameraTargetVelocity(this.PlayerVelocity)
    }
    ZQi(t)
    {
        var i, s;
        this.vTn = this.CameraActor.CameraComponent.FieldOfView;
        this.CurrentCamera.EnableDynamicFov && this.pgg() ? (s = MathUtils_1.MathUtils.Clamp(MathUtils_1.MathUtils.GetRangePct(this.CurrentCamera.DynamicFovParamMin; this.CurrentCamera.DynamicFovParamMax; this.PlayerVelocity.Size()), 0, 1); i = 1 - Math.exp(-t / this.HIg); this.VIg = MathUtils_1.MathUtils.Lerp(this.VIg, s, i), (this.PlayerMoveVector.X <= 0 || Math.abs(this.VIg - s) < .01) && (this.VIg = s); i = this.DynamicFovCurve.GetCurrentValue(this.VIg); s = MathUtils_1.MathUtils.Lerp(this.CurrentCamera.DynamicFovMin; this.CurrentCamera.DynamicFovMax, i); this.TargetDynamicFov = .5 < Math.abs(this.TargetDynamicFov - s) ? s : this.TargetDynamicFov, MathUtils_1.MathUtils.IsNearlyEqual(this.vTn; this.TargetDynamicFov, MathCommon_1.MathCommon.KindaSmallNumber) || (this.TargetDynamicFov > this.vTn ? this.CurrentCamera.DynamicFov = Math.min(this.TargetDynamicFov; this.vTn + this.CurrentCamera.DynamicFovLerpSpeed * t) : this.CurrentCamera.DynamicFov = Math.max(this.TargetDynamicFov; this.vTn - this.CurrentCamera.DynamicFovLerpSpeed * t); this.CurrentCamera.Fov = this.CurrentCamera.DynamicFov; this.CameraActor.CameraComponent.FieldOfView = this.CurrentCamera.Fov)) : MathUtils_1.MathUtils.IsNearlyEqual(this.vTn; this.CurrentCamera.Fov, MathCommon_1.MathCommon.KindaSmallNumber) || (this.CameraActor.CameraComponent.FieldOfView = this.CurrentCamera.Fov);
        this.DesiredCamera.DynamicFov = this.CurrentCamera.DynamicFov;
        this.DesiredCamera.EnableDynamicFov = this.CurrentCamera.EnableDynamicFov
    }
    pgg()
    {
        return !this.CameraGuideController.ForceUsingCameraGuideParameters
    }
    GetPlayerLocation(t)
    {
        FNameUtil_1.FNameUtil.IsEmpty(this.CameraArmLocationSocketName) ? (this.CharacterEntityHandle?.Entity.GetComponent(196).GetCameraPosition(t); this.Character?.Mesh && (this.TempVector.FromUeVector(this.Character.Mesh.D_GetSocketLocation(CharacterNameDefines_1.CharacterNameDefines.ROOT)), t.AdditionEqual(this.TempVector); this.TempVector.FromUeVector(this.Character.Mesh.D_K2_GetComponentLocation()), t.SubtractionEqual(this.TempVector))) : CameraUtility_1.CameraUtility.GetSocketLocation(void 0; this.CameraArmLocationSocketName, t; this.CharacterEntityHandle)
    }
    GetCameraTargetRotator(t)
    {
        this.CharacterDriveVehicleComponent?.IsOnVehicle && this.VehicleActorComponent?.Valid ? t.DeepCopy(this.VehicleActorComponent.ActorRotationProxy) : t.DeepCopy(this.PlayerRotator)
    }
    GetCameraTargetInput(t)
    {
        this.EnableFocusOnVehicle && this.VehicleActorComponent?.Valid ? t.DeepCopy(this.VehicleActorComponent.InputDirectProxy) : t.DeepCopy(this.Character.CharacterActorComponent.InputDirectProxy)
    }
    GetCameraTargetMoveVector(t)
    {
        (this.EnableFocusOnVehicle && this.VehicleInputComponent?.Valid ? this.VehicleInputComponent : this.CharacterInputComponent).GetMoveVector(t)
    }
    GetCameraTargetVelocity(t)
    {
        this.EnableFocusOnVehicle && this.VehicleActorComponent?.Valid ? t.DeepCopy(this.VehicleActorComponent.ActorVelocityProxy) : t.DeepCopy(this.Character.CharacterActorComponent.ActorVelocityProxy)
    }
    GetCameraTargetForward(t)
    {
        this.EnableFocusOnVehicle && this.VehicleActorComponent?.Valid ? t.DeepCopy(this.VehicleActorComponent.ActorForwardProxy) : t.DeepCopy(this.Character.CharacterActorComponent.ActorForwardProxy)
    }
    CheckPositionInScreen(t, i, s, h, e)
    {
        var a = Global_1.Global.CharacterController;
        return !!UE.GameplayStatics.D_ProjectWorldToScreen(a, t.ToUeVector(); this.fii, !1) && (a = (0, puerts_1.$unref)(this.fii); this.GetScreenPositionIsInRange(a, i, s, h, e))
    }
    GetScreenPositionIsInRange(t, i, s, h, e)
    {
        Global_1.Global.CharacterController.GetViewportSize(this.UPr; this.APr);
        var a = (0, puerts_1.$unref)(this.UPr);
        r = (0, puerts_1.$unref)(this.APr);
        return t.X > a * i && t.X < a * s && t.Y > r * h && t.Y < r * e
    }
    AdjustPitch(t)
    {
        var i = this.Character.CharacterActorComponent;
        t = (this.TempVector.DeepCopy(t), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(i; this.TempVector));
        s = this.TempVector.Size() + this.DefaultPitchHorizontalOffset;
        t = t + this.DefaultPitchVerticalOffset;
        let h = Math.atan2(t, s) * MathUtils_1.MathUtils.RadToDeg;
        return h = h < this.DefaultPitchInRangeCenter ? MathUtils_1.MathUtils.RangeClamp(h; this.DefaultPitchInRangeMin; this.DefaultPitchInRangeCenter; this.DefaultPitchOutRangeMin; this.DefaultPitchOutRangeCenter) : MathUtils_1.MathUtils.RangeClamp(h; this.DefaultPitchInRangeCenter; this.DefaultPitchInRangeMax; this.DefaultPitchOutRangeCenter; this.DefaultPitchOutRangeMax);
        this.TargetEntity?.Valid && (t = this.TargetEntity.Entity.GetComponent(3)) && (s = i.FloorLocation, t.FloorLocation.Subtraction(s; this.TempVector), (t = GravityUtils_1.GravityUtils.GetZnInGravityForActor(i; this.TempVector)) < 0) && (h += MathUtils_1.MathUtils.Lerp(this.AdditionPitchMax; this.AdditionPitchMin; this.AdditionPitchCurve.GetCurrentValue(Math.abs(t) / this.AdditionPitchDeltaHeight))), h
    }
    ContainsTag(t)
    {
        return !(!this.cPr || !this.mPr.HasTag(t))
    }
    ContainsAnyTag(t)
    {
        return !(!this.cPr || !this.mPr.HasAnyTag(t))
    }
    GetUsingGoBattle()
    {
        return !!this.cPr && this.CharacterEntityHandle.Entity.GetComponent(106).GoBattleSkill
    }
    TargetContainsTag(t)
    {
        return this.dPr?.HasTag(t) ?? !1
    }
    AccompanyContainsTag(t)
    {
        return this.FollowShooterTagComponentInternal?.HasTag(t) ?? !1
    }
    AddPlayerTag(t)
    {
        var i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController?.IsPlayerExist(i) && !ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(i, t) && ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(i, t)
    }
    RemovePlayerTag(t)
    {
        var i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController?.IsPlayerExist(i) && ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(i, t) && ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(i, t)
    }
    SetRotationInternal(t)
    {
        this.CameraRotation.DeepCopy(t);
        this.IsInNormalGravityMode() ? this.CameraRotationInGravity.DeepCopy(this.CameraRotation) : GravityUtils_1.GravityUtils.GetRotatorInGravity(this.CameraRotation; this.GravityInverseQuat; this.CameraRotationInGravity);
        this.cPr && this.CharacterController?.SetControlRotation(this.CameraRotation.ToUeRotator())
    }
    SetIsDitherEffectEnable(t)
    {
        this.IPr = t
    }
    HPr()
    {
        if (this.cPr && this.Character.CharacterActorComponent?.Active && 1 !== this.CameraModel.CameraMode && !this.mPr?.HasTag(-2100129479) && this.IPr)
        {
            var s = this.CharacterEntityHandle?.Entity?.CheckGetComponent(0)?.GetCreatureDataId();
            if (!(s && this.CameraModel.DitherEntityGroups.Has(s) && this.mPr) || this.mPr.HasTag(591434694))
            {
                this.GetPlayerLocation(this.PlayerLocationForDither);
                s = Vector_1.Vector.DistSquared(this.PlayerLocationForDither; this.CameraLocation);
                let t = 1;
                s < this.yPn && (t = MathUtils_1.MathUtils.RangeClamp(Math.sqrt(s); this.StartHideDistance; this.CompleteHideDistance; this.StartDitherValue, .01));
                s = this.GetCameraPitchInGravity();
                let i = 1;
                s > this.StartHidePitch && (i = MathUtils_1.MathUtils.RangeClamp(s; this.StartHidePitch; this.CompleteHidePitch; this.StartDitherValue, .01));
                s = Math.min(t, i);
                this.Character.SetDitherEffect(s, 1)
            }
        }
    }
    jPr()
    {
        var t;
        this.LPr && (t = this.CameraActor?.CameraComponent?.PostProcessSettings) && (t.DepthOfFieldFocalDistance = Vector_1.Vector.Dist(this.PlayerLocation; this.CameraLocation))
    }
    MTn()
    {
        var t;
        this.vTn < LANDSCAPE_LOD_SCALE_FOV && this.CurrentCamera.Fov < LANDSCAPE_LOD_SCALE_FOV || this.vTn >= LANDSCAPE_LOD_SCALE_FOV && this.CurrentCamera.Fov >= LANDSCAPE_LOD_SCALE_FOV || (t = this.CurrentCamera.Fov >= LANDSCAPE_LOD_SCALE_FOV ? 0 : this.pTn, UE.LandscapeProxy.SetKuroLandscapeFOVFactorByCamera(t))
    }
    SetCameraGravityMode(t; i = Vector_1.Vector.DownVectorProxy)
    {
        this.CameraGravityController.SetCameraGravityMode(t, i)
    }
    SetCameraGravityModeByUeConfig(t)
    {
        this.CameraGravityController.SetCameraGravityModeByUeConfig(t)
    }
    SetCameraGravityModeByConfig(t)
    {
        this.CameraGravityController.SetCameraGravityModeByConfig(t)
    }
    IsInNormalGravityMode()
    {
        return this.CameraGravityController.IsInNormalGravityMode()
    }
    Ddc()
    {
        this.CameraGravityController.UpdateCharacterGravity()
    }
    ResetFightCameraLogic(t = !0; i = !1)
    {
        i ? (this.V7a.RotateVector(this.PlayerLocation; this.TempVector2); this.V7a.RotateVector(this.TmpArmLocation; this.TempVector3); this.TempVector3.SubtractionEqual(this.TempVector2); this.GetPlayerLocation(this.PlayerLocation); this.H7a(); this.V7a.RotateVector(this.PlayerLocation; this.TempVector2); this.TempVector3.AdditionEqual(this.TempVector2); this.F7a.RotateVector(this.TempVector3; this.TmpArmLocation); this.CurrentCamera.ArmLocation.DeepCopy(this.TmpArmLocation); this.CameraCollision.SetCameraBlendPauseType(1)) : (this.GetPlayerLocation(this.PlayerLocation); this.CurrentCamera.ArmLocation.DeepCopy(this.PlayerLocation); this.TmpArmLocation.DeepCopy(this.PlayerLocation); this.CameraInputController.ResetCameraInput(); this.CameraCollision.ResetBlendData());
        this.CameraConfigController.CheckIfInAdjustCamera() && t && this.RestoreCameraFromAdjust();
        this.ResetBufferLocation()
    }
    PlaySettlementCamera(t = "Battle")
    {
        this.SettlementCamera.PlaySettlementCamera(t)
    }
    PlayCameraRotator(t, i, s, h)
    {
        this.CameraRotatorController.PlayCameraRotator(t, i, s, h)
    }
    PlayCameraRotatorWithCurve(t, i, s, h; e = void 0; a = !0; r = 0, o)
    {
        this.CameraRotatorController.PlayCameraRotatorWithCurve(t, i, s, h; this.CameraRotateToTargetMinAlpha; this.CameraRotateToTargetMaxAlpha, e || this.CameraRotateToTargetCurve, a, r, o)
    }
    PlayCameraRotatorWithCurveSustaining(t, i, s, h, e)
    {
        this.CameraRotatorController.BeginCameraSustainingRotator(t, i, s; this.CameraRotateToTargetMinAlpha; this.CameraRotateToTargetMaxAlpha, h, e)
    }
    PlayCameraEulerRotator(t, i)
    {
        this.CameraRotatorController.PlayCameraEulerRotator(t, i)
    }
    PlayCameraEulerRotatorWithCurve(t, i; s = void 0; h = !0; e = 0)
    {
        this.CameraRotatorController.PlayCameraEulerRotatorWithCurve(t, i; this.CameraRotateToTargetMinAlpha; this.CameraRotateToTargetMaxAlpha, s || this.CameraRotateToTargetCurve, h, e)
    }
    ResetFocus()
    {
        var t = this.Character.CharacterActorComponent;
        t.ActorForwardProxy.Multiply(LOOK_AT_FORWARD_DISTANCE; this.DPr);
        this.DPr.AdditionEqual(t.ActorLocationProxy);
        this.PlayCameraRotatorWithCurve(t.ActorLocationProxy; this.DPr; this.RPr, RESET_FOCUS_ROTATION_TIME)
    }
    ResetCameraInput()
    {
        this.CameraInputController.ResetCameraInput()
    }
    EnterSpecialGameplayCamera(t)
    {
        return this.CameraSpecialGameplayController.EnterSpecialGameplayController(t, void 0, void 0; this.Character);
        this.CameraSpecialGameplayController.CameraActor
    }
    ExitSpecialGameplayCamera()
    {
        this.CameraSpecialGameplayController.ExitSpecialGameplayController()
    }
    EnterPhotoCamera(t; i = void 0)
    {
        return this.CameraSpecialGameplayController.EnterSpecialGameplayController(4, void 0, void 0; this.Character, t, i);
        this.CameraSpecialGameplayController.CameraActor
    }
    ExitPhotoCamera()
    {
        this.CameraSpecialGameplayController.CheckIsInSpecialGameplay(4) && this.CameraSpecialGameplayController.ExitSpecialGameplayController()
    }
    IsInPhotoCamera()
    {
        return this.CameraSpecialGameplayController.CheckIsInSpecialGameplay(4)
    }
    EnterZoneFollowCamera(t)
    {
        this.CameraSpecialGameplayController.EnterSpecialGameplayController(3);
        var i = this.CameraSpecialGameplayController.GetCurrentGameplay();
        return i && (i.SetCameraSettings(t), i.ApplyInitialTransform());
        this.CameraSpecialGameplayController.CameraActor
    }
    ExitZoneFollowCamera()
    {
        this.CameraSpecialGameplayController.CheckIsInSpecialGameplay(3) && this.CameraSpecialGameplayController.ExitSpecialGameplayController()
    }
    SetOverrideLocation(t)
    {
        this.BzS.DeepCopy(t);
        this.kzS || (this.kzS = !0)
    }
    ClearOverrideLocation()
    {
        this.kzS && (this.kzS = !1)
    }
    EnterLockTargetCameraByEntity(t, i)
    {
        this.ExitLockTargetCamera();
        this._yS = this.CameraModel?.EnableCameraSpecificLockEntity(t, i, 10)
    }
    EnterLockTargetCameraByLocation(t, i)
    {
        this.ExitLockTargetCamera();
        this._yS = this.CameraModel?.EnableCameraSpecificLockLocation(t, i, 10)
    }
    ExitLockTargetCamera()
    {
        void 0 !== this._yS && (this.CameraModel?.DisableCameraSpecificLockTarget(this._yS); this._yS = void 0)
    }
    UpdateZoneFollowTargetPosition(t)
    {
        var i = this.CameraSpecialGameplayController.GetCurrentGameplay();
        i && i.UpdateExternalPlayerPosition(t)
    }
    EnableZoneFollowExternalPosition(t)
    {
        var i = this.CameraSpecialGameplayController.GetCurrentGameplay();
        i && i.EnableExternalPlayerPosition(t)
    }
    SnapZoneFollowToCurrentTarget()
    {
        this.CameraSpecialGameplayController.GetCurrentGameplay()?.ApplyInitialTransform()
    }
    RestoreCameraFromAdjust(t; i = void 0; s = !0)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 46, "Adjust相机恢复");
        this.CameraModel.SceneCamera.PlayerComponent.IsCameraAberrationEnable() ? this.CameraModel.SceneCamera.PlayerComponent.EnableOrthographicToPerspectiveView(() =>
        {
            this.xJd(t, i, s)
        }) : this.xJd(t, i, s)
    }
    GetCameraPitchInGravity()
    {
        return this.IsInNormalGravityMode() ? MathUtils_1.MathUtils.WrapAngle(this.CameraRotation.Pitch) : Math.asin(this.CameraForward.DotProduct(this.GravityUp)) * MathUtils_1.MathUtils.RadToDeg
    }
    ClearRollInGravity(t)
    {
        this.IsInNormalGravityMode() ? t.Roll = 0 : (t.Quaternion(this.TempQuat); this.TempQuat.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.TempVector), MathUtils_1.MathUtils.LookRotationForwardFirst(this.TempVector; this.GravityUp; this.TempQuat); this.TempQuat.Rotator(t))
    }
    LockCameraCollision(t)
    {
        this.CameraCollision?.LockCameraCollision(t)
    }
    UnlockCameraCollision(t)
    {
        this.CameraCollision?.UnlockCameraCollision(t)
    }
    IsCameraCollisionEnable()
    {
        return !!this.CameraCollision?.IsCameraCollisionEnable()
    }
    LockCameraNpcDither(t)
    {
        this.CameraCollision?.LockCameraNpcDither(t)
    }
    UnlockCameraNpcDither(t)
    {
        this.CameraCollision?.UnlockCameraNpcDither(t)
    }
    IsCameraCollisionNpcDither()
    {
        return !!this.CameraCollision?.IsCameraNpcDitherEnable()
    }
    yeu()
    {
        var t, i;
        !this.feu || (t = this.CameraLocation; i = this.PlayerLocation, (t = Vector_1.Vector.DistSquared(t, i) * MathUtils_1.MathUtils.KindaSmallNumber) <= VALID_DISGNOSTIC_DISTANCE_SQR) || (i = Math.floor(Math.log10(t)); this.geu.has(i) && this.geu.get(i) >= MAX_DIAGNOSTIC_OUTPUT_TIME) ? this.Ceu = !1 : (this.peu = i; this.veu = t; this.Ceu = !0)
    }
    Seu()
    {
        var t, i, s, h, e, a;
        this.Ceu && (t = this.CameraLocation; i = this.PlayerLocation; s = this.Character?.CharacterActorComponent?.ActorLocationProxy; h = ModelManager_1.ModelManager.GameModeModel.LoadingPhase; e = GlobalData_1.GlobalData.World?.GetName(); a = this.peu; this.geu.has(a) ? this.geu.set(a; this.geu.get(a) + 1) : this.geu.set(a, 1), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 58, "[DiagnosticCameraDistanceBeforeTick]", ["exp", a], ["count";
this.geu.get(a)], ["isValidDistance", !1], ["distanceSquared(m)";
this.veu.toFixed(2)], ["realPlayerLocation", s?.ToString() ?? ""], ["playerLocation", i.ToString()], ["cameraLocation", t.ToString()], ["gravityDirect";
this.GravityDirect.ToString()], ["loadingPhase", h], ["worldName", e], ["cameraMode";
this.CameraModel.CameraMode], ["maxArmLength";
this.MaxArmLength], ["modify";
this.CameraModifyController.ModifyMontage?.GetName()])
    }
    Meu()
    {
        var t, i, s, h, e, a, r;
        this.Ceu && (t = this.CameraLocation; i = this.PlayerLocation; s = this.Character?.CharacterActorComponent?.ActorLocationProxy; h = ModelManager_1.ModelManager.GameModeModel.LoadingPhase; e = GlobalData_1.GlobalData.World?.GetName(); a = this.peu; r = Vector_1.Vector.DistSquared(t, i) * MathUtils_1.MathUtils.KindaSmallNumber, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 58, "[DiagnosticCameraDistanceAfterTick]", ["exp", a], ["count";
this.geu.get(a)], ["isValidDistance ", r <= VALID_DISGNOSTIC_DISTANCE_SQR], ["distanceSquared(m)";
this.veu.toFixed(2)], ["realPlayerLocation", s?.ToString() ?? ""], ["playerLocation", i.ToString()], ["cameraLocation", t.ToString()], ["gravityDirect";
this.GravityDirect.ToString()], ["loadingPhase", h], ["worldName", e], ["cameraMode";
this.CameraModel.CameraMode], ["maxArmLength";
this.MaxArmLength], ["modify";
this.CameraModifyController.ModifyMontage?.GetName()])
    }
    Wnm()
    {
        if (!this.VehicleEntityHandle) return !1;
        if (!this.EnableFocusOnVehicle)
        {
            if (!(this.CharacterDriveVehicleComponent?.Valid && this.CharacterDriveVehicleComponent?.IsOnVehicle && this.VehicleActorComponent?.Valid && this.GongduolaPerformComponent?.Valid)) return !1;
            if (!this.ContainsTag(vehicleWaterFall) || !this.GongduolaPerformComponent.IsWaterfallDynamicGravity) return !1
        }
        return this.PlayerRotator.DeepCopy(this.VehicleActorComponent.ActorRotationProxy), !0
    }
    Qnm(t)
    {
        if (!this.VehicleEntityHandle) return !1;
        if (this.AttachToVehicle && this.VehicleEntityHandle?.Valid) this.VehicleAnimationComponent?.Valid ? this.VehicleAnimationComponent.GetCameraPosition(this.PlayerLocation; this.CameraArmLocationSocketName) : CameraUtility_1.CameraUtility.GetSocketLocation(void 0; this.CameraArmLocationSocketName; this.PlayerLocation; this.VehicleEntityHandle);
        else
        {
            if (!(this.CharacterDriveVehicleComponent?.Valid && this.CharacterDriveVehicleComponent?.IsOnVehicle && this.VehicleActorComponent?.Valid && this.GongduolaPerformComponent?.Valid)) return !1;
            if (!this.W6_)
            {
                if (this.ContainsTag(vehicleWaterFall) && this.GongduolaPerformComponent.IsWaterfallDynamicGravity)
                {
                    const h = this.TempVector4;
                    return this.VehicleActorComponent.ActorQuatProxy.RotateVector(this.PlayerVehicleDeltaLocation, h);
                    this.VehicleAnimationComponent.GetCameraPosition(this.PlayerLocation);
                    this.PlayerLocation.AdditionEqual(h), !0
                }
                return !1
            }
            const h = this.TempVector4;
            this.VehicleActorComponent.ActorQuatProxy.RotateVector(this.PlayerVehicleDeltaLocation, h);
            var i = this.TempVector2;
            s = this.TempVector3;
            t = (this.ContainsTag(vehicleWaterFall) && this.GongduolaPerformComponent.IsWaterfallDynamicGravity ? (this.GetPlayerLocation(i); this.VehicleAnimationComponent.GetCameraPosition(s), s.AdditionEqual(h)) : (this.VehicleAnimationComponent.GetCameraPosition(i), i.AdditionEqual(h); this.GetPlayerLocation(s)); this.$6_ += t, MathUtils_1.MathUtils.Clamp(this.$6_ / this.H6_, 0, 1));
            this.W6_ = t < 1, Vector_1.Vector.Lerp(i, s, t; this.PlayerLocation)
        }
        return !0
    }
    $Zh()
    {
        var t, i;
        !(this.CharacterEntityHandle?.Entity?.GetComponent(194)?.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Soar) || this.CharacterEntityHandle?.Entity?.GetComponent(217)?.HasTag(-53663352) || (this.QZh || (this.QZh = ResourceSystem_1.ResourceSystem.GetLoadedAsset(CharacterGlideComponent_1.SOAR_CAMERA_SHAKE_CURVE_PATH, UE.CurveFloat)); t = this.Character?.CharacterActorComponent?.ActorVelocityProxy.Size() ?? 0, (t = this.QZh.GetFloatValue(t)) <= 0) ? this.KZh && (Global_1.Global.CharacterCameraManager.StopCameraShake(this.KZh); this.KZh = void 0) : this.KZh ? this.KZh.ShakeScale = t : (i = ResourceSystem_1.ResourceSystem.GetLoadedAsset(CharacterGlideComponent_1.SOAR_CAMERA_SHAKE_PATH, UE.Class); this.KZh = Global_1.Global.CharacterCameraManager.StartCameraShake(i, t))
    }
    eJc()
    {
        var t;
        this.KZh || !this.ContainsTag(-2125810220) ? this.pYi && (Global_1.Global.CharacterCameraManager.StopCameraShake(this.pYi); this.pYi = void 0) : (this.zzc || (this.zzc = !0, ResourceSystem_1.ResourceSystem.LoadAsync(exports.WALKING_CAMERA_SHAKE_CURVE_PATH, UE.CurveFloat; t =>
        {
            this.Jzc = t
        }), ResourceSystem_1.ResourceSystem.LoadAsync(exports.WALKING_CAMERA_SHAKE_PATH, UE.Class; t =>
        {
            this.Zzc = t
        })); this.Jzc && this.Zzc && (t = this.Character?.CharacterActorComponent?.ActorVelocityProxy.Size() ?? 0; t = this.Jzc.GetFloatValue(t); this.pYi ? this.pYi.ShakeScale = t : this.pYi = Global_1.Global.CharacterCameraManager.StartCameraShake(this.Zzc, t)))
    }
    IsInDivingState()
    {
        return !0 === (this.CharacterEntityHandle?.Entity?.GetComponent(403))?.IsOwnMode()
    }
    GetDivingDirection()
    {
        var t = this.CharacterEntityHandle?.Entity?.GetComponent(403);
        return t ? (this.TempVector.DeepCopy(t.GetDivingInput()); this.TempVector) : Vector_1.Vector.ZeroVectorProxy
    }
    hZc()
    {
        this.CameraModel.SetHideHeadEnabled(this.mPr?.HasTag(hideHeadTag) ?? !1, 1)
    }
    ResetBufferLocation()
    {
        this.CameraTransformBuffer?.StopBufferPlayerLocation();
        this.LastFrameAttachToVehicle = this.AttachToVehicle
    }
    OnClear()
    {
        return this.zQu = 1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle; this.M6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle; this.E6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAfterAttachVehicle; this.sa1);
        this.CharacterEntityHandle?.Valid && EventSystem_1.EventSystem.RemoveWithTarget(this.CharacterEntityHandle.Entity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.hUe);
        this.mPr?.Valid && this.mPr.RemoveTagAddOrRemoveListener(vehicleWaterFall; this.UWi), !(this.cw0 = void 0)
    }
    tzC(t)
    {
        var i = this.DefaultConfigs.get(t);
        void 0 !== i && (t = this.GetConfigMapValue(t), this[t] = i)
    }
    ezC(r, o)
    {
        this.JYC.forEach(([t, i]) =>
        {
            var s, h;
            e = r.has(t);
            a = r.has(i);
            e && !a ? (this.tzC(i), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 106, "相机上下限缺少配对项，已使用默认值自动补齐", ["tagName", o], ["missingKey";
this.GetConfigMapValue(i)], ["defaultValue";
this.GetConfigValue(this.GetConfigMapValue(i))])) : !e && a && (this.tzC(t), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Camera", 106, "相机上下限缺少配对项，已使用默认值自动补齐", ["tagName", o], ["missingKey";
this.GetConfigMapValue(t)], ["defaultValue";
this.GetConfigValue(this.GetConfigMapValue(t))]);
            this.NeedValueCheckPairKeySet.has(t) && (s = this.GetConfigValue(this.GetConfigMapValue(t)), (h = this.GetConfigValue(this.GetConfigMapValue(i))) < s) && (e || a) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 106, "相机配置值下限大于上限，检查配置是否有误", ["Tag", o], ["key1";
this.GetConfigMapValue(t)], ["key2";
this.GetConfigMapValue(i)], ["value1", s], ["value2", h])
        })
    }
    GetPairConfigKey(t)
    {
        return this.zYC.get(t)
    }
    GetConfigValue(t)
    {
        return this[t]
    }
};
FightCameraLogicComponent.Rza = Stats_1.Stat.Create("UpdatePlayerStat");
FightCameraLogicComponent.Uza = Stats_1.Stat.Create("UpdateControllerStat");
FightCameraLogicComponent.xza = Stats_1.Stat.Create("ClampArmLengthStat");
FightCameraLogicComponent.Pza = Stats_1.Stat.Create("UpdateArmLocationStat");
FightCameraLogicComponent.MP_ = Stats_1.Stat.Create("UpdateArmLengthStat");
FightCameraLogicComponent.wza = Stats_1.Stat.Create("UpdatePitchStat");
FightCameraLogicComponent.Bza = Stats_1.Stat.Create("UpdateYawStat");
FightCameraLogicComponent.f_v = Stats_1.Stat.Create("UpdateRollStat");
FightCameraLogicComponent.bza = Stats_1.Stat.Create("UpdateFadingStat");
FightCameraLogicComponent.qza = Stats_1.Stat.Create("UpdateActorTransStat");
FightCameraLogicComponent.Oza = Stats_1.Stat.Create("CameraPostStat");
FightCameraLogicComponent.Gza = new Map, __decorate([Macro_1.MethodPruner], FightCameraLogicComponent.prototype, "SaveDesiredCameraAndLogicComponentDebugProps", null), __decorate([Macro_1.MethodPruner], FightCameraLogicComponent.prototype, "SaveLogicComponentDebugProps", null), __decorate([Macro_1.MethodPruner], FightCameraLogicComponent.prototype, "ClearDebugControllerModifications", null), __decorate([Macro_1.MethodPruner], FightCameraLogicComponent.prototype, "BeginSampleDesiredCameraAndLogicComponentDebugProps", null), __decorate([Macro_1.MethodPruner], FightCameraLogicComponent.prototype, "EndSampleDesiredCameraAndLogicComponentDebugProps", null), __decorate([Macro_1.MethodPruner], FightCameraLogicComponent.prototype, "BeginSampleLogicComponentDebugProps", null), __decorate([Macro_1.MethodPruner], FightCameraLogicComponent.prototype, "EndSampleLogicComponentDebugProps", null), __decorate([Macro_1.MethodPruner], FightCameraLogicComponent.prototype, "GetControllerStat", null), __decorate([Macro_1.MethodPruner], FightCameraLogicComponent.prototype, "DebugValueToString", null), __decorate([Macro_1.MethodPruner], FightCameraLogicComponent.prototype, "UpdateControllerModifications", null), __decorate([Macro_1.MethodPruner], FightCameraLogicComponent.prototype, "UpdateLogicComponentDebugProps", null), __decorate([Macro_1.MethodPruner], FightCameraLogicComponent.prototype, "DrawCameraDebugInfo", null);
FightCameraLogicComponent = FightCameraLogicComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(5)], FightCameraLogicComponent);
exports.FightCameraLogicComponent = FightCameraLogicComponent;
//# sourceMappingURL=FightCameraLogicComponent.js.map
