"use strict";
var BaseGroupAiComponent_1;
__decorate = this && this.__decorate || function (t, i, o, s)
{
    var e;
    r = arguments.length;
    h = r < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, o) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, i, o, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(e = t[a]) && (h = (r < 3 ? e(h) : 3 < r ? e(i, o, h) : e(i, o)) || h);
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
        this.YfS = !1;
        this.zfS = !1;
        this.JfS = 0;
        this.ZfS = 0;
        this.eCS = !1;
        this.tCS = Vector_1.Vector.Create();
        this.iCS = Vector_1.Vector.Create();
        this.rCS = 0;
        this.oCS = -1;
        this.nCS = void 0;
        this.sCS = !1;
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
        this.zpS = (t, i) =>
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
        if (this.Lie = this.Entity.GetComponent(225); this.Lie && (this.Dcf = this.Bj0(); this.Dcf))
        {
            this.Hte = this.Entity.GetComponent(3);
            this.oRe = this.Entity.GetComponent(195);
            this.Gce = this.Entity.GetComponent(50);
            this.zLn = this.Entity.GetComponent(54);
            this.mBe = this.Entity.GetComponent(117);
            var t = this.Entity.GetComponent(0);
            t = (this.wDe = t.GetPbDataId(); this.Aj0 = !0; this.kj0(); this.Gj0(); this.qj0(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGroupAiSyncTagAdded; this.By0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGroupAiSyncTagRemoved; this.zpS), ModelManager_1.ModelManager.MonsterGroupPatrolModel?.GetGroupSyncTagIds(this.q8p));
            for (const i of t ?? []) this.By0(this.q8p, i)
        }
        return !0
    }
    OnEnd()
    {
        return this.Aj0 && (this.StopGroupPatrolEcologyAnimBlueprint(); this.StopPatrolMovement("BaseGroupAiComponent.OnEnd"); this.Oj0(); this.Fj0(); this.Nj0(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGroupAiSyncTagAdded; this.By0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGroupAiSyncTagRemoved; this.zpS); this.q8p = 0; this.Aj0 = !1; this.Lie = void 0; this.Hte = void 0; this.oRe = void 0; this.Gce = void 0; this.zLn = void 0; this.mBe = void 0; this.Dy0 = void 0; this.Dcf = void 0), !0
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
        return 1 !== t && (i ? !!o && (!!this.Gce?.MoveController.IsMoving() || this.zfS && !this.eCS && this.aCS()) : this.Gce?.MoveController.IsMoving() ?? !1)
    }
    StopGroupPatrolMovement(t, i, o, s, e)
    {
        if (this.StopPatrolMovement(e); 1 === t) return this.zLn?.Active && this.zLn.IsInPatrol() ? void(1 === i ? this.zLn.StopPatrol(o) : this.zLn.PausePatrol(o, s)) : void 0;
        this.Gce?.Active && this.Gce.MoveController.IsMoving() && this.Gce.MoveController.StopMove(e)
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
    StartGroupPatrolCaptain(t, i, o, s)
    {
        var e = this.zLn;
        return !(!e?.Active || e.IsInPatrol() || (e.GetIsPauseState(t) && e.StopPatrol(t, !0), e.StartSplineCurvePatrol(t, i, o, s), !e.IsInPatrol()))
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
        var s;
        return !!this.CanStartGroupPatrolInitMove() && (s = Math.max(PATROL_NAVIGATION_END_DISTANCE; this.Hte?.Radius ?? 0); t = {
            Position: t,
            CallbackList: [i],
            Distance: PATROL_NAVIGATION_END_DISTANCE + s,
            MoveState: CharacterUnifiedStateTypes_1.ECharMoveState.Walk,
            ReturnTimeoutFailed: PATROL_NAVIGATION_RETURN_TIMEOUT_SECONDS
        }; this.Gce.MoveController.MoveToLocation(t, void 0, o))
    }
    UpdateGroupPatrolNavigation(t, i, o, s, e)
    {
        var r, h, a;
        n = this.Gce?.MoveController;
        n && (r = Math.max(PATROL_NAVIGATION_END_DISTANCE; this.Hte?.Radius ?? 0), (a = (h = n.GetMoveToLocationLogic())?.GetCurrentDistance() ?? -1) < 0 ? (t = {
            Position: t(),
            ReferencePosition: t,
            Distance: PATROL_NAVIGATION_END_DISTANCE + r,
            MoveState: i,
            ReturnTimeoutFailed: PATROL_NAVIGATION_RETURN_TIMEOUT_SECONDS,
            TurnSpeed: s,
            ForceResetOnLargeDelta: this.ShouldForceResetPatrolOnLargeDelta(),
            LargeDeltaResetMinMove: PATROL_NAVIGATION_LARGE_DELTA_RESET_MIN_MOVE
        }, n.NavigateMoveToLocation(t, void 0, void 0, e)) : (h?.UpdateConfigMoveState(i); s = .02 * MathUtils_1.MathUtils.Clamp(a - 50 - r, -50, 300) * .125 + .875; this.ApplyPatrolFollowSpeed(s, o)))
    }
    SetGroupPatrolLocation(t, i)
    {
        this.Hte?.SetActorLocation(t.ToUeVector(), i, !1)
    }
    ApplyPatrolFollowSpeed(t, i)
    {
        this.zfS || this.oRe?.HasKuroRootMotion && (this.hCS(); this.lCS(1, t)) || (1 === this.rCS && this._CS(); this.Gce && (this.Gce.SetMaxSpeed(i * t); this.YfS = !0))
    }
    hCS()
    {
        this.YfS && (this.YfS = !1; this.Gce?.Active) && this.Gce.ResetMaxSpeed(this.mBe?.MoveState)
    }
    StartPrecisePatrolFollow()
    {
        if (!this.zfS)
        {
            if (!this.aCS()) return !1;
            this.zfS = !0;
            this.JfS = 0;
            this.ZfS = 0;
            this.eCS = !1;
            this.Gce?.AddInputMovementLock(PRECISE_PATROL_INPUT_MOVEMENT_LOCK);
            var t = this.Hte?.ActorLocationProxy;
            t && this.tCS.Set(t.X, t.Y, t.Z);
            this.hCS();
            this._CS();
            this.RefreshPrecisePatrolRootMotion(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 激活队员跟随驱动", ["PbDataId";
this.wDe], ["EntityId";
this.Entity.Id])
        }
        return !0
    }
    RefreshPrecisePatrolRootMotion()
    {
        this.zfS && 2 !== this.rCS && this.oRe?.HasKuroRootMotion && this.lCS(2, 0) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 关闭队员RootMotion位移缩放", ["PbDataId";
this.wDe], ["EntityId";
this.Entity.Id], ["SavedScale";
this.oCS])
    }
    TickPrecisePatrolFollow(t, i, o, s, e, r)
    {
        if (!this.aCS()) return this.StopPatrolMovement("BaseGroupAiComponent.TickPrecisePatrolFollow.Suspend"), 0;
        var h = this.Gce;
        a = this.Hte;
        if (!this.StartPrecisePatrolFollow()) return 0;
        this.RefreshPrecisePatrolRootMotion();
        this.SetPatrolMoveState(s);
        var s = a.ActorLocationProxy;
        n = t.X - s.X;
        _ = t.Y - s.Y;
        l = Math.sqrt(n * n + _ * _);
        p = PATROL_FOLLOW_ARRIVE_DISTANCE + Math.max(PATROL_FOLLOW_ARRIVE_DISTANCE, a.Radius);
        P = l <= p;
        t = (GlobalData_1.GlobalData.IsPlayInEditor && MoveToLocationController_1.MoveToLocationController.DebugDraw && this.uCS(t); this.cCS(P));
        P = P && o < PATROL_CAPTAIN_STILL_SPEED || l <= MathUtils_1.MathUtils.KindaSmallNumber;
        return this.dCS(a, i, P, n, _, r), P ? (a.SetInputDirect(Vector_1.Vector.ZeroVectorProxy); this.tCS.Set(s.X, s.Y, s.Z), t) : (i = this.mCS(l, p, o, e), t | this.gCS(h, a, n, _, l, i, e))
    }
    aCS()
    {
        var t = this.Gce;
        i = this.Hte;
        return !(!(t?.Active && i?.Valid && t.CanMove()) || t.MoveController.IsMoving() || 1 !== (i = t.CharacterMovement?.MovementMode) && 2 !== i)
    }
    cCS(t)
    {
        return (this.eCS = t) ? (this.ZfS = 0, 1) : 0
    }
    dCS(t, i, o, s, e, r)
    {
        if (void 0 !== i)
        {
            i = MathCommon_1.MathCommon.DegreeToRadian(i);
            this.iCS.Set(Math.cos(i), Math.sin(i), 0)
        }
        else
        {
            if (o) return;
            this.iCS.Set(s, e, 0)
        }
        t.SetInputFacing(this.iCS);
        t.SetOverrideTurnSpeed(r)
    }
    gCS(t, i, o, s, e, r, h)
    {
        return i.SetInputDirect(r > MathUtils_1.MathUtils.SmallNumber ? i.ActorForwardProxy : Vector_1.Vector.ZeroVectorProxy);
        this.fCS(r, h) ? 2 : (i = Math.min(r * h, e); this.iCS.Set(o / e * i, s / e * i, 0), t.MoveCharacter(this.iCS, h, "MonsterGroupPatrol.Follow"), 0)
    }
    uCS(t)
    {
        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), 30, 10, ColorUtils_1.ColorUtils.LinearYellow)
    }
    OnPrecisePatrolFollowStuck(t)
    {
        this.ZfS = 0, t && (this.Hte?.SetActorLocation(t.ToUeVector(), "MonsterGroupInfo.OnFollowerStuck", !1); this.tCS.Set(t.X, t.Y, t.Z))
    }
    OnGroupPatrolCaptainReset(t, i)
    {
        t ? i && (this.Hte?.SetActorLocation(i.ToUeVector(), "MonsterGroupInfo.OnCaptainResetLocation", !1); this.tCS.Set(i.X, i.Y, i.Z); this.ZfS = 0; this.JfS = 0) : this.Gce?.MoveController.PullbackMoveToLocation()
    }
    StopPatrolMovement(t = "BaseGroupAiComponent.StopPatrolMovement")
    {
        var i = this.zfS;
        this.zfS = !1;
        this.JfS = 0;
        this.ZfS = 0;
        this.eCS = !1, i && this.Gce?.RemoveInputMovementLock(PRECISE_PATROL_INPUT_MOVEMENT_LOCK), i && this.Hte?.Valid && this.Hte.Active && this.Gce?.Active && !this.Gce.MoveController.IsMoving() && this.Hte.ClearInput(), i && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 停止队员跟随驱动", ["PbDataId";
this.wDe], ["EntityId";
this.Entity.Id], ["Reason", t]);
        this.hCS();
        this._CS()
    }
    mCS(t, i, o, s)
    {
        let e = 0;
        e = o < PATROL_CAPTAIN_STILL_SPEED ? (i = Math.max(t - i, 0); r = 0 < (r = this.Gce?.CharacterMovement?.GetMaxSpeed() ?? 0) ? r : PATROL_FOLLOW_MAX_SPEED_FLOOR, MathUtils_1.MathUtils.Clamp(2 * i, Math.min(50, r), r)) : (i = Math.max(o * PATROL_FOLLOW_MAX_SPEED_RATE, PATROL_FOLLOW_MAX_SPEED_FLOOR), MathUtils_1.MathUtils.Clamp(o + 1.5 * (t - PATROL_FOLLOW_STANDOFF_DISTANCE), 0, i));
        var r = 1 - Math.exp(-s / .15);
        return this.JfS += (e - this.JfS) * r;
        this.JfS
    }
    fCS(t, i)
    {
        var o = this.Hte.ActorLocationProxy;
        s = Vector_1.Vector.Dist2D(this.tCS, o) / i;
        return this.tCS.Set(o.X, o.Y, o.Z), t <= PATROL_FOLLOW_STUCK_MIN_SPEED ? (this.ZfS = 0, !1) : (s < Math.max(PATROL_FOLLOW_STUCK_MIN_SPEED, t * PATROL_FOLLOW_STUCK_SPEED_RATE) ? this.ZfS += i : this.ZfS = 0; this.ZfS >= PATROL_FOLLOW_STUCK_TIME_SECONDS)
    }
    lCS(t, i)
    {
        var o = this.Hte?.Owner;
        return o instanceof UE.Character && (this.rCS !== t && (this._CS(); this.oCS = o.GetAnimRootMotionTranslationScale(); this.rCS = t); o.SetAnimRootMotionTranslationScale(i), !0)
    }
    _CS()
    {
        var t;
        0 !== this.rCS && ((t = this.Hte?.Owner) instanceof UE.Character && 0 <= this.oCS && t.SetAnimRootMotionTranslationScale(this.oCS); this.oCS = -1; this.rCS = 0)
    }
    StartGroupPatrolEcologyAnimBlueprint(t)
    {
        this.nCS !== t && (void 0 !== this.nCS && this.StopGroupPatrolEcologyAnimBlueprint(); this.nCS = t; this.Entity.GetComponent(116)?.SyncLinkGameplayAnimBlueprint(10); this.Gce && (this.sCS = this.Gce.IsRegionMoveMode; this.Gce.IsRegionMoveMode = !0); t === IComponent_1.EGroupAiEcologyGameplayType.FloatParade) && this.Lie?.TagContainer.UpdateExactTag(1, 1804539258, 1)
    }
    StopGroupPatrolEcologyAnimBlueprint()
    {
        var t = this.nCS;
        void 0 !== t && (this.nCS = void 0; this.Entity.GetComponent(116)?.SyncLinkGameplayAnimBlueprint(0); this.Gce && (this.Gce.IsRegionMoveMode = this.sCS); this.sCS = !1; t === IComponent_1.EGroupAiEcologyGameplayType.FloatParade) && this.Lie?.TagContainer.UpdateExactTag(1, 1804539258, -1)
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
                for (const s of t) this.Lie?.RemoveTagAddOrRemoveListener(s; this.xy0)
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
BaseGroupAiComponent = BaseGroupAiComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(349)], BaseGroupAiComponent);
exports.BaseGroupAiComponent = BaseGroupAiComponent;
//# sourceMappingURL=BaseGroupAiComponent.js.map
