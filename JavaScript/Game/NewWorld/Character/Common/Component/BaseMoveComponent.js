"use strict";
var BaseMoveComponent_1;
__decorate = this && this.__decorate || function (t, i, s, e)
{
    var h;
    o = arguments.length;
    r = o < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, s) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, e);
    else
        for (var a = t.length - 1; 0 <= a; a--)(h = t[a]) && (r = (o < 3 ? h(r) : 3 < o ? h(i, s, r) : h(i, s)) || r);
    return 3 < o && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseMoveComponent = exports.GravityScale = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Time_1 = require("../../../../../Core/Common/Time");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
TickSystem_1 = require("../../../../../Core/Tick/TickSystem");
CurveUtils_1 = require("../../../../../Core/Utils/Curve/CurveUtils");
Quat_1 = require("../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon");
TsBaseCharacter_1 = require("../../../../Character/TsBaseCharacter");
TsBaseRoleConfig_1 = require("../../../../Character/TsBaseRoleConfig");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../../GlobalData");
ModelManager_1 = require("../../../../Manager/ModelManager");
GravityUtils_1 = require("../../../../Utils/GravityUtils");
BasePlatform_1 = require("../../../Common/BasePlatform");
CharacterNameDefines_1 = require("../CharacterNameDefines");
CharacterAttributeTypes_1 = require("./Abilities/CharacterAttributeTypes");
CharacterUnifiedStateTypes_1 = require("./Abilities/CharacterUnifiedStateTypes");
CustomMovementDefine_1 = require("./Move/CustomMovementDefine");
MoveToLocationController_1 = require("./Move/MoveToLocationController");
PROFILE_KEY = "CharacterMoveComponent_GetHeightAboveGround";
ROTATION_AIM = 1500;
HEIGHT_DETECT = 500;
ROTATABLE_THREADHOLD = .5;
ROOT_MOTION_ROTATION_BLEND_DURATION = .25;
ROOT_MOTION_ROTATION_BLEND_MAX_START_SPEED = 1200;
BASE_MOVEMENT_VELOCITY_RATE = .2;
SPEED_LOCK_FRAME = 5;
INVALID_FORCE_SPEED = -1e8;
OPEN_DEBUG = !1;
DEFAULT_MAX_FALLING_VELOCITY_2D = 700;
DEFAULT_AIR_CONTROL = .05;
WALK_OFF_LEDGE_DELAY_FRAME = 1;
class VelocityAddition
{
    constructor(t, i, s, e, h, o, r)
    {
        this.ElapsedTime = -0;
        this.Duration = -0;
        this.Velocity = void 0;
        this.CurveFloat = void 0;
        this.MovementMode = -0;
        this.VelocityCurveType = 0;
        this.VelocityCurveMin = -0;
        this.VelocityCurveMax = -0;
        this.ElapsedTime = 0;
        this.Duration = t;
        this.Velocity = i;
        this.CurveFloat = s;
        this.MovementMode = e;
        this.VelocityCurveType = h;
        this.VelocityCurveMin = o;
        this.VelocityCurveMax = r
    }
    VelocityCurveFunc(t)
    {
        let i = t;
        switch (this.VelocityCurveType)
        {
            case 1:
                i = MathUtils_1.MathUtils.BlendEaseIn(this.VelocityCurveMax; this.VelocityCurveMin, t, 2);
                break;
            case 3:
                i = MathUtils_1.MathUtils.BlendEaseIn(this.VelocityCurveMin; this.VelocityCurveMax, t - 1, 2);
                break;
            case 2:
                i = this.VelocityCurveMax + (this.VelocityCurveMin - this.VelocityCurveMax) * t
        }
        return MathUtils_1.MathUtils.Clamp(i, 0, 1)
    }
}
class GravityScale
{
    constructor(t = 0; i = 0; s = 0; e = 0; h = 0; o = 0; r = !1; a = !1)
    {
        this.ScaleUp = t;
        this.ScaleDown = i;
        this.ScaleTop = s;
        this.VelocityTop = e;
        this.Duration = h;
        this.ElapsedTime = o;
        this.ForceVelocityZero = r;
        this.Enable = a
    }
}
exports.GravityScale = GravityScale;
class RotationSetting
{
    constructor()
    {
        this.MinSpeed = 360;
        this.MaxSpeed = 600;
        this.MinOffset = 0;
        this.MaxOffset = 180;
        this.Curve = CurveUtils_1.CurveUtils.DefaultLinear
    }
    ClearObject()
    {
        return this.MinSpeed = 360;
        this.MaxSpeed = 600;
        this.MinOffset = 0;
        this.MaxOffset = 180;
        this.Curve = CurveUtils_1.CurveUtils.DefaultLinear, !0
    }
    UpdateSettings(t)
    {
        this.MinSpeed = t.最小旋转速度;
        this.MaxSpeed = t.最大旋转速度;
        this.MinOffset = t.最小角度差;
        this.MaxOffset = t.最大角度差;
        this.Curve = CurveUtils_1.CurveUtils.CreateCurveByStruct(t.渐变曲线)
    }
    GetMaxSpeed()
    {
        return this.MaxSpeed
    }
    GetMaxOffset()
    {
        return this.MaxOffset
    }
    GetSpeed(t)
    {
        t = (t - this.MinOffset) / (this.MaxOffset - this.MinOffset);
        return this.MinSpeed + this.Curve.GetCurrentValue(t) * (this.MaxSpeed - this.MinSpeed)
    }
}
let BaseMoveComponent = BaseMoveComponent_1 = class BaseMoveComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.IsInputDrivenCharacter = !1;
        this.ActorComp = void 0;
        this.CharacterMovement = void 0;
        this.AnimComp = void 0;
        this.TimeScaleComp = void 0;
        this.MoveControllerInternal = void 0;
        this.HasMoveInput = !1;
        this.ForceExitStateStop = !1;
        this.IsMoving = !1;
        this.Speed = 0;
        this.IsSpecialMove = !1;
        this.NeedRootMotionWhenAttached = !1;
        this.CanMoveWithDistanceInternal = !0;
        this.CanMoveFromInputInternal = !0;
        this.xkS = new Set;
        this.DeltaTimeSeconds = 0;
        this.JumpUpRate = 1;
        this.ConfigChainLengthSquared = -1;
        this.CurrentChainLengthSquared = 0;
        this.ChainCenter = Vector_1.Vector.Create();
        this.TYv = Vector_1.Vector.Create();
        this.RYv = Vector_1.Vector.Create();
        this.RootMotionAfterTickId = TickSystem_1.TickSystem.InvalidId;
        this.LastFrameAnimRootMotionRotateAxis = Vector_1.Vector.Create();
        this.LastFrameAnimRootMotionRotateSpeed = 0;
        this.ForceSpeed = Vector_1.Vector.Create(INVALID_FORCE_SPEED, INVALID_FORCE_SPEED, INVALID_FORCE_SPEED);
        this.Acceleration = Vector_1.Vector.Create();
        this.PreviousVelocity = Vector_1.Vector.Create();
        this.TmpVector = Vector_1.Vector.Create();
        this.TmpVector2 = Vector_1.Vector.Create();
        this.TmpQuat = Quat_1.Quat.Create();
        this.TmpQuat2 = Quat_1.Quat.Create();
        this.TmpQuat3 = Quat_1.Quat.Create();
        this.TmpQuat4 = Quat_1.Quat.Create();
        this.TmpQuat5 = Quat_1.Quat.Create();
        this.TmpRotator = Rotator_1.Rotator.Create();
        this.TmpRotator2 = Rotator_1.Rotator.Create();
        this.TmpRotator3 = Rotator_1.Rotator.Create();
        this.XtE = Rotator_1.Rotator.Create();
        this.YtE = Rotator_1.Rotator.Create();
        this.PreviousAimYaw = 0;
        this.AimYawRate = 0;
        this.RootMotionRotationBlendFromSpeed = -1;
        this.RootMotionRotationBlendElapsed = 0;
        this.IsFallingIntoWater = !1;
        this.JumpFrameCount = 0;
        this.CharHeightAboveGround = -1;
        this.CharHeightAboveGroundDetectHeight = -1;
        this.CharHeightAboveWater = -1;
        this.CharHeightAboveWaterDetectHeight = -1;
        this.CreatureProperty = void 0;
        this.DefaultMovementData = void 0;
        this.MovementDataMap = new Map;
        this.MovementData = void 0;
        this.B2r = void 0;
        this.CurrentMovementRotationSetting = new RotationSetting;
        this.UnifiedStateComponent = void 0;
        this.HasBaseMovement = !1;
        this.OldMovementMode = void 0;
        this.IsHidden = !1;
        this.HasDeltaBaseMovementData = !1;
        this.DeltaBaseMovementOffset = void 0;
        this.DeltaBaseMovementSpeed = void 0;
        this.DeltaConveyBeltSpeed = void 0;
        this.DeltaBaseMovementQuat = Quat_1.Quat.Create();
        this.H__ = void 0;
        this.BasePlatform = void 0;
        this.IsLockedRotation = !1;
        this.CaptureFacingMode = !1;
        this.HasCapturedFacing = !1;
        this.CapturedFacingRotator = Rotator_1.Rotator.Create();
        this.SpeedLockFrame = 0;
        this.OverrideMaxSpeed = 0;
        this.VelocityVector = Vector_1.Vector.Create();
        this.IsStopInternal = !1;
        this.DebugMovementSetting = void 0;
        this.UseDebugMovementSetting = !1;
        this.WalkOffCount = 0;
        this.fzS = 0;
        this.CannotResponseInputCount = 0;
        this.CapsuleOffset = void 0;
        this.SphereTrace = void 0;
        this.WaterSphereTrace = void 0;
        this.AccelerationChangeMoveState = void 0;
        this.AccelerationLerpCurve = void 0;
        this.FallingHorizontalMaxSpeed = DEFAULT_MAX_FALLING_VELOCITY_2D;
        this.DesireMaxAccelerationLerpTime = -0;
        this.MaxAccelerationLerpTime = -0;
        this.uha = !1;
        this.cha = 0;
        this.TurnRate = 1;
        this.IsRegionMoveMode = !1;
        this.GravityDirectInternal = Vector_1.Vector.Create(0, 0, -1);
        this.GravityUpInternal = Vector_1.Vector.Create(0, 0, 1);
        this.IsStandardGravityInternal = !0;
        this.OnDirectionStateChange = (t, i) =>
        {
            this.ResetMovementSetting(i);
            i = this.UnifiedStateComponent?.MoveState;
            this.ResetMaxSpeed(i);
            this.ResetCharacterMovementInfo(i)
        };
        this.OnMoveStateChange = (t, i) =>
        {
            var s = this.UnifiedStateComponent?.DirectionState;
            this.ResetMovementSetting(s);
            this.ResetMaxSpeed(i);
            this.ResetCharacterMovementInfo(i)
        };
        this.OnPositionStateChange = () =>
        {
            var t = this.UnifiedStateComponent?.DirectionState;
            t = (this.ResetMovementSetting(t); this.UnifiedStateComponent?.MoveState);
            this.ResetMaxSpeed(t);
            this.ResetCharacterMovementInfo(t)
        };
        this.JumpDelayTimer = void 0;
        this.GroundedTimeUe = 0;
        this.VelocityAdditionIncId = 1;
        this.VelocityAdditionMap = new Map;
        this.VelocityAdditionMapByMesh = new Map;
        this.AddMoveOffset = void 0;
        this.AddMoveRotation = Rotator_1.Rotator.Create();
        this.CurrentGravityScale = void 0;
        this.mQy = t =>
        {
            this.CharacterMovement?.IsValid() ? (this.LastFrameAnimRootMotionRotateAxis.DeepCopy(this.CharacterMovement.AnimRootMotionRotateAxis); this.LastFrameAnimRootMotionRotateSpeed = this.CharacterMovement.AnimRootMotionRotateSpeed) : (this.LastFrameAnimRootMotionRotateAxis.DeepCopy(Vector_1.Vector.UpVectorProxy); this.LastFrameAnimRootMotionRotateSpeed = 0)
        };
        this.Rzg = !1;
        this.PauseLocks = new Map;
        this.MaxMoveDegree = 0;
        this.InputScale = 1
    }
    ClampOffsetByChain(t)
    {
        var i, s, e;
        return this.ConfigChainLengthSquared < 0 || (i = Math.sqrt(this.ConfigChainLengthSquared); e = this.TYv; this.ActorComp.ActorLocationProxy.Addition(t, e); s = this.RYv; this.ChainCenter.Subtraction(e, s), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.ActorComp, s), (e = s.SizeSquared()) > this.ConfigChainLengthSquared && (e = Math.sqrt(e), s.MultiplyEqual((e - i) / e), t.AdditionEqual(s))), t
    }
    SetForceSpeed(t)
    {
        t.ContainsNaN() && Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "SetForceSpeed Contains NaN", ["speed", t]);
        this.ForceSpeed.DeepCopy(t);
        this.ActorComp && (this.ActorComp.SetActorVelocity(this.ForceSpeed); this.ActorComp.ResetCachedVelocityTime())
    }
    get IsJump()
    {
        return 0 < this.JumpFrameCount
    }
    get DefaultMovementDataReadonly()
    {
        return this.DefaultMovementData
    }
    get CurrentMovementSettings()
    {
        return this.B2r
    }
    set CurrentMovementSettings(t)
    {
        this.B2r = t;
        this.CurrentMovementRotationSetting.UpdateSettings(t.ControllerRotationSpeedSetting);
        this.CharacterMovement && t && this.CharacterMovement.SetKuroMovementSettings(new UE.KuroMovementSetting(t.Acceleration, t.ControllerRotationSpeed, new UE.KuroMovementRotationSetting(t.ControllerRotationSpeedSetting["最大旋转速度"], t.ControllerRotationSpeedSetting["最大角度差"], t.ControllerRotationSpeedSetting["最小旋转速度"], t.ControllerRotationSpeedSetting["最小角度差"], t.ControllerRotationSpeedSetting["渐变曲线"].CurveType, t.ControllerRotationSpeedSetting["渐变曲线"].N), t.FastSwimSpeed, t.GroundFriction, t.MovementCurve, t.NormalSwimSpeed, t.RotationRateCurve, t.RunSpeed, t.SprintSpeed, t.SwingAcceleration, t.SwingSpeed, t.WalkSpeed))
    }
    SetGravityDirectWithoutRotate(t)
    {
        this.SetGravityDirectWithoutRotateByNumber(t.X, t.Y, t.Z)
    }
    SetGravityDirectWithoutRotateByNumber(t, i, s)
    {
        this.TmpVector.X = t;
        this.TmpVector.Y = i;
        this.TmpVector.Z = s;
        this.TmpVector.Normalize() && !this.GravityDirectInternal.Equals(this.TmpVector) && (this.IsStandardGravityInternal = MathUtils_1.MathUtils.IsNearlyEqual(this.TmpVector.Z, -1); this.IsStandardGravityInternal ? this.GravityDirectInternal.Set(0, 0, -1) : this.GravityDirectInternal.DeepCopy(this.TmpVector); this.GravityDirectInternal.UnaryNegation(this.GravityUpInternal); this.CharacterMovement && this.CharacterMovement.Kuro_SetGravityDirect(this.GravityDirectInternal.ToUeVectorOld()); this.ActorComp.ResetGravityRelatedCachedTime(), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.CharGravityDirectChanged; this.GravityDirect; this.IsStandardGravity), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AnyCharGravityDirectChanged; this.Entity; this.GravityDirect; this.IsStandardGravity))
    }
    SetGravityDirectByNumber(t, i, s; e = !0; h = -1)
    {
        this.TmpVector.X = t;
        this.TmpVector.Y = i;
        this.TmpVector.Z = s;
        this.TmpVector.Normalize() && !this.GravityDirectInternal.Equals(this.TmpVector) && (t = 0 < h ? h : Math.acos(Vector_1.Vector.DotProduct(this.GravityDirectInternal; this.TmpVector)) / Math.PI * 500, Quat_1.Quat.FindBetween(this.GravityDirectInternal; this.TmpVector; this.TmpQuat); this.IsStandardGravityInternal = MathUtils_1.MathUtils.IsNearlyEqual(this.TmpVector.Z, -1); this.IsStandardGravityInternal ? this.GravityDirectInternal.Set(0, 0, -1) : this.GravityDirectInternal.DeepCopy(this.TmpVector); this.GravityDirectInternal.UnaryNegation(this.GravityUpInternal); this.CharacterMovement && (this.CharacterMovement.Kuro_SetGravityDirect(this.GravityDirectInternal.ToUeVectorOld()), e) && this.UnifiedStateComponent?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && this.ActorComp?.Actor.KuroSetMovementMode(
        {
            Mode: 3,
            Context: "[BaseMoveComponent.SetGravityDirectByNumber]"
        }); this.ActorComp.ActorUpProxy.DotProduct(this.TmpVector) > MathUtils_1.MathUtils.KindaSmallNumber - 1 && (this.TmpQuat.RotateVector(Vector_1.Vector.UpVectorProxy; this.TmpVector); this.TmpQuat.Multiply(this.ActorComp.ActorQuatProxy; this.TmpQuat2); this.TmpQuat2.Rotator(this.TmpRotator); this.AnimComp ? this.AnimComp.SetLocationAndRotatorWithModelBuffer(this.ActorComp.ActorLocationProxy.ToUeVector(); this.TmpRotator.ToUeRotator(), t, "SetGravity") : this.ActorComp.SetActorRotation(this.TmpRotator.ToUeRotator(), "SetGravity"); this.ActorComp?.IsRoleAndCtrlByMe) && !this.Entity.GetComponent(71)?.IsLocalInput ? (this.TmpQuat.RotateVector(this.ActorComp.InputDirectProxy; this.TmpVector); this.ActorComp.SetInputDirect(this.TmpVector, !0); this.TmpQuat.RotateVector(this.ActorComp.InputFacingProxy; this.TmpVector); this.ActorComp.SetInputFacing(this.TmpVector, !0)) : this.ActorComp.ClearInput(); this.ActorComp.ResetGravityRelatedCachedTime(), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.CharGravityDirectChanged; this.GravityDirect; this.IsStandardGravity), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AnyCharGravityDirectChanged; this.Entity; this.GravityDirect; this.IsStandardGravity))
    }
    SetGravityDirect(t)
    {
        this.SetGravityDirectByNumber(t.X, t.Y, t.Z)
    }
    get GravityDirect()
    {
        return this.GravityDirectInternal
    }
    get GravityUp()
    {
        return this.GravityUpInternal.Equals(Vector_1.Vector.ZeroVectorProxy) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 4, "GravityUp is zero"), Vector_1.Vector.UpVectorProxy) : this.GravityUpInternal
    }
    get IsStandardGravity()
    {
        return this.IsStandardGravityInternal
    }
    set AccelerationLerpTime(t)
    {
        this.DesireMaxAccelerationLerpTime = t;
        this.MaxAccelerationLerpTime = t
    }
    get AccelerationLerpTime()
    {
        return this.DesireMaxAccelerationLerpTime
    }
    SetFallingHorizontalMaxSpeed(t)
    {
        this.FallingHorizontalMaxSpeed = t
    }
    ClearFallingHorizontalMaxSpeed()
    {
        this.FallingHorizontalMaxSpeed = DEFAULT_MAX_FALLING_VELOCITY_2D
    }
    OnInit(t)
    {
        return this.IsStandardGravityInternal = !0;
        this.GravityDirectInternal.Set(0, 0, -1);
        this.GravityUpInternal.Set(0, 0, 1), !0
    }
    OnStart()
    {
        return this.TimeScaleComp = this.Entity.GetComponent(140), !0
    }
    SetUseDebugMovementSetting(t)
    {
        this.UseDebugMovementSetting = t
    }
    SetDebugMovementSetting(t)
    {
        this.DebugMovementSetting = t
    }
    ApplyDebugMovementSetting()
    {
        this.CurrentMovementSettings = this.DebugMovementSetting
    }
    ResetMovementSettingByDirectionState(t)
    {
        switch (t)
        {
            case CharacterUnifiedStateTypes_1.ECharDirectionState.FaceDirection:
                this.CurrentMovementSettings = this.MovementData.FaceDirection.Standing;
                break;
            case CharacterUnifiedStateTypes_1.ECharDirectionState.LockDirection:
                this.CurrentMovementSettings = this.MovementData.LockDirection.Standing;
                break;
            case CharacterUnifiedStateTypes_1.ECharDirectionState.AimDirection:
                this.CurrentMovementSettings = this.MovementData.AimDirection.Standing
        }
    }
    ResetMovementSetting(t)
    {
        this.MovementData ? this.UseDebugMovementSetting ? this.ApplyDebugMovementSetting() : this.ResetMovementSettingByDirectionState(t) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 58, "以下BP_{Character}没有在蓝图中配置Dt_BaseMovementSetting找对应的蓝图负责人处理", ["Character";
this.ActorComp.Actor.GetName()])
    }
    ResetMaxSpeed(t)
    {
        if (!(0 < this.SpeedLockFrame))
        {
            var i = this.ActorComp.Actor.TsCharacterDebugComponent.MaxFixSpeed;
            switch (t)
            {
                case CharacterUnifiedStateTypes_1.ECharMoveState.Walk:
                    this.SetMaxSpeed(i + (this.CurrentMovementSettings?.WalkSpeed ?? 0));
                    break;
                case CharacterUnifiedStateTypes_1.ECharMoveState.Run:
                    this.SetMaxSpeed(i + (this.CurrentMovementSettings?.RunSpeed ?? 0));
                    break;
                case CharacterUnifiedStateTypes_1.ECharMoveState.Sprint:
                    this.SetMaxSpeed(i + (this.CurrentMovementSettings?.SprintSpeed ?? 0));
                    break;
                case CharacterUnifiedStateTypes_1.ECharMoveState.Swing:
                    this.SetMaxSpeed(i + (this.CurrentMovementSettings?.SwingSpeed ?? 0));
                    break;
                default:
                    this.SetMaxSpeed(i + (this.CurrentMovementSettings?.RunSpeed ?? 0))
            }
        }
    }
    SetMaxSpeed(t)
    {
        let i = t;
        0 < this.OverrideMaxSpeed && (i = this.OverrideMaxSpeed);
        t = CharacterAttributeTypes_1.PER_TEN_THOUSAND, t /= CharacterAttributeTypes_1.PER_TEN_THOUSAND;
        t = i * t;
        5 === this.CharacterMovement.MovementMode ? this.CharacterMovement.MaxFlySpeed = t : this.CharacterMovement.MaxWalkSpeed = t
    }
    ResetCharacterMovementInfo(t)
    {
        this.CharacterMovement.MaxWalkSpeedCrouched = this.CharacterMovement.MaxWalkSpeed;
        t === CharacterUnifiedStateTypes_1.ECharMoveState.Swing ? this.CharacterMovement.MaxAcceleration = this.CurrentMovementSettings?.SwingAcceleration ?? 0 : this.CharacterMovement.MaxAcceleration = this.CurrentMovementSettings?.Acceleration ?? 0;
        this.CharacterMovement.GroundFriction = this.CurrentMovementSettings?.GroundFriction ?? 0
    }
    SetAddMoveOffset(t)
    {
        t && !MathUtils_1.MathUtils.IsValidVector(t) && Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "AddMove NaN", ["Actor";
this.ActorComp.Actor.GetName()], ["Offset", t]);
        this.AddMoveOffset = t;
        this.ActorComp.IsRoleAndCtrlByMe && t && 1e6 < t.SizeSquared() && Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "AddMove超过了10米", ["Actor";
this.ActorComp.Actor.GetName()], ["Offset", t])
    }
    SetAddMoveRotation(t)
    {
        this.AddMoveRotation.DeepCopy(t)
    }
    StopMove(t, i)
    {
        t && (this.ActorComp?.SetActorVelocity(Vector_1.Vector.ZeroVectorProxy); this.MoveController?.StopMove(i));
        this.IsStopInternal = t
    }
    StopMoveNew(t)
    {
        this.Speed = 0;
        this.ActorComp?.SetActorVelocity(Vector_1.Vector.ZeroVectorProxy);
        this.MoveController?.StopMove(t)
    }
    StopMoveByHandleId(t, i)
    {
        this.Speed = 0;
        this.ActorComp?.SetActorVelocity(Vector_1.Vector.ZeroVectorProxy);
        this.MoveController?.StopMoveByHandleId(t, i)
    }
    SetHiddenMovementMode(t)
    {
        t !== this.IsHidden && (t ? (this.OldMovementMode = this.CharacterMovement?.MovementMode; this.ActorComp?.Actor.KuroSetMovementMode(
        {
            Mode: 0,
            Context: "[BaseMoveComponent.SetHiddenMovementMode] if true"
        })) : this.ActorComp?.Actor.KuroSetMovementMode(
        {
            Mode: this.OldMovementMode,
            Context: "[BaseMoveComponent.SetHiddenMovementMode]"
        }); this.IsHidden = t)
    }
    OnInitData()
    {
        return this.CurrentGravityScale = new GravityScale;
        this.ForceSpeed.Set(INVALID_FORCE_SPEED, INVALID_FORCE_SPEED, INVALID_FORCE_SPEED), !0
    }
    InitTraceInfo()
    {
        this.SphereTrace = UE.NewObject(UE.TraceSphereElement.StaticClass());
        this.SphereTrace.WorldContextObject = this.ActorComp.Owner;
        this.SphereTrace.bIsSingle = !0;
        this.SphereTrace.bIgnoreSelf = !0;
        this.SphereTrace.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Visible);
        this.WaterSphereTrace = UE.NewObject(UE.TraceSphereElement.StaticClass());
        this.WaterSphereTrace.WorldContextObject = this.ActorComp.Owner;
        this.WaterSphereTrace.bIsSingle = !0;
        this.WaterSphereTrace.bIgnoreSelf = !0;
        this.WaterSphereTrace.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Water)
    }
    InitBaseState()
    {
        switch (this.ActorComp.CreatureData.GetEntityType())
        {
            case Protocol_1.Aki.Protocol.kks.X4S:
                this.CharacterMovement.bKuroAutoActiveNav = !1;
                this.CharacterMovement.bKuroStillBlockInNav = !0;
                this.CharacterMovement.bProjectNavMeshWalking = !1;
                this.IsInputDrivenCharacter = !0;
                break;
            case Protocol_1.Aki.Protocol.kks.Proto_Monster:
            case Protocol_1.Aki.Protocol.kks.Proto_Vision:
                this.CharacterMovement.bKuroAutoActiveNav = !1;
                this.CharacterMovement.bKuroStillBlockInNav = !0;
                this.CharacterMovement.bProjectNavMeshWalking = !1;
                this.IsInputDrivenCharacter = !1;
                break;
            case Protocol_1.Aki.Protocol.kks.oVS:
                this.CharacterMovement.bKuroAutoActiveNav = !1;
                this.CharacterMovement.bKuroStillBlockInNav = !1;
                this.CharacterMovement.bProjectNavMeshWalking = !1;
                this.IsInputDrivenCharacter = !0;
                break;
            default:
                this.CharacterMovement.bKuroAutoActiveNav = !1;
                this.CharacterMovement.bKuroStillBlockInNav = !1;
                this.CharacterMovement.bProjectNavMeshWalking = !0;
                this.IsInputDrivenCharacter = !0
        }
        this.CharacterMovement.bImpartBaseVelocityZ = !1;
        this.CharacterMovement.bImpartBaseVelocityX = !1;
        this.CharacterMovement.bImpartBaseVelocityY = !1
    }
    OnActivate()
    {
        this.OnMoveStateChange(CharacterUnifiedStateTypes_1.ECharMoveState.Stand, CharacterUnifiedStateTypes_1.ECharMoveState.Run);
        2 === this.CharacterMovement.MovementMode && this.ActorComp?.Actor.KuroSetMovementMode(
        {
            Mode: 1,
            Context: "[BaseMoveComponent.OnActivate]"
        })
    }
    PrintAnimInstanceMovementInfo()
    {
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 58, "TickInfo:", ["HasMoveInput";
this.HasMoveInput])
    }
    InitCreatureProperty()
    {
        var t = this.Entity.GetComponent(0);
        this.CreatureProperty = t.GetEntityPropertyConfig();
        this.CharacterMovement.Mass = this.CreatureProperty.重量;
        this.CharacterMovement.HitPriority = this.CreatureProperty.碰撞优先级;
        this.CharacterMovement.GoThroughPriority = this.CreatureProperty.穿透优先级
    }
    ResetHitPriorityAndGoThrough()
    {
        this.CreatureProperty && (this.CharacterMovement.HitPriority = this.CreatureProperty.碰撞优先级; this.CharacterMovement.GoThroughPriority = this.CreatureProperty.穿透优先级)
    }
    ResetMass()
    {
        this.CreatureProperty && (this.CharacterMovement.Mass = this.CreatureProperty.重量)
    }
    CanResponseInput()
    {
        return 0 === this.CannotResponseInputCount
    }
    SetInfoVar()
    {
        this.DeltaTimeSeconds > MathUtils_1.MathUtils.SmallNumber && (this.Acceleration.DeepCopy(this.ActorComp.ActorVelocityProxy); this.Acceleration.SubtractionEqual(this.PreviousVelocity); this.Acceleration.DivisionEqual(this.DeltaTimeSeconds); this.AimYawRate = Math.abs(this.ActorComp.ActorRotationProxy.Yaw - this.PreviousAimYaw) / this.DeltaTimeSeconds);
        var t = this.HasMoveInput;
        this.HasMoveInput = this.ActorComp.InputDirectProxy.SizeSquared() > MathUtils_1.MathUtils.SmallNumber && this.CharacterMovement.MaxAcceleration > MathUtils_1.MathUtils.SmallNumber, t !== this.HasMoveInput && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInputMoveChanged, t; this.HasMoveInput)
    }
    CacheVar()
    {
        this.PreviousVelocity.DeepCopy(this.ActorComp.ActorVelocityProxy);
        this.PreviousAimYaw = this.ActorComp.ActorRotation.Yaw
    }
    CanUpdateMovingRotation()
    {
        return this.UnifiedStateComponent.DirectionState === CharacterUnifiedStateTypes_1.ECharDirectionState.AimDirection || !this.AnimComp?.Valid || !this.AnimComp.HasKuroRootMotion || this.AnimComp.ShellAnimInstance.GetMainAnimsCurveValueWithDelta(CharacterNameDefines_1.CharacterNameDefines.ROOT_ROTATABLE, 0) >= ROTATABLE_THREADHOLD
    }
    StartCacheRootMotionRotationSpeedBlend()
    {
        this.RootMotionAfterTickId !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Remove(this.RootMotionAfterTickId);
        this.RootMotionAfterTickId = TickSystem_1.TickSystem.Add(this.mQy, "BaseMovementAfterTickProxy", 4, !1).Id
    }
    FinishCacheRootMotionRotationSpeedBlend(t)
    {
        this.RootMotionAfterTickId !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.RootMotionAfterTickId); this.RootMotionAfterTickId = TickSystem_1.TickSystem.InvalidId), t && (this.CharacterMovement && this.AnimComp?.HasKuroRootMotion ? (t = this.LastFrameAnimRootMotionRotateSpeed * MathUtils_1.MathUtils.RadToDeg; this.RootMotionRotationBlendFromSpeed = MathUtils_1.MathUtils.Clamp(t, 0, ROOT_MOTION_ROTATION_BLEND_MAX_START_SPEED); this.RootMotionRotationBlendElapsed = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Game", 58, "[原地转身]结束", ["RootMotionRotationBlendFromSpeed";
this.RootMotionRotationBlendFromSpeed.toFixed(2)])) : this.RootMotionRotationBlendFromSpeed = -1)
    }
    GetRotationSpeedWithRootMotionBlend(t)
    {
        if (this.RootMotionRotationBlendFromSpeed < 0) return this.RootMotionAfterTickId === TickSystem_1.TickSystem.InvalidId || MathUtils_1.MathUtils.IsNearlyZero(this.LastFrameAnimRootMotionRotateSpeed) ? t : this.LastFrameAnimRootMotionRotateSpeed * MathUtils_1.MathUtils.RadToDeg;
        this.RootMotionRotationBlendElapsed += this.DeltaTimeSeconds;
        var i = this.RootMotionRotationBlendElapsed / ROOT_MOTION_ROTATION_BLEND_DURATION;
        return 1 <= i ? (this.RootMotionRotationBlendFromSpeed = -1, t) : MathUtils_1.MathUtils.Lerp(this.RootMotionRotationBlendFromSpeed, t, i)
    }
    SetLockedRotation(t)
    {
        this.IsLockedRotation = t
    }
    get LockedRotation()
    {
        return this.IsLockedRotation
    }
    SmoothCharacterRotation(t, i, s; e = !1; h = "Movement.SmoothCharacterRotation"; o = !0)
    {
        var r;
        this.IsLockedRotation || (r = this.ActorComp.ActorRotationProxy).Equals2(t) || (this.IsStandardGravity ? (this.TmpRotator.DeepCopy(t), MathUtils_1.MathUtils.RotatorInterpConstantTo(r; this.TmpRotator, s, (o ? this.SpeedScaled(i) : i) * this.TurnRate; this.TmpRotator)) : (this.TmpRotator.DeepCopy(t), GravityUtils_1.GravityUtils.RotatorInterpConstantToForActor(this.ActorComp, r; this.TmpRotator, s, (o ? this.SpeedScaled(i) : i) * this.TurnRate; this.TmpRotator)); t = 1 < this.Entity.GetTickInterval(); this.CaptureFacingMode ? (this.CapturedFacingRotator.DeepCopy(this.TmpRotator); this.HasCapturedFacing = !0) : t && this.AnimComp?.Valid && this.ActorComp.Owner.WasRecentlyRenderedOnScreen() ? (r = this.AnimComp.GetMeshTransform(); this.ActorComp.SetActorRotationWithPriority(this.TmpRotator.ToUeRotator(), h, 0, e); this.AnimComp.SetModelBuffer(r, s * MathUtils_1.MathUtils.SecondToMillisecond * ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation)) : this.ActorComp.SetActorRotationWithPriority(this.TmpRotator.ToUeRotator(), h, 0, e))
    }
    ApplyForceSpeedAndRecordSpeed()
    {
        this.ForceSpeed.X !== INVALID_FORCE_SPEED && (this.ActorComp?.SetActorVelocity(this.ForceSpeed); this.ForceSpeed.X = INVALID_FORCE_SPEED)
    }
    ConsumeForceFallingSpeed()
    {
        return !0
    }
    SetAddMoveWorldSpeedWithMesh(t, i)
    {
        var s;
        t ? (s = this.VelocityAdditionMapByMesh.get(t) ?? 0, (s = this.SetAddMoveWorld(i, -1, void 0, s)) && this.VelocityAdditionMapByMesh.set(t, s)) : Log_1.Log.CheckError() && Log_1.Log.Error("Game", 14, "[CharacterMoveComponent.SetAddMoveWorldSpeedWithMesh] 叠加位移失败，mesh为空")
    }
    SetAddMoveWithMesh(t, i, s, e)
    {
        var h;
        t ? (h = this.VelocityAdditionMapByMesh.get(t) ?? 0; i = this.ActorComp.ActorRotation.RotateVectorDouble(i), (h = this.SetAddMoveWorld(i, s, e, h)) && this.VelocityAdditionMapByMesh.set(t, h)) : Log_1.Log.CheckError() && Log_1.Log.Error("Game", 14, "[CharacterMoveComponent.SetAddMoveWithMesh] 叠加位移失败，mesh为空")
    }
    SetAddMoveWorld(t, i, s, e, h; o = 0; r = 0; a = 1)
    {
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("Game", 14, "[CharacterMoveComponent.SetAddMoveWorldNew] 叠加位移失败，速度为空"), 0;
        if (GlobalData_1.GlobalData.IsPlayInEditor && (a <= r || MathUtils_1.MathUtils.Clamp(r, 0, 1) !== r || MathUtils_1.MathUtils.Clamp(a, 0, 1) !== a)) return Log_1.Log.CheckError() && Log_1.Log.Error("Game", 21, "速度曲线配置错误", ["Min", r], ["Max", a]), 0;
        let n = void 0;
        if (e && (n = this.VelocityAdditionMap.get(e))) return t.ContainsNaN() && Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "SetAddMoveWorld Contains NaN", ["speed", t]);
        n.ElapsedTime = 0;
        n.Velocity = t;
        n.Duration = i;
        n.CurveFloat = s;
        n.MovementMode = h, e;
        n = new VelocityAddition(i, t, s, h ?? 0, o, r, a);
        e = ++this.VelocityAdditionIncId;
        return this.VelocityAdditionMap.set(e, n), e
    }
    SetAddMoveWorldWithMesh(t, i, s, e)
    {
        var h;
        t ? (h = this.VelocityAdditionMapByMesh.get(t) ?? 0, (h = this.SetAddMoveWorld(i, s, e, h)) && this.VelocityAdditionMapByMesh.set(t, h)) : Log_1.Log.CheckError() && Log_1.Log.Error("Game", 14, "[CharacterMoveComponent.SetAddMoveWorldWithMesh] 叠加位移失败，mesh为空")
    }
    StopAddMove(t)
    {
        return this.VelocityAdditionMap.delete(t)
    }
    StopAddMoveWithMesh(t)
    {
        t = this.VelocityAdditionMapByMesh.get(t);
        return this.VelocityAdditionMap.delete(t)
    }
    StopAllAddMove()
    {
        this.VelocityAdditionMap.clear()
    }
    OnTick(t)
    {
        this.CharHeightAboveGround = -1;
        this.CharHeightAboveGroundDetectHeight = -1;
        this.CharHeightAboveWater = -1;
        this.CharHeightAboveWaterDetectHeight = -1;
        this.CanMoveWithDistanceInternal = this.Entity.DistanceWithCamera <= 7e3;
        this.uha && this.cha + WALK_OFF_LEDGE_DELAY_FRAME <= Time_1.Time.Frame && (this.cha = Time_1.Time.Frame; this.SetWalkOffLedge(this.WalkOffCount <= 0); this.uha = !1)
    }
    OnTickGravityScale()
    {
        this.CurrentGravityScale.Enable && (this.CurrentGravityScale.ElapsedTime >= this.CurrentGravityScale.Duration || this.UnifiedStateComponent?.PositionState !== CharacterUnifiedStateTypes_1.ECharPositionState.Air ? (OPEN_DEBUG && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 21, "OnTickGravityScale结束", ["Entity.Id";
this.Entity.Id]); this.CharacterMovement.GravityScale = 2; this.CurrentGravityScale.Enable = !1) : (this.CurrentGravityScale.ElapsedTime += this.DeltaTimeSeconds, OPEN_DEBUG && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 21, "OnTickGravityScale", ["Entity.Id";
this.Entity.Id]); this.CurrentGravityScale.VelocityTop < Math.abs(this.CharacterMovement.Velocity.Z) ? this.CharacterMovement.GravityScale = 2 * (0 < this.CharacterMovement.Velocity.Z ? this.CurrentGravityScale.ScaleUp : this.CurrentGravityScale.ScaleDown) : (this.CharacterMovement.GravityScale = 2 * this.CurrentGravityScale.ScaleTop; this.CurrentGravityScale.ForceVelocityZero && (this.CharacterMovement.Velocity = Vector_1.Vector.ZeroVector)), OPEN_DEBUG && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 21, "受击重力", ["EntityId";
this.Entity.Id], ["Velocity";
this.CharacterMovement.Velocity.Z], ["GravityScale";
this.CharacterMovement.GravityScale])))
    }
    GetAndConsumeAddMove(t, i, s)
    {
        if (i.Reset(), s.Reset(); this.AddMoveOffset && (this.TmpVector.FromUeVector(this.AddMoveOffset), i.AdditionEqual(this.TmpVector); this.AddMoveOffset = void 0); this.AddMoveRotation.IsNearlyZero() || (s.DeepCopy(this.AddMoveRotation); this.AddMoveRotation.Reset()), 0 !== this.VelocityAdditionMap.size)
        {
            BaseMoveComponent_1.VelocityAdditionTotal.Reset();
            for (var [e, h] of this.VelocityAdditionMap)
            {
                var o;
                if (0 <= h.Duration && h.ElapsedTime >= h.Duration) this.VelocityAdditionMap.delete(e);
                else if (h.MovementMode && this.CharacterMovement.CustomMovementMode !== h.MovementMode) this.VelocityAdditionMap.delete(e);
                else if (h.ElapsedTime += t, !(0 < this.PauseLocks.size))
                    if (this.VelocityVector.FromUeVector(h.Velocity), 0 !== h.VelocityCurveType ? (o = h.VelocityCurveFunc(0 < h.Duration ? h.ElapsedTime / h.Duration : 1); this.VelocityVector.FromUeVector(h.Velocity); this.VelocityVector.MultiplyEqual(o)) : h.CurveFloat?.IsValid() && this.VelocityVector.MultiplyEqual(h.CurveFloat.GetFloatValue(0 < h.Duration ? h.ElapsedTime / h.Duration : 1)), 0 < h.Duration && h.ElapsedTime > h.Duration && (o = h.ElapsedTime - h.Duration; this.VelocityVector.MultiplyEqual((t - o) / t)), BaseMoveComponent_1.VelocityAdditionTotal.AdditionEqual(this.VelocityVector); this.VelocityVector.ContainsNaN()) return Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "VelocityVector NaN", ["key", e], ["VelocityVector";
this.VelocityVector], ["velocityAddition.Velocity", h.Velocity], ["deltaTimeSeconds", t]), void this.VelocityAdditionMap.delete(e)
            }
            BaseMoveComponent_1.VelocityAdditionTotal.Multiply(t, BaseMoveComponent_1.VelocityAdditionDestination), BaseMoveComponent_1.VelocityAdditionDestination.ContainsNaN() ? Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "VelocityAdditionDestination NaN", ["VelocityAdditionDestination", BaseMoveComponent_1.VelocityAdditionDestination], ["VelocityAdditionTotal", BaseMoveComponent_1.VelocityAdditionTotal], ["deltaTimeSeconds", t]) : i.AdditionEqual(BaseMoveComponent_1.VelocityAdditionDestination)
        }
    }
    GetHeightAboveGround(t = HEIGHT_DETECT)
    {
        if (this.CharHeightAboveGroundDetectHeight >= t) return Math.min(this.CharHeightAboveGround, t);
        this.CharHeightAboveGroundDetectHeight = t;
        this.TmpVector.DeepCopy(this.ActorComp.FloorLocation), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.ActorComp; this.TmpVector; this.ActorComp.ScaledRadius), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.SphereTrace; this.TmpVector), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.ActorComp; this.TmpVector, -t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.SphereTrace; this.TmpVector);
        this.SphereTrace.Radius = this.ActorComp.ScaledRadius;
        var i = TraceElementCommon_1.TraceElementCommon.SphereTrace(this.SphereTrace, PROFILE_KEY);
        s = this.SphereTrace.HitResult;
        return i && s.bBlockingHit ? this.CharHeightAboveGround = s.TimeArray.Get(0) * t : this.CharHeightAboveGround = t;
        this.CharHeightAboveGround
    }
    GetHeightAboveWater(t = HEIGHT_DETECT)
    {
        if (this.CharHeightAboveWaterDetectHeight >= t) return Math.min(this.CharHeightAboveWater, t);
        this.CharHeightAboveWaterDetectHeight = t;
        this.TmpVector.DeepCopy(this.ActorComp.FloorLocation), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.ActorComp; this.TmpVector; this.ActorComp.ScaledRadius), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.WaterSphereTrace; this.TmpVector), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.ActorComp; this.TmpVector, -t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.WaterSphereTrace; this.TmpVector);
        this.WaterSphereTrace.Radius = this.ActorComp.ScaledRadius;
        var i = TraceElementCommon_1.TraceElementCommon.SphereTrace(this.WaterSphereTrace, PROFILE_KEY);
        s = this.WaterSphereTrace.HitResult;
        return i && s.bBlockingHit ? this.CharHeightAboveWater = s.TimeArray.Get(0) * t : this.CharHeightAboveWater = t;
        this.CharHeightAboveWater
    }
    IsInAir()
    {
        return this.UnifiedStateComponent?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Air
    }
    IsInRoll()
    {
        return 6 === this.CharacterMovement?.MovementMode && this.CharacterMovement?.CustomMovementMode === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_ROLL
    }
    SetSpeedLock()
    {
        this.SpeedLockFrame = SPEED_LOCK_FRAME
    }
    SetOverrideMaxSpeed(t)
    {
        this.OverrideMaxSpeed = t;
        this.SetMaxSpeed(t)
    }
    ResetOverrideMaxSpeed()
    {
        this.OverrideMaxSpeed = 0
    }
    get FallingIntoWater()
    {
        return this.IsFallingIntoWater
    }
    set FallingIntoWater(t)
    {
        this.IsFallingIntoWater = t
    }
    MoveCharacter(t, i; s = "")
    {
        1 === this.CharacterMovement?.MovementMode || 2 === this.CharacterMovement?.MovementMode ? (t.DivisionEqual(i); this.ActorComp.KuroMoveAlongFloor(t.ToUeVectorOld(), i, s || "MoveCharacter")) : this.ActorComp.AddActorWorldOffset(t.ToUeVector(), s || "MoveCharacter", !0);
        this.ActorComp.ResetAllCachedTime()
    }
    SetWalkOffLedgeRecord(t)
    {
        t ? 0 == --this.WalkOffCount && (this.uha = !0; this.cha = Time_1.Time.Frame) : 1 == ++this.WalkOffCount && (this.uha = !1; this.SetWalkOffLedge(!1))
    }
    SetWalkOffLedge(t)
    {
        t ? (this.CharacterMovement.bCanWalkOffLedges = !0; this.CharacterMovement.PerchRadiusThreshold = 0; this.CharacterMovement.PerchAdditionalHeight = 40) : (this.CharacterMovement.bCanWalkOffLedges = !1; this.CharacterMovement.PerchRadiusThreshold = this.ActorComp.ScaledRadius; this.CharacterMovement.PerchAdditionalHeight = 2 * this.ActorComp.ScaledRadius)
    }
    SetPerchWalkOffLedgeRecord(t)
    {
        t ? 0 == --this.fzS && (this.CharacterMovement.bKuroUsePerchEdgeDirection = !1) : 1 == ++this.fzS && (this.CharacterMovement.bKuroUsePerchEdgeDirection = !0);
        this.SetWalkOffLedgeRecord(t)
    }
    LerpMaxAcceleration()
    {
        var t, i;
        this.DesireMaxAccelerationLerpTime <= 0 || (this.UnifiedStateComponent?.MoveState !== this.AccelerationChangeMoveState ? this.DesireMaxAccelerationLerpTime = 0 : (i = this.CurrentMovementSettings?.Acceleration; this.DesireMaxAccelerationLerpTime -= this.DeltaTimeSeconds; t = (this.MaxAccelerationLerpTime - this.DesireMaxAccelerationLerpTime) / this.MaxAccelerationLerpTime; t = this.AccelerationLerpCurve.GetFloatValue(t); this.CharacterMovement.MaxAcceleration = t * i; i = .8 * (MathUtils_1.MathUtils.Clamp(t, 1, 2) - 1) + 1; this.SetMaxSpeed(this.CurrentMovementSettings.SprintSpeed * i)))
    }
    UpdateGroundedRotation()
    {
        var t = GravityUtils_1.GravityUtils.GetAngleOffsetFromCurrentToInputAbs(this.ActorComp);
        i = this.GetRotationSpeedWithRootMotionBlend(this.CurrentMovementRotationSetting.GetSpeed(t));
        this.UnifiedStateComponent?.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Stand && !this.Rzg || this.SmoothCharacterRotation(this.ActorComp.InputRotatorProxy, i; this.DeltaTimeSeconds, !1, "Movement.UpdateGroundedRotation.ROTATION_MEDIUM");
        this.Rzg = 1 < t
    }
    UpdateInAirRotation()
    {
        !this.UnifiedStateComponent || this.UnifiedStateComponent.MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.Glide && this.UnifiedStateComponent.MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.Slide || this.SmoothCharacterRotation(this.ActorComp.InputRotatorProxy, TsBaseRoleConfig_1.tsBaseRoleConfig.SmoothCharacterRotationSpeed; this.DeltaTimeSeconds, !1, "Movement.UpdateInAirRotation")
    }
    UpdateLevitationRotation(t, i, s; e = !1; h = "Movement.SmoothCharacterRotation"; o = !0; r = !1)
    {
        var a = this.YtE;
        a.DeepCopy(this.ActorComp.ActorRotationProxy);
        this.XtE.DeepCopy(t);
        this.ztE(this.XtE, a), r || (GravityUtils_1.GravityUtils.GetBaseQuatInGravityForActor(this.ActorComp; this.TmpQuat); this.TmpQuat.Inverse(this.TmpQuat2), GravityUtils_1.GravityUtils.GetRotInInverseQuat(a; this.TmpQuat2; this.TmpRotator2), GravityUtils_1.GravityUtils.GetRotInInverseQuat(this.XtE; this.TmpQuat2; this.TmpRotator); this.TmpRotator2.Pitch = 0; this.TmpRotator2.Yaw = this.TmpRotator.Yaw; this.TmpRotator2.Roll = 0, GravityUtils_1.GravityUtils.GetRotatorInNormal(this.TmpRotator2; this.TmpQuat; this.TmpRotator2); this.SmoothCharacterRotation(this.TmpRotator2, i, s, e, h, o))
    }
    ztE(t, i)
    {
        GravityUtils_1.GravityUtils.GetBaseQuatInGravityForActor(this.ActorComp; this.TmpQuat);
        this.TmpQuat.Inverse(this.TmpQuat2), GravityUtils_1.GravityUtils.GetRotInInverseQuat(i; this.TmpQuat2; this.TmpRotator2), GravityUtils_1.GravityUtils.GetRotInInverseQuat(t; this.TmpQuat2; this.TmpRotator);
        this.TmpRotator.Quaternion(this.TmpQuat3);
        this.TmpRotator2.Quaternion(this.TmpQuat4);
        this.TmpQuat4.Inverse(this.TmpQuat4);
        this.TmpQuat4.Multiply(this.TmpQuat3; this.TmpQuat5);
        this.TmpQuat5.Rotator(this.TmpRotator3);
        this.TmpRotator3.Roll = 0;
        this.AnimComp?.SetExtraBlendSpaceFacingRotation(this.TmpRotator3)
    }
    UpdateUsingControllerRotation()
    {
        this.SmoothCharacterRotation(this.ActorComp.InputRotatorProxy, ROTATION_AIM; this.DeltaTimeSeconds, !1, "Movement.UpdateGroundedRotation.ROTATION_AIM")
    }
    UpdateBaseMovement()
    {
        var i = this.ActorComp.Actor.BasedMovement;
        s = i?.MovementBase?.GetOwner();
        this.H__ === s || !(this.H__ = s) || s instanceof TsBaseCharacter_1.default || 2 !== i?.MovementBase?.Mobility || TickSystem_1.TickSystem.AddTickPrerequisiteActor(0, s, 2);
        let t = !1;
        s = BasePlatform_1.BasePlatformController.GetBasePlatformByBasedMovementInfo(i);
        if (this.HasBaseMovement === i.bRelativeRotation && this.BasePlatform === s || (this.HasBaseMovement = i.bRelativeRotation; this.BasePlatform = s; t = !0); this.HasBaseMovement && 2 === i?.MovementBase?.Mobility)
        {
            var e = this.CharacterMovement.BaseDeltaQuat;
            this.DeltaBaseMovementQuat.FromUeQuat(e);
            this.DeltaBaseMovementOffset = new UE.VectorDouble(this.CharacterMovement.BaseDeltaPosition);
            let t = void 0;
            t = MathUtils_1.MathUtils.IsNearlyZero(this.DeltaTimeSeconds) ? new UE.VectorDouble(0, 0, 0) : this.DeltaBaseMovementOffset.op_Division(this.DeltaTimeSeconds * ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation), s && !s.IsDeltaBaseSpeedNeedZ && (t.Z = 0);
            this.DeltaBaseMovementSpeed ? MathUtils_1.MathUtils.LerpVector(this.DeltaBaseMovementSpeed, t, BASE_MOVEMENT_VELOCITY_RATE; this.DeltaBaseMovementSpeed) : this.DeltaBaseMovementSpeed = t, (3e3 < Math.abs(this.DeltaBaseMovementSpeed.X) || 3e3 < Math.abs(this.DeltaBaseMovementSpeed.Y) || 3e3 < Math.abs(this.DeltaBaseMovementSpeed.Z)) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 6, "异常惯性速度", ["Speed";
this.DeltaBaseMovementSpeed], ["BasedMovement", i.MovementBase.GetOwner()?.GetName()]);
            this.HasDeltaBaseMovementData = !0
        }
        else this.DeltaBaseMovementQuat.Reset();
        this.DeltaBaseMovementSpeed = void 0;
        this.HasDeltaBaseMovementData = !1;
        t && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.CharBasePlatformChanged)
    }
    SpeedScaled(t)
    {
        return t
    }
    get CanMoveFromInput()
    {
        return this.CanMoveFromInputInternal
    }
    set CanMoveFromInput(t)
    {
        this.CanMoveFromInputInternal = t
    }
    AddInputMovementLock(t)
    {
        this.xkS.add(t)
    }
    RemoveInputMovementLock(t)
    {
        this.xkS.delete(t)
    }
    CanApplyInputMovement()
    {
        return 0 === this.xkS.size
    }
    CanMove()
    {
        return this.CanMoveFromInputInternal && (this.CanMoveWithDistanceInternal || this.UnifiedStateComponent.IsInFighting)
    }
    get CanMoveWithDistance()
    {
        return this.CanMoveWithDistanceInternal
    }
    CanJumpPress()
    {
        return !1
    }
    CanWalkPress()
    {
        return !1
    }
    IsMovingToLocation()
    {
        return this.MoveController.IsMoving()
    }
    StopMoveWithCallback(t, i)
    {
        this.MoveController.StopMoveWithCallback(t, i)
    }
    StopMoveToLocation(t)
    {
        this.MoveController.StopMove(t)
    }
    MoveAlongPath(t, i)
    {
        return this.IsStopInternal = !1;
        this.MoveController.MoveAlongPath(t, i)
    }
    get MoveController()
    {
        return this.MoveControllerInternal || (this.MoveControllerInternal = new MoveToLocationController_1.MoveToLocationController(this.Entity));
        this.MoveControllerInternal
    }
    SetTurnRate(t)
    {
        this.TurnRate = t
    }
    ResetTurnRate()
    {
        this.TurnRate = 1
    }
    SetAirControl(t)
    {
        this.CharacterMovement.AirControl = t
    }
    ResetAirControl()
    {
        this.CharacterMovement.AirControl = DEFAULT_AIR_CONTROL
    }
    ResetCharTraceHeight()
    {
        this.CharHeightAboveGround = -1;
        this.CharHeightAboveGroundDetectHeight = -1;
        this.CharHeightAboveWater = -1;
        this.CharHeightAboveWaterDetectHeight = -1
    }
    OnClear()
    {
        return super.OnClear();
        this.RootMotionAfterTickId !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.RootMotionAfterTickId); this.RootMotionAfterTickId = TickSystem_1.TickSystem.InvalidId);
        this.uha = !1;
        this.xkS.clear();
        this.cha = 0;
        this.RootMotionRotationBlendFromSpeed = -1;
        this.RootMotionRotationBlendElapsed = 0;
        this.LastFrameAnimRootMotionRotateAxis.DeepCopy(Vector_1.Vector.UpVectorProxy), !(this.LastFrameAnimRootMotionRotateSpeed = 0)
    }
    AddPauseLock(t)
    {
        this.PauseLocks.set(t, !0)
    }
    RemovePauseLock(t)
    {
        this.PauseLocks.get(t) && this.PauseLocks.delete(t)
    }
    SetInputMaxDegree(t)
    {
        this.MaxMoveDegree = t
    }
    SetInputScale(t)
    {
        this.InputScale = t
    }
    HasInputMoveLimit()
    {
        return 0 < this.MaxMoveDegree
    }
    GetFixInputMoveDirection(t, i)
    {
        this.ActorComp && (this.TmpVector.DeepCopy(t); this.TmpVector.IsNearlyZero() || MathUtils_1.MathUtils.GetAngleByVectorDot(this.ActorComp.ActorForwardProxy, t) <= this.MaxMoveDegree || (this.ActorComp.ActorForwardProxy.CrossProduct(this.TmpVector; this.TmpVector2); t = 0 < MathUtils_1.MathUtils.DotProduct(this.TmpVector2; this.ActorComp.ActorUpProxy); this.TmpVector2.DeepCopy(this.ActorComp.ActorForwardProxy); this.TmpVector2.RotateAngleAxis(t ? this.MaxMoveDegree : -1 * this.MaxMoveDegree; this.ActorComp.ActorUpProxy, i), 1 !== this.InputScale && i.MultiplyEqual(this.InputScale)))
    }
};
BaseMoveComponent.BaseMoveInheritCurveInternal = void 0;
BaseMoveComponent.VelocityAdditionTotal = Vector_1.Vector.Create();
BaseMoveComponent.VelocityAdditionDestination = Vector_1.Vector.Create();
BaseMoveComponent = BaseMoveComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(51)], BaseMoveComponent);
exports.BaseMoveComponent = BaseMoveComponent;
//# sourceMappingURL=BaseMoveComponent.js.map
