"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon");
EffectSystem_1 = require("../../../Effect/EffectSystem");
TsEffectFunctionLibrary_1 = require("../../../Effect/TsEffectFunctionLibrary");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
WorldController_1 = require("../../../World/Controller/WorldController");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
HIT_POSITION_PARAM_NAME = new UE.FName("HitPosition");
RATE_PARAM_NAME = new UE.FName("Rate");
SLOW_RATE = 0;
FAST_RATE = 1;
AIM_LINE_TRACE_PROFILE_KEY = "TsTaskTurretAiming_AimLine";
SOCKET_FORWARD_SMOOTH_TIME = .01;
TARGET_VELOCITY_SMOOTH_TIME = .1;
DEBUG_DRAW_DURATION = .1;
DEBUG_LINE_THICKNESS = 2;
DEBUG_ARROW_SIZE = 30;
DEBUG_ARROW_LENGTH = 700;
DEBUG_TARGET_RADIUS = 30;
DEBUG_SIGHT_TARGET_RADIUS = 20;
DEBUG_NIAGARA_RADIUS = 15;
DEBUG_NIAGARA_LINE_EXTENSION = 500;
DEBUG_ALIGNMENT_LOG_INTERVAL = .5;
DEBUG_SPHERE_SEGMENTS = 12;
DEBUG_TEXT_Z_OFFSET = 50;
currentSightColor = new UE.LinearColor(1, 0, 0, 1);
targetLineColor = new UE.LinearColor(0, 1, 0, 1);
aimLineColor = new UE.LinearColor(0, 1, 1, 1);
sightTargetPointColor = new UE.LinearColor(1, 0, 1, 1);
niagaraAimLineColor = new UE.LinearColor(1, 1, 0, 1);
debugTextColor = new UE.LinearColor(1, 1, 0, 1);
class TsTaskTurretAiming extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.TargetIdBlackboardKey = "";
        this.TurretAimingStateBlackboardKey = "";
        this.MuzzleSocketName = void 0;
        this.TargetSocketName = void 0;
        this.StartChargeToleranceDegree = 5;
        this.BreakChargeToleranceDegree = 7.5;
        this.FastChargeTimeSeconds = 2.2;
        this.SlowChargeTriggerTimeSeconds = 0;
        this.LockTimeSeconds = 4;
        this.FireDelaySeconds = 1;
        this.MaxAimDistance = 2e3;
        this.SightPredictTimeSeconds = 0;
        this.AimLineEffectPath = void 0;
        this.ChargeMontage = void 0;
        this.FireSkillId = 0;
        this.SlowAimSoundBuffId = 0;
        this.FastAimSoundBuffId = 0;
        this.SocketPoseForward = new UE.Vector(1, 0, 0);
        this.EnableDebug = !1;
        this.IsInitTsVariables = !1;
        this.TsTargetIdBlackboardKey = "";
        this.TsTurretAimingStateBlackboardKey = "";
        this.TsMuzzleSocketName = void 0;
        this.TsTargetSocketName = void 0;
        this.TsStartChargeToleranceDegree = 5;
        this.TsBreakChargeToleranceDegree = 7.5;
        this.TsFastChargeTimeSeconds = 2.2;
        this.TsSlowChargeTriggerTimeSeconds = 0;
        this.TsLockTimeSeconds = 4;
        this.TsFireDelaySeconds = 1;
        this.TsMaxAimDistance = 2e3;
        this.TsSightPredictTimeSeconds = 0;
        this.TsAimLineEffectPath = "";
        this.TsChargeMontage = "";
        this.TsFireSkillId = 0;
        this.TsSlowAimSoundBuffId = 0;
        this.TsFastAimSoundBuffId = 0;
        this.CurrentTurretAimingState = 0;
        this.CurrentStateTimeSeconds = 0;
        this.CurrentTargetId = -1;
        this.IsTaskActive = !1;
        this.DebugAlignmentLogElapsedSeconds = 0;
        this.AimLineSelectedHitType = "None";
        this.AimLineVisibleHitActorName = "None";
        this.EffectHandle = void 0;
        this.PlayingMontageId = -1;
        this.Entity = void 0;
        this.AimLineTrace = void 0;
        this.WaitingFireSkill = !1;
        this.TsAiCombatMessageId = void 0;
        this.SmoothedSocketForward = Vector_1.Vector.Create();
        this.IsSocketForwardInitialized = !1;
        this.SmoothedTargetVelocity = Vector_1.Vector.Create();
        this.IsTargetVelocityInitialized = !1;
        this.FiringHitPosition = Vector_1.Vector.Create();
        this.IsAimLineSnappedToTarget = !1;
        this.TmpWorldSightDir = Vector_1.Vector.Create(0, 0, 0);
        this.SightTargetPoint = Vector_1.Vector.Create(0, 0, 0);
        this.SocketLocation = Vector_1.Vector.Create(0, 0, 0);
        this.TargetSocketLocation = Vector_1.Vector.Create(0, 0, 0);
        this.TargetSightPoint = Vector_1.Vector.Create(0, 0, 0);
        this.SocketForward = Vector_1.Vector.Create(0, 0, 0);
        this.DebugSightEndPoint = Vector_1.Vector.Create(0, 0, 0);
        this.DebugTextLocation = Vector_1.Vector.Create(0, 0, 0);
        this.AimLineEndPoint = Vector_1.Vector.Create();
        this.AimLineEndPointResult = Vector_1.Vector.Create();
        this.AimLineTraceEndPoint = Vector_1.Vector.Create();
        this.AimLineVisibleHitPoint = Vector_1.Vector.Create();
        this.NiagaraComponentLocation = Vector_1.Vector.Create();
        this.HitPositionWorldRelative = Vector_1.Vector.Create();
        this.NiagaraAimLineStartPoint = Vector_1.Vector.Create();
        this.DebugTargetDirection = Vector_1.Vector.Create();
        this.DebugNiagaraDirection = Vector_1.Vector.Create();
        this.DebugNiagaraForward = Vector_1.Vector.Create();
        this.EffectVectorParam = new UE.Vector
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsTargetIdBlackboardKey = "";
        this.TsTurretAimingStateBlackboardKey = "";
        this.TsMuzzleSocketName = void 0;
        this.TsTargetSocketName = void 0;
        this.TsStartChargeToleranceDegree = 5;
        this.TsBreakChargeToleranceDegree = 7.5;
        this.TsFastChargeTimeSeconds = 2.2;
        this.TsSlowChargeTriggerTimeSeconds = 0;
        this.TsLockTimeSeconds = 4;
        this.TsFireDelaySeconds = 1;
        this.TsMaxAimDistance = 2e3;
        this.TsSightPredictTimeSeconds = 0;
        this.TsAimLineEffectPath = "";
        this.TsChargeMontage = "";
        this.TsFireSkillId = 0;
        this.TsSlowAimSoundBuffId = 0;
        this.TsFastAimSoundBuffId = 0;
        this.CurrentTurretAimingState = 0;
        this.CurrentStateTimeSeconds = 0;
        this.CurrentTargetId = -1;
        this.IsTaskActive = !1;
        this.DebugAlignmentLogElapsedSeconds = 0;
        this.AimLineSelectedHitType = "None";
        this.AimLineVisibleHitActorName = "None";
        this.EffectHandle = void 0;
        this.PlayingMontageId = -1;
        this.Entity = void 0;
        this.AimLineTrace = void 0;
        this.WaitingFireSkill = !1;
        this.TsAiCombatMessageId = void 0;
        this.SmoothedSocketForward = Vector_1.Vector.Create();
        this.IsSocketForwardInitialized = !1;
        this.SmoothedTargetVelocity = Vector_1.Vector.Create();
        this.IsTargetVelocityInitialized = !1;
        this.FiringHitPosition = Vector_1.Vector.Create();
        this.IsAimLineSnappedToTarget = !1;
        this.TmpWorldSightDir = Vector_1.Vector.Create(0, 0, 0);
        this.SightTargetPoint = Vector_1.Vector.Create(0, 0, 0);
        this.SocketLocation = Vector_1.Vector.Create(0, 0, 0);
        this.TargetSocketLocation = Vector_1.Vector.Create(0, 0, 0);
        this.TargetSightPoint = Vector_1.Vector.Create(0, 0, 0);
        this.SocketForward = Vector_1.Vector.Create(0, 0, 0);
        this.DebugSightEndPoint = Vector_1.Vector.Create(0, 0, 0);
        this.DebugTextLocation = Vector_1.Vector.Create(0, 0, 0);
        this.AimLineEndPoint = Vector_1.Vector.Create();
        this.AimLineEndPointResult = Vector_1.Vector.Create();
        this.AimLineTraceEndPoint = Vector_1.Vector.Create();
        this.AimLineVisibleHitPoint = Vector_1.Vector.Create();
        this.NiagaraComponentLocation = Vector_1.Vector.Create();
        this.HitPositionWorldRelative = Vector_1.Vector.Create();
        this.NiagaraAimLineStartPoint = Vector_1.Vector.Create();
        this.DebugTargetDirection = Vector_1.Vector.Create();
        this.DebugNiagaraDirection = Vector_1.Vector.Create();
        this.DebugNiagaraForward = Vector_1.Vector.Create();
        this.EffectVectorParam = new UE.Vector
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsTargetIdBlackboardKey = this.TargetIdBlackboardKey; this.TsTurretAimingStateBlackboardKey = this.TurretAimingStateBlackboardKey; this.TsMuzzleSocketName = this.MuzzleSocketName; this.TsStartChargeToleranceDegree = this.StartChargeToleranceDegree; this.TsBreakChargeToleranceDegree = this.BreakChargeToleranceDegree; this.TsFastChargeTimeSeconds = this.FastChargeTimeSeconds; this.TsSlowChargeTriggerTimeSeconds = this.SlowChargeTriggerTimeSeconds; this.TsLockTimeSeconds = this.LockTimeSeconds; this.TsFireDelaySeconds = this.FireDelaySeconds; this.TsMaxAimDistance = this.MaxAimDistance; this.TsSightPredictTimeSeconds = this.SightPredictTimeSeconds; this.TsAimLineEffectPath = this.AimLineEffectPath?.ToAssetPathName() ?? ""; this.TsChargeMontage = this.ChargeMontage?.ToAssetPathName() ?? ""; this.TsFireSkillId = this.FireSkillId; this.TsSlowAimSoundBuffId = this.SlowAimSoundBuffId; this.TsFastAimSoundBuffId = this.FastAimSoundBuffId; this.TsTargetSocketName = this.TargetSocketName)
    }
    IsConfigValid()
    {
        return !!this.TsTargetIdBlackboardKey && !!this.TsTurretAimingStateBlackboardKey && !!this.TsMuzzleSocketName && !!this.TsAimLineEffectPath && !!this.TsChargeMontage && 0 <= this.TsStartChargeToleranceDegree && this.TsBreakChargeToleranceDegree >= this.TsStartChargeToleranceDegree && 0 <= this.TsFastChargeTimeSeconds && 0 <= this.TsSlowChargeTriggerTimeSeconds && this.TsLockTimeSeconds >= this.TsFastChargeTimeSeconds && 0 <= this.TsFireDelaySeconds && 0 < this.TsMaxAimDistance && 0 <= this.TsSightPredictTimeSeconds
    }
    IsRuntimeContextValid(t)
    {
        var i, s;
        return !!(t.Valid && (i = t.GetComponent(3); s = t.GetComponent(195), i?.Valid) && i.Owner && s?.Valid) && this.IsMuzzleSocketValid(t)
    }
    IsMuzzleSocketValid(t)
    {
        t = t.GetComponent(3)?.SkeletalMesh;
        return !(!t?.IsValid() || !this.TsMuzzleSocketName) && (t.DoesSocketExist(this.TsMuzzleSocketName) || 0 <= t.GetBoneIndex(this.TsMuzzleSocketName))
    }
    ReceiveExecuteAI(t, i)
    {
        this.InitTsVariables();
        var s;
        h = t?.AiController;
        h ? (this.TsAiCombatMessageId = h.AiCombatMessageId, (h = h.CharActorComp?.Entity) ? this.IsConfigValid() ? this.IsRuntimeContextValid(h) ? (this.TsTargetSocketName || Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 106, "TsTaskTurretAiming 未配置目标Socket，将使用角色位置作为瞄准点"), (s = h.GetComponent(195))?.Valid && !s.EnableSightDirect && Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 106, "TsTaskTurretAiming 未开启视线驱动(EnableSightDirect)，炮口可能无法转向目标"), void 0 !== (s = this.GetTargetId(h)) && this.GetValidTargetActorComponent(s) ? (this.Entity = h; this.IsTaskActive = !0; this.CurrentTurretAimingState = 0; this.CurrentTargetId = s; this.CurrentStateTimeSeconds = 0; this.WaitingFireSkill = !1; this.DebugLog("开始瞄准", ["SelfId", h.Id], ["TargetId", s]); this.PlayAimLineEffect() ? this.ChangeState(1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskTurretAiming 播放瞄准线特效失败"); this.CompleteTask(!1))) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskTurretAiming 初始目标无效"); this.Finish(!1))) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskTurretAiming 初始化失败，角色实体或必要组件无效"); this.Finish(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskTurretAiming 缺少必要配置"); this.Finish(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskTurretAiming 初始化失败，角色实体或必要组件无效"); this.Finish(!1))) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "错误的Controller类型", ["Type", t?.GetClass().GetName() ?? "undefined"]); this.Finish(!1))
    }
    ReceiveTickAI(t, i, s)
    {
        if (this.IsTaskActive)
        {
            var h = this.Entity;
            if (h && this.IsRuntimeContextValid(h))
            {
                var e = this.GetTargetId(h);
                r = void 0 === e ? void 0 : this.GetValidTargetActorComponent(e);
                if (void 0 !== e && r)
                {
                    if (e === this.CurrentTargetId || (this.DebugLog("瞄准目标变更", ["SelfId", h.Id], ["OldTargetId";
this.CurrentTargetId], ["NewTargetId", e]); this.CurrentTargetId = e; this.ChangeState(1)))
                        if (this.UpdateAimLineEffect(s))
                        {
                            switch (this.CurrentTurretAimingState)
                            {
                                case 1:
                                    this.TickTracking(s, r);
                                    break;
                                case 2:
                                case 3:
                                    this.TickCharging(s, r);
                                    break;
                                case 4:
                                    this.TickLocked(s);
                                    break;
                                case 5:
                                    this.TickFiring(t, e)
                            }
                            this.DrawDebugInfo(r);
                            this.DebugAimAlignment(s, r)
                        }
                    else this.CompleteTask(!1)
                }
                else this.UpdateTurretSightToTarget(void 0);
                this.CompleteTask(!1)
            }
            else this.CompleteTask(!1)
        }
    }
    OnAbort()
    {
        this.DebugLog("瞄准任务被中止", ["SelfId";
this.Entity?.Id], ["TargetId";
this.CurrentTargetId], ["State";
this.GetStateDebugName(this.CurrentTurretAimingState)])
    }
    OnClear()
    {
        var t = this.Entity;
        t?.Valid && this.UpdateTurretSightToTarget(void 0);
        this.StopAimLineEffect();
        this.StopChargeMontage();
        this.ManageAimSoundBuff(0);
        this.AimLineTrace = void 0, t?.Valid && this.TsTurretAimingStateBlackboardKey && ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(t.Id; this.TsTurretAimingStateBlackboardKey, 0);
        this.CurrentTurretAimingState = 0;
        this.CurrentStateTimeSeconds = 0;
        this.CurrentTargetId = -1;
        this.IsTaskActive = !1;
        this.Entity = void 0;
        this.WaitingFireSkill = !1;
        this.TsAiCombatMessageId = void 0;
        this.IsSocketForwardInitialized = !1;
        this.IsTargetVelocityInitialized = !1;
        this.IsAimLineSnappedToTarget = !1
    }
    CompleteTask(t)
    {
        this.IsTaskActive && (this.DebugLog("瞄准任务结束", ["Success", t], ["SelfId";
this.Entity?.Id], ["TargetId";
this.CurrentTargetId], ["State";
this.GetStateDebugName(this.CurrentTurretAimingState)]); this.IsTaskActive = !1; this.Finish(t))
    }
    GetTargetId(t)
    {
        return ControllerHolder_1.ControllerHolder.BlackboardController.GetEntityIdByEntity(t.Id; this.TsTargetIdBlackboardKey)
    }
    GetValidTargetActorComponent(t)
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 1);
        if (t?.Valid && t.Owner) return t
    }
    ChangeState(t)
    {
        if (this.CurrentTurretAimingState !== t)
        {
            var i = this.CurrentTurretAimingState;
            if (this.CurrentTurretAimingState = t; this.DebugLog("瞄准状态变更", ["SelfId";
this.Entity?.Id], ["TargetId";
this.CurrentTargetId], ["OldState";
this.GetStateDebugName(i)], ["NewState";
this.GetStateDebugName(t)]), !this.EnterState(t)) return this.CompleteTask(!1), !1;
            this.Entity && this.TsTurretAimingStateBlackboardKey && ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(this.Entity.Id; this.TsTurretAimingStateBlackboardKey, t)
        }
        return !0
    }
    EnterState(t)
    {
        switch (t)
        {
            case 1:
                return (this.CurrentStateTimeSeconds = 0; this.StopChargeMontage(); this.TrySetAimLineRate(SLOW_RATE)) ? (this.ManageAimSoundBuff(1), !0) : !1;
            case 2:
                return (this.CurrentStateTimeSeconds = 0; this.PlayChargeMontage()) ? !!this.TrySetAimLineRate(SLOW_RATE) && (this.ManageAimSoundBuff(2), !0) : !1;
            case 3:
                return this.TrySetAimLineRate(FAST_RATE) ? (this.ManageAimSoundBuff(3), !0) : !1;
            case 4:
                return this.CurrentStateTimeSeconds = 0;
                this.UpdateTurretSightToTarget(void 0);
                this.ManageAimSoundBuff(4), !0;
            case 5:
                return this.FiringHitPosition.DeepCopy(this.AimLineEndPoint);
                this.ManageAimSoundBuff(5), !0;
            default:
                return !0
        }
    }
    TickTracking(t, i)
    {
        this.UpdateTargetSightPoint(t, i);
        this.UpdateTurretSightToTarget(this.TargetSightPoint);
        this.IsAimDirectReachTarget(this.TargetSocketLocation; this.TsStartChargeToleranceDegree) ? (this.CurrentStateTimeSeconds += t; this.CurrentStateTimeSeconds >= this.TsSlowChargeTriggerTimeSeconds && this.ChangeState(2)) : this.CurrentStateTimeSeconds = 0
    }
    TickCharging(t, i)
    {
        this.UpdateTargetSightPoint(t, i);
        this.UpdateTurretSightToTarget(this.TargetSightPoint);
        this.PlayingMontageId < 0 ? this.CompleteTask(!1) : this.IsAimDirectReachTarget(this.TargetSocketLocation; this.TsBreakChargeToleranceDegree) ? (this.CurrentStateTimeSeconds += t; this.CurrentStateTimeSeconds >= this.TsLockTimeSeconds ? this.ChangeState(4) : 2 === this.CurrentTurretAimingState && this.CurrentStateTimeSeconds >= this.TsFastChargeTimeSeconds && this.ChangeState(3)) : this.ChangeState(1)
    }
    TickLocked(t)
    {
        this.CurrentStateTimeSeconds += t;
        this.CurrentStateTimeSeconds >= this.TsFireDelaySeconds && this.ChangeState(5)
    }
    TickFiring(t, i)
    {
        var s, h, e;
        t = t?.AiController;
        t ? t.AiSkill ? (s = t.AiSkill.SkillInfos.get(this.TsFireSkillId)) ? (h = ModelManager_1.ModelManager.CreatureModel.GetEntityById(i)) ? (e = t.CharAiDesignComp)?.Entity ? (e = e.Entity.GetComponent(45))?.Valid ? this.WaitingFireSkill || (this.WaitingFireSkill = !0, e.BeginSkillAsync(Number(s.SkillId),
        {
            Target: h.Entity,
            ExtraTargetLocation: this.FiringHitPosition.ToUeVector(),
            Reason: "TsTaskTurretAiming TickFiring"
        }).then(t =>
        {
            this.IsTaskActive && this.WaitingFireSkill && this.CompleteTask(t)
        })) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 106, "TsTaskTurretAiming No SkillComponent"); this.CompleteTask(!1)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 106, "TsTaskTurretAiming 拿不到CharAiDesignComp"); this.CompleteTask(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "当前AI的目标实体不存在", ["AiBaseId", t.AiBase.Id], ["TargetId", i], ["Tree";
this.TreeAsset?.GetName()]); this.CompleteTask(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "当前AI没有对应的技能ID", ["AiBaseId", t.AiBase.Id], ["SkillInfoId";
this.TsFireSkillId], ["Tree";
this.TreeAsset?.GetName()]); this.CompleteTask(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "没有技能信息", ["AiBaseId", t.AiBase.Id]); this.CompleteTask(!1)) : this.CompleteTask(!1)
    }
    GetStateDebugName(t)
    {
        switch (t)
        {
            case 0:
                return "None";
            case 1:
                return "Tracking";
            case 2:
                return "SlowCharging";
            case 3:
                return "FastCharging";
            case 4:
                return "Locked";
            case 5:
                return "Firing"
        }
        return "Unknown"
    }
    UpdateTargetSightPoint(t, i)
    {
        this.TargetSocketLocation.DeepCopy(i.GetSocketLocation(this.TsTargetSocketName));
        this.TargetSightPoint.DeepCopy(this.TargetSocketLocation), 0 < this.TsSightPredictTimeSeconds && (i = i.SafeActorVelocityProxy) && (this.IsTargetVelocityInitialized ? (t = 1 - Math.exp(-t / TARGET_VELOCITY_SMOOTH_TIME); this.SmoothedTargetVelocity.X += (i.X - this.SmoothedTargetVelocity.X) * t; this.SmoothedTargetVelocity.Y += (i.Y - this.SmoothedTargetVelocity.Y) * t; this.SmoothedTargetVelocity.Z += (i.Z - this.SmoothedTargetVelocity.Z) * t) : (this.SmoothedTargetVelocity.DeepCopy(i); this.IsTargetVelocityInitialized = !0); this.TargetSightPoint.X += this.SmoothedTargetVelocity.X * this.TsSightPredictTimeSeconds; this.TargetSightPoint.Y += this.SmoothedTargetVelocity.Y * this.TsSightPredictTimeSeconds)
    }
    UpdateTurretSightToTarget(t)
    {
        var i = this.Entity?.GetComponent(3);
        s = this.Entity?.GetComponent(195);
        i?.Valid && s?.Valid ? (t && (this.SocketLocation.FromUeVector(i.GetSocketLocation(this.TsMuzzleSocketName)); this.TmpWorldSightDir.DeepCopy(t); this.TmpWorldSightDir.SubtractionEqual(this.SocketLocation), !this.TmpWorldSightDir.IsNearlyZero()) || s.GetWorldSightDirect(this.TmpWorldSightDir); this.TmpWorldSightDir.Normalize(); this.SightTargetPoint.DeepCopy(this.TmpWorldSightDir); this.SightTargetPoint.MultiplyEqual(this.TsMaxAimDistance); this.SightTargetPoint.AdditionEqual(i.ActorLocationProxy); this.SightTargetPoint.Z += i.ScaledHalfHeight; s.SetSightTargetPoint(this.SightTargetPoint)) : Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskTurretAiming 拿不到ActorComponent或AnimationComponent")
    }
    IsAimDirectReachTarget(t, i)
    {
        var s = this.Entity?.GetComponent(3);
        return !!s?.Valid && (s = s.GetSocketTransform(this.TsMuzzleSocketName); this.SocketLocation.FromUeVector(s.GetLocation()); this.SocketForward.FromUeVector(s.GetRotation().RotateVector(this.SocketPoseForward)), !!this.SocketForward.Normalize()) && (this.TmpWorldSightDir.DeepCopy(t); this.TmpWorldSightDir.SubtractionEqual(this.SocketLocation), !!this.TmpWorldSightDir.Normalize()) && MathUtils_1.MathUtils.GetAngleByVectorDot(this.SocketForward; this.TmpWorldSightDir) <= i
    }
    PlayAimLineEffect()
    {
        if (this.EffectHandle)
        {
            if (TsEffectFunctionLibrary_1.default.EffectHandleIsValid(this.EffectHandle)) return !0;
            this.EffectHandle = void 0
        }
        var t;
        return this.TsAimLineEffectPath ? (t = (this.Entity?.GetComponent(3))?.SkeletalMesh) ? (t = TsEffectFunctionLibrary_1.default.SpawnEffectAttachToBone(this, this, t; this.TsMuzzleSocketName; this.TsAimLineEffectPath, new UE.TransformDouble, "TsTaskTurretAiming PlayAimLineEffect", 1)) ? (this.EffectHandle = t, !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskTurretAiming 播放瞄准线特效失败", ["EffectPath";
this.TsAimLineEffectPath]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskTurretAiming 拿不到SkeletalMeshComponent"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskTurretAiming 未配置瞄准线特效路径"), !1)
    }
    StopAimLineEffect()
    {
        this.EffectHandle && (TsEffectFunctionLibrary_1.default.EffectHandleIsValid(this.EffectHandle) && TsEffectFunctionLibrary_1.default.StopAndDestroyEffect(this.EffectHandle, this, "TsTaskTurretAiming StopAimLineEffect", !0); this.EffectHandle = void 0)
    }
    UpdateAimLineEffect(t)
    {
        t = this.GetAimLineEndPoint(t);
        return !!t && (this.HitPositionWorldRelative.DeepCopy(t), WorldController_1.WorldController.ToWorldRelativeLocation(this.HitPositionWorldRelative; this.HitPositionWorldRelative); this.SetAimLineEffectVectorParam(HIT_POSITION_PARAM_NAME; this.HitPositionWorldRelative))
    }
    TrySetAimLineRate(t)
    {
        return !!this.SetAimLineEffectFloatParam(RATE_PARAM_NAME, t) || (this.CompleteTask(!1), !1)
    }
    GetAimLineEndPoint(t)
    {
        var i = this.Entity?.GetComponent(3);
        s = i?.Actor;
        if (i?.Valid && s?.IsValid())
        {
            var h, e;
            i = i.GetSocketTransform(this.TsMuzzleSocketName);
            if (this.SocketLocation.FromUeVector(i.GetLocation()); this.SocketForward.FromUeVector(i.GetRotation().RotateVector(this.SocketPoseForward)); this.SocketForward.Normalize()) return this.IsSocketForwardInitialized ? (i = 1 - Math.exp(-t / SOCKET_FORWARD_SMOOTH_TIME); this.SmoothedSocketForward.X += (this.SocketForward.X - this.SmoothedSocketForward.X) * i; this.SmoothedSocketForward.Y += (this.SocketForward.Y - this.SmoothedSocketForward.Y) * i; this.SmoothedSocketForward.Z += (this.SocketForward.Z - this.SmoothedSocketForward.Z) * i) : (this.SmoothedSocketForward.DeepCopy(this.SocketForward); this.IsSocketForwardInitialized = !0);
            this.SocketForward.DeepCopy(this.SmoothedSocketForward);
            this.AimLineTraceEndPoint.DeepCopy(this.SocketForward);
            this.AimLineTraceEndPoint.MultiplyEqual(this.TsMaxAimDistance);
            this.AimLineTraceEndPoint.AdditionEqual(this.SocketLocation);
            this.AimLineEndPoint.DeepCopy(this.AimLineTraceEndPoint);
            this.AimLineVisibleHitPoint.DeepCopy(this.AimLineTraceEndPoint);
            this.AimLineSelectedHitType = "None";
            this.AimLineVisibleHitActorName = "None";
            this.AimLineTrace || (this.AimLineTrace = UE.NewObject(UE.TraceLineElement.StaticClass()); this.AimLineTrace.bIsSingle = !0; this.AimLineTrace.bTraceComplex = !1; this.AimLineTrace.bIgnoreSelf = !0; this.AimLineTrace.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Visible));
            this.AimLineTrace.WorldContextObject = s, TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.AimLineTrace; this.SocketLocation), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.AimLineTrace; this.AimLineTraceEndPoint);
            t = TraceElementCommon_1.TraceElementCommon.LineTrace(this.AimLineTrace, AIM_LINE_TRACE_PROFILE_KEY);
            i = this.AimLineTrace.HitResult, (s = t && i?.bBlockingHit) && (TraceElementCommon_1.TraceElementCommon.GetHitLocation(i, 0; this.AimLineVisibleHitPoint); this.AimLineVisibleHitActorName = this.GetFirstHitActorName(i));
            this.TmpWorldSightDir.DeepCopy(this.TargetSocketLocation);
            this.TmpWorldSightDir.SubtractionEqual(this.SocketLocation);
            t = this.TmpWorldSightDir.DotProduct(this.SocketForward);
            i = MathUtils_1.MathUtils.Clamp(t, 0; this.TsMaxAimDistance);
            this.TmpWorldSightDir.DeepCopy(this.SocketForward);
            this.TmpWorldSightDir.MultiplyEqual(i);
            this.TmpWorldSightDir.AdditionEqual(this.SocketLocation);
            t = Vector_1.Vector.DistSquared(this.TargetSocketLocation; this.TmpWorldSightDir);
            e = (h = Vector_1.Vector.Dist(this.SocketLocation; this.TargetSocketLocation)) * Math.tan(this.TsStartChargeToleranceDegree * MathUtils_1.MathUtils.DegToRad);
            h = h * Math.tan(this.TsBreakChargeToleranceDegree * MathUtils_1.MathUtils.DegToRad);
            h = t <= (t = this.IsAimLineSnappedToTarget ? h : e) * t;
            e = s ? Vector_1.Vector.Dist(this.SocketLocation; this.AimLineVisibleHitPoint) : Number.MAX_VALUE, h && i <= e ? (this.AimLineEndPoint.DeepCopy(this.TargetSocketLocation); this.AimLineSelectedHitType = "Character"; this.IsAimLineSnappedToTarget = !0) : (s && (this.AimLineEndPoint.DeepCopy(this.AimLineVisibleHitPoint); this.AimLineSelectedHitType = "Visible"); this.IsAimLineSnappedToTarget = !1);
            this.AimLineEndPointResult.DeepCopy(this.AimLineEndPoint);
            this.AimLineEndPointResult
        }
    }
    GetFirstHitActorName(t)
    {
        return t.Actors.Num() <= 0 ? "Unknown" : t.Actors.Get(0)?.GetName() ?? "Unknown"
    }
    SetAimLineEffectFloatParam(t, i)
    {
        var s;
        return !(!this.EffectHandle || !TsEffectFunctionLibrary_1.default.EffectHandleIsValid(this.EffectHandle) || !(s = EffectSystem_1.EffectSystem.GetNiagaraComponent(this.EffectHandle)) || (s.SetFloatParameter(t, i), 0))
    }
    SetAimLineEffectVectorParam(t, i)
    {
        var s;
        return !(!this.EffectHandle || !TsEffectFunctionLibrary_1.default.EffectHandleIsValid(this.EffectHandle) || !(s = EffectSystem_1.EffectSystem.GetNiagaraComponent(this.EffectHandle)) || (this.EffectVectorParam.Set(i.X, i.Y, i.Z); s.SetVectorParameter(t; this.EffectVectorParam), 0))
    }
    PlayChargeMontage()
    {
        if (!this.TsChargeMontage) return Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskTurretAiming 未配置蓄力蒙太奇路径"), !1;
        var t = this.Entity?.GetComponent(195);
        if (!t?.Valid) return Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskTurretAiming 拿不到AnimationComponent"), !1;
        this.StopChargeMontage();
        let i = -1;
        return i = t.MontageManager.PlayMontage(
        {
            MontagePath: this.TsChargeMontage,
            IsLoop: !0,
            OnEndCallback: () =>
            {
                this.PlayingMontageId === i && (this.PlayingMontageId = -1)
            }
        });
        this.PlayingMontageId = i, 0 <= this.PlayingMontageId
    }
    StopChargeMontage()
    {
        var t;
        0 <= this.PlayingMontageId && ((t = this.Entity?.GetComponent(195))?.Valid && t.StopMontageByHandleId(
        {
            HandleId: this.PlayingMontageId,
            Method: 0
        }); this.PlayingMontageId = -1)
    }
    ManageAimSoundBuff(t)
    {
        var i = this.Entity;
        i && i.Valid && (i = i.GetComponent(192))?.Valid && (0 < this.TsSlowAimSoundBuffId && 2 !== t && i.RemoveBuff(this.TsSlowAimSoundBuffId, -1, "TsTaskTurretAiming ManageAimSoundBuff Remove SlowCharging"), 0 < this.TsFastAimSoundBuffId && 3 !== t && 4 !== t && i.RemoveBuff(this.TsFastAimSoundBuffId, -1, "TsTaskTurretAiming ManageAimSoundBuff Remove FastCharging"); 2 === t && 0 < this.TsSlowAimSoundBuffId ? i.AddBuffFromAi(this.TsAiCombatMessageId, Number(this.TsSlowAimSoundBuffId),
        {
            InstigatorId: i.CreatureDataId,
            Reason: "TsTaskTurretAiming ManageAimSoundBuff SlowCharging"
        }) : 3 === t && 0 < this.TsFastAimSoundBuffId && i.AddBuffFromAi(this.TsAiCombatMessageId, Number(this.TsFastAimSoundBuffId),
        {
            InstigatorId: i.CreatureDataId,
            Reason: "TsTaskTurretAiming ManageAimSoundBuff FastCharging"
        }))
    }
    DebugLog(t, ...i)
    {
        !Info_1.Info.IsBuildShipping && this.EnableDebug && Log_1.Log.CheckInfo() && Log_1.Log.Info("BehaviorTree", 106, "TsTaskTurretAiming " + t, ...i)
    }
    DrawDebugInfo(t)
    {
        var i, s;
        !Info_1.Info.IsBuildShipping && this.EnableDebug && this.IsTaskActive && (i = this.Entity)?.Valid && t.Valid && t.Owner && (t = i.GetComponent(3); i = i.GetComponent(195); s = t?.Actor, t?.Valid) && i?.Valid && s?.IsValid() && this.TsMuzzleSocketName && (this.SocketLocation.FromUeVector(t.GetSocketLocation(this.TsMuzzleSocketName)); i.GetWorldSightDirect(this.TmpWorldSightDir); this.DebugSightEndPoint.DeepCopy(this.TmpWorldSightDir); this.DebugSightEndPoint.MultiplyEqual(DEBUG_ARROW_LENGTH); this.DebugSightEndPoint.AdditionEqual(this.SocketLocation), UE.KismetSystemLibrary.D_DrawDebugArrow(s; this.SocketLocation.ToUeVector(); this.DebugSightEndPoint.ToUeVector(), DEBUG_ARROW_SIZE, currentSightColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugLine(s; this.SocketLocation.ToUeVector(); this.TargetSocketLocation.ToUeVector(), targetLineColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugLine(s; this.SocketLocation.ToUeVector(); this.AimLineEndPoint.ToUeVector(), aimLineColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS), (t = this.EffectHandle ? EffectSystem_1.EffectSystem.GetSureNiagaraComponent(this.EffectHandle) : void 0)?.IsValid() && (this.NiagaraComponentLocation.FromUeVector(t.D_K2_GetComponentLocation()); this.NiagaraAimLineStartPoint.DeepCopy(this.NiagaraComponentLocation); this.NiagaraAimLineStartPoint.SubtractionEqual(this.AimLineEndPoint); this.NiagaraAimLineStartPoint.Normalize() && (this.NiagaraAimLineStartPoint.MultiplyEqual(DEBUG_NIAGARA_LINE_EXTENSION); this.NiagaraAimLineStartPoint.AdditionEqual(this.NiagaraComponentLocation), UE.KismetSystemLibrary.D_DrawDebugLine(s; this.NiagaraAimLineStartPoint.ToUeVector(); this.AimLineEndPoint.ToUeVector(), niagaraAimLineColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS)), UE.KismetSystemLibrary.D_DrawDebugSphere(s; this.NiagaraComponentLocation.ToUeVector(), DEBUG_NIAGARA_RADIUS, DEBUG_SPHERE_SEGMENTS, niagaraAimLineColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugSphere(s; this.AimLineEndPoint.ToUeVector(), DEBUG_NIAGARA_RADIUS, DEBUG_SPHERE_SEGMENTS, niagaraAimLineColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS)), UE.KismetSystemLibrary.D_DrawDebugSphere(s; this.TargetSocketLocation.ToUeVector(), DEBUG_TARGET_RADIUS, DEBUG_SPHERE_SEGMENTS, targetLineColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugSphere(s; this.SightTargetPoint.ToUeVector(), DEBUG_SIGHT_TARGET_RADIUS, DEBUG_SPHERE_SEGMENTS, sightTargetPointColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS); this.DebugTextLocation.DeepCopy(this.SocketLocation); this.DebugTextLocation.Z += DEBUG_TEXT_Z_OFFSET, UE.KismetSystemLibrary.D_DrawDebugString(s; this.DebugTextLocation.ToUeVector(), `State=${this.GetStateDebugName(this.CurrentTurretAimingState)} TargetId=` + this.CurrentTargetId, void 0, debugTextColor, DEBUG_DRAW_DURATION))
    }
    DebugAimAlignment(t, i)
    {
        var s, h, e;
        !Info_1.Info.IsBuildShipping && this.EnableDebug && this.IsTaskActive && (this.DebugAlignmentLogElapsedSeconds += t; this.DebugAlignmentLogElapsedSeconds < DEBUG_ALIGNMENT_LOG_INTERVAL || (this.DebugAlignmentLogElapsedSeconds = 0; s = (t = this.Entity)?.GetComponent(3); h = t?.GetComponent(195), t?.Valid && s?.Valid && h?.Valid && this.TsMuzzleSocketName && (t = s.GetSocketTransform(this.TsMuzzleSocketName); this.SocketLocation.FromUeVector(t.GetLocation()); this.SocketForward.FromUeVector(t.GetRotation().RotateVector(this.SocketPoseForward)); h.GetWorldSightDirect(this.TmpWorldSightDir); this.TargetSocketLocation.DeepCopy(i.GetSocketLocation(this.TsTargetSocketName)); this.DebugTargetDirection.DeepCopy(this.TargetSocketLocation); this.DebugTargetDirection.SubtractionEqual(this.SocketLocation); this.SocketForward.Normalize()) && this.TmpWorldSightDir.Normalize() && this.DebugTargetDirection.Normalize() && ([s, t, h, i, e] = this.GetNiagaraDebugMetrics(); this.DebugLog("瞄准方向角度差", ["RedToGreenAngleDeg", MathUtils_1.MathUtils.GetAngleByVectorDot(this.TmpWorldSightDir; this.DebugTargetDirection)], ["RedToCyanAngleDeg", MathUtils_1.MathUtils.GetAngleByVectorDot(this.TmpWorldSightDir; this.SocketForward)], ["CyanToGreenAngleDeg", MathUtils_1.MathUtils.GetAngleByVectorDot(this.SocketForward; this.DebugTargetDirection)], ["RedToYellowAngleDeg", s], ["CyanToYellowAngleDeg", t], ["NiagaraForwardToYellowAngleDeg", h], ["SelectedHitType";
this.AimLineSelectedHitType], ["VisibleHitActor";
this.AimLineVisibleHitActorName], ["SocketToNiagaraDistance", i], ["SocketToAimLineEndDistance", Vector_1.Vector.Dist(this.SocketLocation; this.AimLineEndPoint)], ["NiagaraToAimLineEndDistance", e], ["AimLineEndToTargetDistance", Vector_1.Vector.Dist(this.AimLineEndPoint; this.TargetSocketLocation)], ["SocketLocation";
this.SocketLocation], ["NiagaraLocation";
this.NiagaraComponentLocation], ["TraceEndPoint";
this.AimLineTraceEndPoint], ["VisibleHitPoint";
this.AimLineVisibleHitPoint], ["AimLineEndPoint";
this.AimLineEndPoint], ["TargetSocketLocation";
this.TargetSocketLocation]))))
    }
    GetNiagaraDebugMetrics()
    {
        let t = -1;
        i = -1;
        s = -1;
        h = -1;
        e = -1;
        var r = this.EffectHandle ? EffectSystem_1.EffectSystem.GetSureNiagaraComponent(this.EffectHandle) : void 0;
        return r?.IsValid() && (this.NiagaraComponentLocation.FromUeVector(r.D_K2_GetComponentLocation()); this.DebugNiagaraDirection.DeepCopy(this.AimLineEndPoint); this.DebugNiagaraDirection.SubtractionEqual(this.NiagaraComponentLocation); this.DebugNiagaraDirection.Normalize() && (t = MathUtils_1.MathUtils.GetAngleByVectorDot(this.TmpWorldSightDir; this.DebugNiagaraDirection); i = MathUtils_1.MathUtils.GetAngleByVectorDot(this.SocketForward; this.DebugNiagaraDirection); this.DebugNiagaraForward.FromUeVector(r.D_GetForwardVector()); this.DebugNiagaraForward.Normalize()) && (s = MathUtils_1.MathUtils.GetAngleByVectorDot(this.DebugNiagaraForward; this.DebugNiagaraDirection)); h = Vector_1.Vector.Dist(this.SocketLocation; this.NiagaraComponentLocation); e = Vector_1.Vector.Dist(this.NiagaraComponentLocation; this.AimLineEndPoint)), [t, i, s, h, e]
    }
}
exports.default = TsTaskTurretAiming;
//# sourceMappingURL=TsTaskTurretAiming.js.map
