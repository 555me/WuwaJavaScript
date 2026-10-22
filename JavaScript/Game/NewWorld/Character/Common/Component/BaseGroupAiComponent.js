"use strict";
var BaseGroupAiComponent_1;
__decorate = this && this.__decorate || function (t, i, o, e)
{
    var s;
    r = arguments.length;
    h = r < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, o) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, i, o, e);
    else
        for (var a = t.length - 1; 0 <= a; a--)(s = t[a]) && (h = (r < 3 ? s(h) : 3 < r ? s(i, o, h) : s(i, o)) || h);
    return 3 < r && h && Object.defineProperty(i, o, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseGroupAiComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils");
MathCommon_1 = require("../../../../../Core/Utils/Math/MathCommon");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../../GlobalData");
ModelManager_1 = require("../../../../Manager/ModelManager");
ColorUtils_1 = require("../../../../Utils/ColorUtils");
MonsterGroupEcologyController_1 = require("../../Monster/Controller/MonsterGroupEcologyController");
MonsterGroupPatrolController_1 = require("../../Monster/Controller/MonsterGroupPatrolController");
CharacterUnifiedStateTypes_1 = require("./Abilities/CharacterUnifiedStateTypes");
MoveToLocationController_1 = require("./Move/MoveToLocationController");
PATROL_CAPTAIN_STILL_SPEED = 10;
PATROL_FOLLOW_STANDOFF_DISTANCE = 100;
PATROL_FOLLOW_MAX_SPEED_RATE = 3;
PATROL_FOLLOW_MAX_SPEED_FLOOR = 100;
PATROL_FOLLOW_ARRIVE_DISTANCE = 50;
PATROL_FOLLOW_STUCK_MIN_SPEED = 30;
PATROL_FOLLOW_STUCK_SPEED_RATE = .25;
PATROL_FOLLOW_STUCK_TIME_SECONDS = 3;
PRECISE_PATROL_INPUT_MOVEMENT_LOCK = "GroupPatrolPreciseFollow";
PRECISE_PATROL_FOLLOW_MODEL_BUFFER_TIME_MS = 100;
PRECISE_PATROL_FOLLOW_MODEL_BUFFER_MAX_DISTANCE = 300;
PATROL_NAVIGATION_END_DISTANCE = 30;
PATROL_NAVIGATION_RETURN_TIMEOUT_SECONDS = 3;
PATROL_NAVIGATION_LARGE_DELTA_RESET_MIN_MOVE = 500;
let BaseGroupAiComponent = BaseGroupAiComponent_1 = class BaseGroupAiComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Aj0 = !1;
        this.q8p = 0;
        this.Dcf = void 0;
        this.Lie = void 0;
        this.wDe = 0;
        this.Hte = void 0;
        this.oRe = void 0;
        this.Gce = void 0;
        this.zLn = void 0;
        this.mBe = void 0;
        this.BLS = !1;
        this.kLS = !1;
        this.GLS = 0;
        this.OLS = 0;
        this.qLS = !1;
        this.FLS = Vector_1.Vector.Create();
        this.NLS = Vector_1.Vector.Create();
        this.VLS = 0;
        this.HLS = -1;
        this.jLS = void 0;
        this.$LS = !1;
        this.Dy0 = void 0;
        this.kln = !1;
        this.xy0 = (t, i) =>
        {
            this.kln || this.Dy0 && this.Dy0.includes(t) && i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Tag] 自身Tag添加，广播同步事件", ["TagId", t], ["OwnerPbDataId";
this.q8p], ["EntityId";
this.Entity.Id]); this.kln = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGroupAiSyncTagAdded; this.q8p, t); this.kln = !1)
        };
        this.By0 = (t, i) =>
        {
            t !== this.q8p || this.kln || this.Lie && (this.Lie.HasTag(i) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Tag] 收到群组同步事件时已持有Tag，跳过重复添加", ["TagId", i], ["OwnerPbDataId";
this.q8p], ["EntityId";
this.Entity.Id]) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Tag] 收到同组同步事件，给自己加Tag", ["TagId", i], ["OwnerPbDataId";
this.q8p], ["EntityId";
this.Entity.Id]); this.kln = !0; this.Lie.AddTag(i); this.kln = !1))
        };
        this.kbS = (t, i) =>
        {
            t !== this.q8p || this.kln || this.Lie && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Tag] 收到同组同步事件，给自己移除Tag及其子Tag", ["TagId", i], ["OwnerPbDataId", t], ["EntityId";
this.Entity.Id]); this.kln = !0; this.Lie.RemoveTag(i); this.kln = !1)
        };
        this.V$o = void 0;
        this.Uj0 = 0;
        this.Dj0 = 0;
        this.xj0 = !1
    }
    OnStart()
    {
        if (this.Lie = this.Entity.GetComponent(227); this.Lie && (this.Dcf = this.Bj0(); this.Dcf))
        {
            this.Hte = this.Entity.GetComponent(3);
            this.oRe = this.Entity.GetComponent(196);
            this.Gce = this.Entity.GetComponent(51);
            this.zLn = this.Entity.GetComponent(55);
            this.mBe = this.Entity.GetComponent(118);
            var t = this.Entity.GetComponent(0);
            t = (this.wDe = t.GetPbDataId(); this.Aj0 = !0; this.kj0(); this.Gj0(); this.qj0(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGroupAiSyncTagAdded; this.By0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGroupAiSyncTagRemoved; this.kbS), ModelManager_1.ModelManager.MonsterGroupPatrolModel?.GetGroupSyncTagIds(this.q8p));
            for (const i of t ?? []) this.By0(this.q8p, i)
        }
        return !0
    }
    OnEnd()
    {
        return this.Aj0 && (this.StopGroupPatrolEcologyAnimBlueprint(); this.StopPatrolMovement("BaseGroupAiComponent.OnEnd"); this.Oj0(); this.Fj0(); this.Nj0(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGroupAiSyncTagAdded; this.By0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGroupAiSyncTagRemoved; this.kbS); this.q8p = 0; this.Aj0 = !1; this.Lie = void 0; this.Hte = void 0; this.oRe = void 0; this.Gce = void 0; this.zLn = void 0; this.mBe = void 0; this.Dy0 = void 0; this.Dcf = void 0), !0
    }
    Bj0()
    {
        var t = this.Entity.GetComponent(0);
        if (t)
        {
            var i = t.GetOwnerIncId();
            if (!(i <= 0) && t.GetEntityConfigType() === Protocol_1.Aki.Protocol.rLs.F6n)
            {
                i = ModelManager_1.ModelManager.CreatureModel.GetEntityOwner(ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId; t.GetPbDataId());
                if (i && "Entity" === i.Type)
                {
                    t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(i.EntityId);
                    if (t)
                    {
                        var o = (0, IComponent_1.getComponent)(t.ComponentsData, "GroupAiComponent");
                        if (o) return this.q8p = t.Id,
                        {
                            GroupEntityId: i.EntityId,
                            GroupComp: o
                        }
                    }
                }
            }
        }
    }
    kj0()
    {
        var t;
        this.Dcf?.GroupComp?.Option.Type === IComponent_1.EGroupAiMode.Patrol && (t = this.Entity.GetComponent(0)) && MonsterGroupPatrolController_1.MonsterGroupPatrolController.RegisterMonsterPbDataId(this.Dcf.GroupEntityId; this.Entity; t.GetPbDataId(); this.Dcf.GroupComp)
    }
    Oj0()
    {
        MonsterGroupPatrolController_1.MonsterGroupPatrolController.RemoveEntityFromMonsterGroup(this.Entity.Id; this.wDe)
    }
    OnGroupPatrolRegistered()
    {}
    ShouldForceResetPatrolOnLargeDelta()
    {
        return !0
    }
    PushPatrolMoveInfo(t)
    {
        this.Gce?.MoveController.PushMoveInfo()
    }
    IsGroupPatrolEntityActive()
    {
        return !!(this.Hte?.Active && this.Hte.Entity.Active && this.Gce?.Active && 0 != (8 & this.Hte.Entity.Flag))
    }
    IsGroupPatrolEntityValid()
    {
        return !(!this.Hte?.Valid || !this.Gce?.Valid)
    }
    IsGroupPatrolMemberMoving(t, i, o)
    {
        return 1 !== t && (i ? !!o && (!!this.Gce?.MoveController.IsMoving() || this.kLS && !this.qLS && this.WLS()) : this.Gce?.MoveController.IsMoving() ?? !1)
    }
    StopGroupPatrolMovement(t, i, o, e, s)
    {
        if (this.StopPatrolMovement(s); 1 === t) return this.zLn?.Active && this.zLn.IsInPatrol() ? void(1 === i ? this.zLn.StopPatrol(o) : this.zLn.PausePatrol(o, e)) : void 0;
        this.Gce?.Active && this.Gce.MoveController.IsMoving() && this.Gce.MoveController.StopMove(s)
    }
    GetPatrolMoveState()
    {
        return this.mBe?.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Run ? CharacterUnifiedStateTypes_1.ECharMoveState.Run : CharacterUnifiedStateTypes_1.ECharMoveState.Walk
    }
    SetPatrolMoveState(t)
    {
        this.mBe && this.mBe.MoveState !== t && this.mBe.SetMoveState(t)
    }
    GetPatrolMaxSpeed()
    {
        return this.Gce?.CharacterMovement?.GetMaxSpeed()
    }
    PrepareGroupPatrolCaptain(t, i)
    {
        return this.zLn?.IsInPatrol() && this.zLn.PausePatrol(t, i);
        this.zLn?.Active ?? !1
    }
    StartGroupPatrolCaptain(t, i, o, e)
    {
        var s = this.zLn;
        return !(!s?.Active || s.IsInPatrol() || (s.GetIsPauseState(t) && s.StopPatrol(t, !0), s.StartSplineCurvePatrol(t, i, o, e), !s.IsInPatrol()))
    }
    GetGroupPatrolLastPointRawIndex()
    {
        return this.zLn?.GetLastPointRawIndex() ?? -1
    }
    IsGroupPatrolPositiveDirection()
    {
        return this.zLn?.IsPositiveDirection() ?? !0
    }
    CanStartGroupPatrolInitMove()
    {
        return !(!this.Gce?.Active || this.Gce.MoveController.IsMoving())
    }
    StartGroupPatrolInitMove(t, i, o)
    {
        var e;
        return !!this.CanStartGroupPatrolInitMove() && (e = Math.max(PATROL_NAVIGATION_END_DISTANCE; this.Hte?.Radius ?? 0); t = {
            Position: t,
            CallbackList: [i],
            Distance: PATROL_NAVIGATION_END_DISTANCE + e,
            MoveState: CharacterUnifiedStateTypes_1.ECharMoveState.Walk,
            ReturnTimeoutFailed: PATROL_NAVIGATION_RETURN_TIMEOUT_SECONDS
        }; this.Gce.MoveController.MoveToLocation(t, void 0, o))
    }
    UpdateGroupPatrolNavigation(t, i, o, e, s)
    {
        var r, h, a;
        n = this.Gce?.MoveController;
        n && (r = Math.max(PATROL_NAVIGATION_END_DISTANCE; this.Hte?.Radius ?? 0), (a = (h = n.GetMoveToLocationLogic())?.GetCurrentDistance() ?? -1) < 0 ? (t = {
            Position: t(),
            ReferencePosition: t,
            Distance: PATROL_NAVIGATION_END_DISTANCE + r,
            MoveState: i,
            ReturnTimeoutFailed: PATROL_NAVIGATION_RETURN_TIMEOUT_SECONDS,
            TurnSpeed: e,
            ForceResetOnLargeDelta: this.ShouldForceResetPatrolOnLargeDelta(),
            LargeDeltaResetMinMove: PATROL_NAVIGATION_LARGE_DELTA_RESET_MIN_MOVE
        }, n.NavigateMoveToLocation(t, void 0, void 0, s)) : (h?.UpdateConfigMoveState(i); e = .02 * MathUtils_1.MathUtils.Clamp(a - 50 - r, -50, 300) * .125 + .875; this.ApplyPatrolFollowSpeed(e, o)))
    }
    SetGroupPatrolLocation(t, i)
    {
        this.Hte?.SetActorLocation(t.ToUeVector(), i, !1)
    }
    ApplyPatrolFollowSpeed(t, i)
    {
        this.kLS || this.oRe?.HasKuroRootMotion && (this.KLS(); this.QLS(1, t)) || (1 === this.VLS && this.XLS(); this.Gce && (this.Gce.SetMaxSpeed(i * t); this.BLS = !0))
    }
    KLS()
    {
        this.BLS && (this.BLS = !1; this.Gce?.Active) && this.Gce.ResetMaxSpeed(this.mBe?.MoveState)
    }
    StartPrecisePatrolFollow()
    {
        if (!this.kLS)
        {
            if (!this.WLS()) return !1;
            this.kLS = !0;
            this.GLS = 0;
            this.OLS = 0;
            this.qLS = !1;
            this.Gce?.AddInputMovementLock(PRECISE_PATROL_INPUT_MOVEMENT_LOCK);
            var t = this.Hte?.ActorLocationProxy;
            t && this.FLS.Set(t.X, t.Y, t.Z);
            this.KLS();
            this.XLS();
            this.RefreshPrecisePatrolRootMotion(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 激活队员跟随驱动", ["PbDataId";
this.wDe], ["EntityId";
this.Entity.Id])
        }
        return !0
    }
    RefreshPrecisePatrolRootMotion()
    {
        this.kLS && 2 !== this.VLS && this.oRe?.HasKuroRootMotion && this.QLS(2, 0) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 关闭队员RootMotion位移缩放", ["PbDataId";
this.wDe], ["EntityId";
this.Entity.Id], ["SavedScale";
this.HLS])
    }
    TickPrecisePatrolFollow(t, i, o, e, s, r)
    {
        var h = this.Hte;
        a = this.Gce;
        n = a?.CharacterMovement?.MovementMode;
        if (h?.Valid && h.Active && a?.Active && (1 === n || 2 === n || 3 === n || 0 === n || 7 === n) && Vector_1.Vector.Dist2D(t, h.ActorLocationProxy) > PRECISE_PATROL_FOLLOW_MODEL_BUFFER_MAX_DISTANCE) return this.T8M(t, "BaseGroupAiComponent.TickPrecisePatrolFollow.DistanceExceeded") ? this.zLS(!0) : 0;
        if (!this.WLS()) return this.StopPatrolMovement("BaseGroupAiComponent.TickPrecisePatrolFollow.Suspend"), 0;
        a = this.Gce;
        n = this.Hte;
        if (!this.StartPrecisePatrolFollow()) return 0;
        this.RefreshPrecisePatrolRootMotion();
        this.SetPatrolMoveState(e);
        var h = n.ActorLocationProxy;
        e = t.X - h.X;
        _ = t.Y - h.Y;
        l = Math.sqrt(e * e + _ * _);
        E = PATROL_FOLLOW_ARRIVE_DISTANCE + Math.max(PATROL_FOLLOW_ARRIVE_DISTANCE, n.Radius);
        P = l <= E;
        t = (GlobalData_1.GlobalData.IsPlayInEditor && MoveToLocationController_1.MoveToLocationController.DebugDraw && this.YLS(t); this.zLS(P));
        P = P && o < PATROL_CAPTAIN_STILL_SPEED || l <= MathUtils_1.MathUtils.KindaSmallNumber;
        return this.JLS(n, i, P, e, _, r), P ? (n.SetInputDirect(Vector_1.Vector.ZeroVectorProxy); this.FLS.Set(h.X, h.Y, h.Z), t) : (i = this.ZLS(l, E, o, s), t | this.ewS(a, n, e, _, l, i, s))
    }
    WLS()
    {
        var t = this.Gce;
        i = this.Hte;
        return !(!t?.Active || !i?.Valid || t.MoveController.IsMoving() || 1 !== (i = t.CharacterMovement?.MovementMode) && 2 !== i)
    }
    zLS(t)
    {
        return (this.qLS = t) ? (this.OLS = 0, 1) : 0
    }
    JLS(t, i, o, e, s, r)
    {
        if (void 0 !== i)
        {
            i = MathCommon_1.MathCommon.DegreeToRadian(i);
            this.NLS.Set(Math.cos(i), Math.sin(i), 0)
        }
        else
        {
            if (o) return;
            this.NLS.Set(e, s, 0)
        }
        t.SetInputFacing(this.NLS);
        t.SetOverrideTurnSpeed(r)
    }
    ewS(t, i, o, e, s, r, h)
    {
        return i.SetInputDirect(r > MathUtils_1.MathUtils.SmallNumber ? i.ActorForwardProxy : Vector_1.Vector.ZeroVectorProxy);
        this.twS(r, h) ? 2 : (i = Math.min(r * h, s); this.NLS.Set(o / s * i, e / s * i, 0), t.MoveCharacter(this.NLS, h, "MonsterGroupPatrol.Follow"), 0)
    }
    YLS(t)
    {
        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), 30, 10, ColorUtils_1.ColorUtils.LinearYellow)
    }
    OnPrecisePatrolFollowStuck(t)
    {
        return t ? this.T8M(t, "MonsterGroupInfo.OnFollowerStuck") : (this.OLS = 0, !1)
    }
    OnGroupPatrolCaptainArrivePoint(t)
    {
        this.T8M(t, "MonsterGroupInfo.OnCaptainArrivePoint")
    }
    OnGroupPatrolCaptainReset(t, i)
    {
        t ? i && this.T8M(i, "MonsterGroupInfo.OnCaptainResetLocation") : this.Gce?.MoveController.PullbackMoveToLocation()
    }
    T8M(t, i)
    {
        var o = this.Hte;
        if (!o?.Valid) return !1;
        var e = Vector_1.Vector.Dist2D(t, o.ActorLocationProxy);
        s = this.oRe;
        r = e <= PRECISE_PATROL_FOLLOW_MODEL_BUFFER_MAX_DISTANCE && !!s && 1 < this.Entity.GetTickInterval();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 队员Reset目标位置", ["Context", i], ["EntityId";
this.Entity.Id], ["PbDataId";
this.wDe], ["ModelBufferTimeMs", r ? PRECISE_PATROL_FOLLOW_MODEL_BUFFER_TIME_MS : 0], ["Target", t], ["CurrentPoint", o.ActorLocationProxy], ["Distance", e]), s?.MainAnimInstance?.ConsumeExtractedRootMotion(1), o.ClearInput(), e > PRECISE_PATROL_FOLLOW_MODEL_BUFFER_MAX_DISTANCE && s?.StopModelBuffer();
        let h;
        return r && s ? (r = s.GetMeshTransform(), (h = this.R8M(t, e, i)) && s.SetModelBuffer(r, PRECISE_PATROL_FOLLOW_MODEL_BUFFER_TIME_MS * ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation)) : h = this.R8M(t, e, i), !!h && (s = o.ActorLocationProxy; this.FLS.Set(s.X, s.Y, s.Z); this.OLS = 0; this.GLS = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 队员Reset目标位置结束", ["Context", i], ["EntityId";
this.Entity.Id], ["PbDataId";
this.wDe], ["ActorLocation", s], ["Distance", Vector_1.Vector.Dist2D(t, s)]), !0)
    }
    R8M(t, i, o)
    {
        var e = this.Hte;
        if (e.FixBornLocation("拉回目标点地面修正", !0, t, !1, !0)) return !0;
        e.ActorUpProxy.Multiply(e.ScaledHalfHeight; this.NLS);
        this.NLS.AdditionEqual(t);
        var s = e.SetActorLocation(this.NLS.ToUeVector(), "精确跟随地面修正失败，使用样条地面点换算Actor原点", !1);
        return s || Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol] 地面修正和非Sweep坐标保底均失败", ["Context", o], ["EntityId";
this.Entity.Id], ["PbDataId";
this.wDe], ["Target", t], ["ActorTarget";
this.NLS], ["ActorLocation", e.ActorLocationProxy], ["Distance", i]), s
    }
    StopPatrolMovement(t = "BaseGroupAiComponent.StopPatrolMovement")
    {
        var i = this.kLS;
        this.kLS = !1;
        this.GLS = 0;
        this.OLS = 0;
        this.qLS = !1, i && this.Gce?.RemoveInputMovementLock(PRECISE_PATROL_INPUT_MOVEMENT_LOCK), i && this.Hte?.Valid && this.Hte.Active && this.Gce?.Active && !this.Gce.MoveController.IsMoving() && this.Hte.ClearInput(), i && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 停止队员跟随驱动", ["PbDataId";
this.wDe], ["EntityId";
this.Entity.Id], ["Reason", t]);
        this.KLS();
        this.XLS()
    }
    ZLS(t, i, o, e)
    {
        let s = 0;
        s = o < PATROL_CAPTAIN_STILL_SPEED ? (i = Math.max(t - i, 0); r = 0 < (r = this.Gce?.CharacterMovement?.GetMaxSpeed() ?? 0) ? r : PATROL_FOLLOW_MAX_SPEED_FLOOR, MathUtils_1.MathUtils.Clamp(2 * i, Math.min(50, r), r)) : (i = Math.max(o * PATROL_FOLLOW_MAX_SPEED_RATE, PATROL_FOLLOW_MAX_SPEED_FLOOR), MathUtils_1.MathUtils.Clamp(o + 1.5 * (t - PATROL_FOLLOW_STANDOFF_DISTANCE), 0, i));
        var r = 1 - Math.exp(-e / .15);
        return this.GLS += (s - this.GLS) * r;
        this.GLS
    }
    twS(t, i)
    {
        var o = this.Hte.ActorLocationProxy;
        e = Vector_1.Vector.Dist2D(this.FLS, o) / i;
        return this.FLS.Set(o.X, o.Y, o.Z), t <= PATROL_FOLLOW_STUCK_MIN_SPEED ? (this.OLS = 0, !1) : (e < Math.max(PATROL_FOLLOW_STUCK_MIN_SPEED, t * PATROL_FOLLOW_STUCK_SPEED_RATE) ? this.OLS += i : this.OLS = 0; this.OLS >= PATROL_FOLLOW_STUCK_TIME_SECONDS)
    }
    QLS(t, i)
    {
        var o = this.Hte?.Owner;
        return o instanceof UE.Character && (this.VLS !== t && (this.XLS(); this.HLS = o.GetAnimRootMotionTranslationScale(); this.VLS = t); o.SetAnimRootMotionTranslationScale(i), !0)
    }
    XLS()
    {
        var t;
        0 !== this.VLS && ((t = this.Hte?.Owner) instanceof UE.Character && 0 <= this.HLS && t.SetAnimRootMotionTranslationScale(this.HLS); this.HLS = -1; this.VLS = 0)
    }
    StartGroupPatrolEcologyAnimBlueprint(t)
    {
        this.jLS !== t && (void 0 !== this.jLS && this.StopGroupPatrolEcologyAnimBlueprint(); this.jLS = t; this.Entity.GetComponent(117)?.SyncLinkGameplayAnimBlueprint(10); this.Gce && (this.$LS = this.Gce.IsRegionMoveMode; this.Gce.IsRegionMoveMode = !0); t === IComponent_1.EGroupAiEcologyGameplayType.FloatParade) && this.Lie?.TagContainer.UpdateExactTag(1, 1804539258, 1)
    }
    StopGroupPatrolEcologyAnimBlueprint()
    {
        var t = this.jLS;
        void 0 !== t && (this.jLS = void 0; this.Entity.GetComponent(117)?.SyncLinkGameplayAnimBlueprint(0); this.Gce && (this.Gce.IsRegionMoveMode = this.$LS); this.$LS = !1; t === IComponent_1.EGroupAiEcologyGameplayType.FloatParade) && this.Lie?.TagContainer.UpdateExactTag(1, 1804539258, -1)
    }
    Gj0()
    {
        if (this.Dcf?.GroupComp?.SyncTags && !(this.Dcf?.GroupComp.SyncTags.length <= 0))
        {
            this.Dy0 = [];
            for (const i of this.Dcf.GroupComp.SyncTags)
            {
                var t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(i);
                void 0 !== t && this.Dy0.push(t)
            }
            this.AddSyncTagList(this.Dy0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Tag] 初始化群组同步Tag配置", ["OwnerPbDataId";
this.q8p], ["SyncTagIds";
this.Dy0], ["EntityId";
this.Entity.Id])
        }
    }
    Fj0()
    {
        this.AddSyncTagList(this.Dy0, !1)
    }
    AddSyncTagList(t; i = !0)
    {
        if (t && 0 !== t.length)
            if (i)
                for (const o of t) this.Lie?.AddTagAddOrRemoveListener(o; this.xy0);
            else
                for (const e of t) this.Lie?.RemoveTagAddOrRemoveListener(e; this.xy0)
    }
    qj0()
    {
        if (this.Dcf?.GroupComp?.Option.Type === IComponent_1.EGroupAiMode.MonsterEcology)
        {
            var t;
            i = this.Entity.GetComponent(0);
            if (i)
            {
                if (this.Dcf?.GroupComp.Option.Type === IComponent_1.EGroupAiMode.MonsterEcology)
                    for (const o of this.Dcf.GroupComp.Option.Members) o.EntityId === this.wDe && (o.RelativeTransform && (t = o.RelativeTransform; this.V$o = Transform_1.Transform.Create(); this.V$o.GetLocation().Set(t.X ?? 0, t.Y ?? 0, t.Z ?? 0), BaseGroupAiComponent_1.Gue.Set(t.Pitch ?? 0, t.A ?? 0, t.Roll ?? 0), BaseGroupAiComponent_1.Gue.Quaternion(this.V$o.GetRotation()); this.V$o.SetScale3D(Vector_1.Vector.OneVectorProxy)), o.ActionTagAttach) && (this.Uj0 = o.ActionTagAttach.AttachEntityId ?? 0; this.Dj0 = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(o.ActionTagAttach.ActionTag));
                MonsterGroupEcologyController_1.MonsterGroupEcologyController.RegisterMonsterPbDataId(this.Dcf.GroupEntityId; this.Entity; i.GetPbDataId(); this.Dcf.GroupComp)
            }
        }
    }
    Nj0()
    {
        this.StopEcologyAction();
        this.xj0 = !1;
        this.Uj0 = 0;
        this.Dj0 = 0;
        this.V$o = void 0, MonsterGroupEcologyController_1.MonsterGroupEcologyController.RemoveEntityFromMonsterGroup(this.Entity.Id; this.wDe)
    }
    Vj0(t = !0)
    {
        0 !== this.Dj0 && (t ? this.Lie?.AddTag(this.Dj0) : this.Lie?.RemoveTag(this.Dj0))
    }
    RunEcologyAction()
    {
        this.xj0 || (this.xj0 = !0; this.Vj0(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Ecology] 开始生态表演", ["EntityId";
this.Entity.Id], ["PbDataId";
this.wDe], ["OwnerPbDataId";
this.q8p], ["ActionTag";
this.Dj0], ["AttachTarget";
this.Uj0]))
    }
    StopEcologyAction()
    {
        this.xj0 = !1;
        this.Vj0(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Ecology] 停止生态表演", ["EntityId";
this.Entity.Id], ["PbDataId";
this.wDe], ["OwnerPbDataId";
this.q8p], ["ActionTag";
this.Dj0], ["AttachTarget";
this.Uj0])
    }
    GetEcologyRelativeTransform()
    {
        return this.V$o
    }
    GetEcologyAttachTarget()
    {
        if (0 !== this.Uj0) return ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.Uj0)
    }
};
BaseGroupAiComponent.Gue = new Rotator_1.Rotator;
BaseGroupAiComponent = BaseGroupAiComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(351)], BaseGroupAiComponent);
exports.BaseGroupAiComponent = BaseGroupAiComponent;
//# sourceMappingURL=BaseGroupAiComponent.js.map
