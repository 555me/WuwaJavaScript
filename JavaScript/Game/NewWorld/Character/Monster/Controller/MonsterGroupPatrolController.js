"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MonsterGroupPatrolController = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Time_1 = require("../../../../../Core/Common/Time");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../../../Core/Framework/ControllerBase");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
CharacterUnifiedStateTypes_1 = require("../../Common/Component/Abilities/CharacterUnifiedStateTypes");
INTERVAL_TIME = 1e3;
PLAYER_PATROL_END_DISTANCE = 30;
PLAYER_PATROL_RETURN_TIMEOUT = 3;
PLAYER_PATROL_MAX_MOVE_FAILURES = 3;
PLAYER_PATROL_LARGE_DELTA_RESET_MIN_MOVE = 500;
PLAYER_PATROL_MIN_SPEED_RATE = 1;
PLAYER_PATROL_MAX_SPEED_RATE = 1.5;
PLAYER_PRECISE_PATROL_INPUT_MOVEMENT_LOCK = "MonsterGroupPatrol.PlayerPreciseFollow";
PLAYER_PATROL_STAND_MAX_SPEED = 10;
PLAYER_PATROL_STAND_DELAY_SECONDS = .3;
PLAYER_PATROL_MAX_DELTA_SECONDS = .1;
class MonsterGroupPatrolController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBeforeChangeRole; this.owS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart; this.nwS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle; this.swS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnRoleDead; this.awS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharUnpossessed; this.hwS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSetActorHidden; this.lwS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity; this._wS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharUseSkill; this.uwS), !0
    }
    static OnClear()
    {
        return this.StopPlayerGroupPatrol("MonsterGroupPatrolController.OnClear"), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBeforeChangeRole; this.owS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart; this.nwS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle; this.swS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharOnRoleDead; this.awS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharUnpossessed; this.hwS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSetActorHidden; this.lwS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this._wS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharUseSkill; this.uwS);
        this.Ozp.clear();
        this.eq0.clear(), !0
    }
    static OnTick(e)
    {
        if (this.cwS(e); this.dwS(e); this.mie += e, !(this.mie < INTERVAL_TIME))
        {
            this.mie = 0;
            this.Gzp();
            e = ModelManager_1.ModelManager.MonsterGroupPatrolModel?.MonsterGroups;
            if (e && 0 !== e.size)
            {
                let t = void 0;
                var r = TimerSystem_1.FlowTimeTimerSystem.Now;
                for (const i of e)
                {
                    var o = i[1];
                    o.HasMonsterInState(1) && o.ReadyToStartPatrol();
                    2 === o.GetAllMonsterInState() && o.CheckMonsterMoveSpeed(), o.TickWatchdog(r), o.ShouldRemove() && (t = t || []).push(i[0])
                }
                if (t)
                    for (const a of t) this.mwS?.GroupEntityId === a && this.StopPlayerGroupPatrol("参与的群组巡逻结束"), ModelManager_1.ModelManager.MonsterGroupPatrolModel?.RemoveMonsterGroup(a)
            }
        }
    }
    static dwS(t)
    {
        var e = t * MathUtils_1.MathUtils.MillisecondToSecond * Time_1.Time.TimeDilation * Time_1.Time.FlowTimeDilation;
        if (!(e <= MathUtils_1.MathUtils.SmallNumber))
        {
            t = ModelManager_1.ModelManager.MonsterGroupPatrolModel?.MonsterGroups;
            if (t && 0 !== t.size)
                for (const r of t) r[1].TickFollowerMovement(e)
        }
    }
    static RegisterMonsterPbDataId(t, e, r, o)
    {
        var i = ModelManager_1.ModelManager.MonsterGroupPatrolModel;
        if (i)
            if (o.Entities.includes(r))
                if (this.eq0.set(e.Id, t); e.GetComponent(351)?.OnGroupPatrolRegistered(); i.GetMonsterGroup(t))
                {
                    e = i.TryAddMonsterToGroup(t, r);
                    if (e)
                    {
                        const a = this.Ozp.get(t);
                        a?.RegisteredPbDataIds.delete(r);
                        0 === a?.RegisteredPbDataIds.size && this.Ozp.delete(t)
                    }
                    else this.gwS(t, r, o);
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 已有群组，尝试补充新成员", ["GroupEntityId", t], ["PbDataId", r], ["Success", e])
                }
        else
        {
            const a = this.fwS(t, o);
            a.RegisteredPbDataIds.has(r) || (a.RegisteredPbDataIds.add(r); this.mie = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 注册群组巡逻成员", ["GroupEntityId", t], ["PbDataId", r], ["CurrentCount", a.RegisteredPbDataIds.size], ["ExpectedCount", o.Entities.length]))
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol] 注册的PbDataId不在群组配置中", ["GroupEntityId", t], ["PbDataId", r])
    }
    static fwS(t, e)
    {
        let r = this.Ozp.get(t);
        return r || (r = {
            GroupComp: e,
            RegisteredPbDataIds: new Set
        }; this.Ozp.set(t, r)), r
    }
    static gwS(t, e, r)
    {
        this.fwS(t, r).RegisteredPbDataIds.add(e);
        this.mie = 0
    }
    static RemoveEntityFromMonsterGroup(t, e)
    {
        var r, o;
        i = MonsterGroupPatrolController.eq0.get(t);
        void 0 !== i && (r = !!(r = ModelManager_1.ModelManager.MonsterGroupPatrolModel) && r.RemoveMemberOnEntityDestroyed(i, t), MonsterGroupPatrolController.eq0.delete(t), (o = MonsterGroupPatrolController.Ozp.get(i)) && (o.RegisteredPbDataIds.delete(e); 0 === o.RegisteredPbDataIds.size) && MonsterGroupPatrolController.Ozp.delete(i), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 成员销毁，已同步清理 GroupInfo/反向索引/Pending", ["GroupEntityId", i], ["EntityId", t], ["PbDataId", e], ["RemovedFromGroup", r])
    }
    static Gzp()
    {
        if (0 !== this.Ozp.size)
            for (const t of this.Ozp) this.Fzp(t[0])
    }
    static Fzp(t)
    {
        var e = ModelManager_1.ModelManager.MonsterGroupPatrolModel;
        if (e)
        {
            var r = this.Ozp.get(t);
            if (r)
                if (e.GetMonsterGroup(t))
                {
                    for (const o of r.RegisteredPbDataIds) e.TryAddMonsterToGroup(t, o) && r.RegisteredPbDataIds.delete(o);
                    0 === r.RegisteredPbDataIds.size && this.Ozp.delete(t)
                }
            else r.RegisteredPbDataIds.size <= 1 || (e.CreateGroup(t, r.GroupComp, [...r.RegisteredPbDataIds]) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 当前已注册成员已生成群组巡逻", ["GroupEntityId", t], ["MonsterCount", r.RegisteredPbDataIds.size]); this.Ozp.delete(t)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol] 当前已注册成员还不足以成功建组，等待下次Tick重试", ["GroupEntityId", t], ["CurrentCount", r.RegisteredPbDataIds.size]))
        }
    }
    static IsEntityInGroupPatrol(t)
    {
        var t = t.GetComponent(0);
        return !!t && !(t.GetOwnerIncId() <= 0 || t.GetEntityConfigType() !== Protocol_1.Aki.Protocol.rLs.F6n || !(t = ModelManager_1.ModelManager.CreatureModel.GetEntityOwner(ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId; t.GetPbDataId())) || "Entity" !== t.Type || !(t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t.EntityId)) || (0, IComponent_1.getComponent)(t.ComponentsData, "GroupAiComponent")?.Option.Type !== IComponent_1.EGroupAiMode.Patrol)
    }
    static TryParticipateGroupPatrol(t, e)
    {
        var r = ModelManager_1.ModelManager.MonsterGroupPatrolModel?.GetMonsterGroup(t);
        o = r?.HasValidPlayerPlaceholder() ?? !1;
        if (!r || !o) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol.Player] 加入失败，群组或玩家占位无效", ["GroupEntityId", t], ["HasGroup", !!r], ["HasPlayerPlaceholder", o]), !1;
        o = this.mwS;
        if (o?.GroupEntityId !== t || o.PlayerEntityId !== e.Id)
        {
            var o = e.GetComponent(3);
            i = e.GetComponent(51);
            a = e.GetComponent(32);
            _ = i?.CharacterMovement;
            if (!(e.Active && o?.Valid && o.Active && i?.Valid && i.Active && a?.Valid && a.Active && _)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol.Player] 加入失败，玩家巡逻组件无效", ["GroupEntityId", t], ["PlayerEntityId", e.Id], ["HasActorComp", !!o], ["HasMoveComp", !!i], ["HasCustomActionComp", !!a]), !1;
            this.StopPlayerGroupPatrol("切换参与的群组巡逻");
            var n = e.GetComponent(194);
            s = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(t)?.Id ?? 0;
            l = Vector_1.Vector.Create();
            s = (l.DeepCopy(o.ActorLocationProxy),
            {
                GroupEntityId: t,
                GroupOwnerPbDataId: s,
                PlayerEntityId: e.Id,
                ActorComp: o,
                MoveComp: i,
                CustomActionComp: a,
                AnimComp: e.GetComponent(196),
                TagComp: e.GetComponent(227),
                UnifiedComp: n,
                EcologyGameplayType: r.EnableEcologyAnimBlueprint ? r.EcologyAnimBlueprint : void 0,
                InitialPlacementPending: !1,
                InitialPlacementCompleted: !1,
                InitialTurnStarted: !1,
                InitialTurnAction: void 0,
                EcologyTagApplied: !1,
                GroupSyncTagListenerActive: !1,
                GroupSyncedTagIds: new Set,
                PreciseFollowActive: !1,
                RootMotionScaleMode: 0,
                SavedRootMotionScale: -1,
                TargetLocation: Vector_1.Vector.Create(),
                MovePosition: Vector_1.Vector.Create(),
                PreciseMoveOffset: Vector_1.Vector.Create(),
                LastPlayerLocation: l,
                LastTargetLocation: Vector_1.Vector.Create(),
                StationaryTimeSeconds: 0,
                OriginalMaxSpeed: _.GetMaxSpeed(),
                OriginalIsWalkMode: n?.IsWalkMode ?? !1,
                MoveFailureCount: 0,
                State: 0
            });
            if (!r.TryGetPlayerPlaceholderWorldLocation(s.TargetLocation)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol.Player] 加入失败，无法计算玩家实时占位", ["GroupEntityId", t], ["PlayerEntityId", e.Id]), !1;
            if (s.LastTargetLocation.DeepCopy(s.TargetLocation); this.mwS = s; this.CwS(!0, s), !this.pwS(s, r)) return this.StopPlayerGroupPatrol("首次移动到玩家占位失败"), !1;
            this.vwS(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol.Player] 玩家开始参与群组巡逻", ["GroupEntityId", t], ["PlayerEntityId", e.Id], ["TargetLocation", s.TargetLocation])
        }
        return !0
    }
    static StopPlayerGroupPatrol(t)
    {
        var e = this.mwS;
        e && (this.mwS = void 0; this.SwS(e); this.EwS(e); this.IwS(e); this.TwS(e); this.RwS(e), e.MoveComp.Valid && e.MoveComp.Active && e.MoveComp.MoveController.IsMoving() && e.MoveComp.MoveController.StopMove("MonsterGroupPatrolController.StopPlayerGroupPatrol:" + t), e.MoveComp.Valid && e.MoveComp.Active && e.MoveComp.SetMaxSpeed(e.OriginalMaxSpeed), e.UnifiedComp?.Valid && e.UnifiedComp.Active && e.UnifiedComp.MarkWalkOrRun(e.OriginalIsWalkMode, !1); this.CwS(!1, e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol.Player] 玩家结束参与群组巡逻", ["GroupEntityId", e.GroupEntityId], ["PlayerEntityId", e.PlayerEntityId], ["Reason", t])
    }
    static LwS(t)
    {
        t.EcologyTagApplied || t.EcologyGameplayType === IComponent_1.EGroupAiEcologyGameplayType.FloatParade && t.TagComp && (t.TagComp.TagContainer.UpdateExactTag(1, 1804539258, 1); t.EcologyTagApplied = !0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol.Player] 玩家添加巡逻生态Tag", ["GroupEntityId", t.GroupEntityId], ["PlayerEntityId", t.PlayerEntityId], ["EcologyGameplayType", t.EcologyGameplayType], ["State", t.State], ["MoveControllerMoving", t.MoveComp.MoveController.IsMoving()], ["PlayerLocation", t.ActorComp.ActorLocationProxy], ["TargetLocation", t.TargetLocation], ["Distance", Vector_1.Vector.DistXY(t.ActorComp.ActorLocationProxy, t.TargetLocation)])
    }
    static IwS(t)
    {
        t.EcologyTagApplied && (t.EcologyTagApplied = !1; t.EcologyGameplayType === IComponent_1.EGroupAiEcologyGameplayType.FloatParade) && t.TagComp?.TagContainer.UpdateExactTag(1, 1804539258, -1)
    }
    static vwS(t)
    {
        if (!(t.GroupSyncTagListenerActive || t.GroupOwnerPbDataId <= 0) && t.TagComp)
        {
            t.GroupSyncTagListenerActive = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGroupAiSyncTagAdded; this.wwS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGroupAiSyncTagRemoved; this.GbS);
            for (const e of ModelManager_1.ModelManager.MonsterGroupPatrolModel?.GetGroupSyncTagIds(t.GroupOwnerPbDataId) ?? []) this.wwS(t.GroupOwnerPbDataId, e)
        }
    }
    static SwS(t)
    {
        if (t.GroupSyncTagListenerActive && (t.GroupSyncTagListenerActive = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGroupAiSyncTagAdded; this.wwS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGroupAiSyncTagRemoved; this.GbS)), t.TagComp)
            for (const e of t.GroupSyncedTagIds) t.TagComp.RemoveTag(e);
        t.GroupSyncedTagIds.clear()
    }
    static cwS(t)
    {
        var e, r, o, i;
        a = this.mwS;
        a && (e = this.PwS(a)) && (r = this.AwS(a); o = Vector_1.Vector.DistXY(a.ActorComp.ActorLocationProxy, a.TargetLocation); i = e.GetCaptainMoveState(); this.DwS(a, i); this.UwS(a, t); this.xwS(a, e, o, r, i) || (e.UsePrecisePlayerFollow() ? this.BwS(a, e, o, r, t) : this.kwS(a, e, o, r, i)))
    }
    static PwS(t)
    {
        var e = ModelManager_1.ModelManager.MonsterGroupPatrolModel?.GetMonsterGroup(t.GroupEntityId);
        if (e && !e.ShouldRemove() && t.ActorComp.Valid && t.ActorComp.Active && t.ActorComp.Entity.Active && t.MoveComp.Valid && t.MoveComp.Active && t.CustomActionComp.Valid && t.CustomActionComp.Active)
        {
            if (e.TryGetPlayerPlaceholderWorldLocation(t.TargetLocation)) return e;
            this.StopPlayerGroupPatrol("玩家实时占位失效")
        }
        else this.StopPlayerGroupPatrol("群组或玩家运行态失效")
    }
    static xwS(t, e, r, o, i)
    {
        var a;
        return !t.InitialPlacementCompleted && (t.InitialTurnStarted || (this.GwS(t, e, r, o), (a = t.MoveComp.MoveController).IsMoving() ? a.GetMoveToLocationLogic()?.UpdateConfigMoveState(i) : t.InitialPlacementPending && r <= o ? this.OwS(t, e) : o < r && this.qwS(t, e)), !0)
    }
    static OwS(t, e)
    {
        e = e.CaptainInfo?.ActorComp;
        e?.Valid && e.Active ? (t.InitialPlacementPending = !1; t.InitialTurnStarted = !0; t.InitialTurnAction = t.CustomActionComp.AddCustomSetTurnToTarget(e, 0, 1, () =>
        {
            this.FwS(t)
        }), t.InitialTurnAction || (t.InitialTurnStarted = !1; this.StopPlayerGroupPatrol("首次就位转向动作创建失败"))) : this.StopPlayerGroupPatrol("首次就位转向目标失效")
    }
    static FwS(t)
    {
        var e;
        this.mwS === t && t.InitialTurnStarted && (t.InitialTurnStarted = !1; t.InitialTurnAction = void 0, !(e = ModelManager_1.ModelManager.MonsterGroupPatrolModel?.GetMonsterGroup(t.GroupEntityId)) || e.ShouldRemove() ? this.StopPlayerGroupPatrol("首次就位转向完成时群组失效") : this.NwS(t))
    }
    static EwS(t)
    {
        var e;
        t.InitialTurnStarted && (t.InitialTurnStarted = !1; e = t.InitialTurnAction; t.InitialTurnAction = void 0, e?.Abort(!1))
    }
    static kwS(t, e, r, o, i)
    {
        this.TwS(t);
        this.VwS(t, e, r, o);
        var a = t.MoveComp.MoveController;
        a.IsMoving() ? a.GetMoveToLocationLogic()?.UpdateConfigMoveState(i) : o < r && this.qwS(t, e)
    }
    static NwS(t)
    {
        t.InitialPlacementPending = !1;
        t.InitialPlacementCompleted = !0;
        this.LwS(t)
    }
    static qwS(t, e)
    {
        this.pwS(t, e) || (t.MoveFailureCount++, t.MoveFailureCount >= PLAYER_PATROL_MAX_MOVE_FAILURES && this.StopPlayerGroupPatrol("移动到玩家占位连续失败"))
    }
    static pwS(e, t)
    {
        if (this.mwS !== e) return !1;
        e.MovePosition.DeepCopy(e.TargetLocation);
        var t = t.GetCaptainMoveState();
        r = {
            Position: e.MovePosition,
            ReferencePosition: () =>
            {
                return (ModelManager_1.ModelManager.MonsterGroupPatrolModel?.GetMonsterGroup(e.GroupEntityId))?.TryGetPlayerPlaceholderWorldLocation(e.TargetLocation), e.TargetLocation
            },
            CallbackList: [t =>
            {
                this.HwS(e, t)
            }],
            Distance: this.AwS(e),
            MoveState: t,
            ReturnTimeoutFailed: PLAYER_PATROL_RETURN_TIMEOUT,
            ForceResetOnLargeDelta: !0,
            LargeDeltaResetMinMove: PLAYER_PATROL_LARGE_DELTA_RESET_MIN_MOVE
        };
        return 0 === e.State && this.jwS(e, 1);
        this.DwS(e, t), e.MoveComp.MoveController.NavigateMoveToLocation(r, !0, !0, "MonsterGroupPatrolController.StartPlayerMoveToPlaceholder")
    }
    static HwS(t, e)
    {
        this.mwS === t && 0 !== e && (1 === e ? (t.MoveFailureCount = 0, t.InitialPlacementCompleted || (t.InitialPlacementPending = !0)) : (t.MoveFailureCount++, Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol.Player] 玩家移动到实时占位失败", ["GroupEntityId", t.GroupEntityId], ["PlayerEntityId", t.PlayerEntityId], ["Result", e], ["FailureCount", t.MoveFailureCount]), t.MoveFailureCount >= PLAYER_PATROL_MAX_MOVE_FAILURES && this.StopPlayerGroupPatrol("移动到玩家占位连续失败")))
    }
    static GwS(t, e, r, o)
    {
        e = e.GetCaptainMaxSpeed();
        e <= 0 || (r = MathUtils_1.MathUtils.Clamp(r / o, PLAYER_PATROL_MIN_SPEED_RATE, PLAYER_PATROL_MAX_SPEED_RATE), t.MoveComp.SetMaxSpeed(e * r))
    }
    static VwS(t, e, r, o)
    {
        e = e.GetCaptainMaxSpeed();
        e <= 0 || (r = MathUtils_1.MathUtils.Clamp(r / o, PLAYER_PATROL_MIN_SPEED_RATE, PLAYER_PATROL_MAX_SPEED_RATE), t.AnimComp?.HasKuroRootMotion && (t.MoveComp.SetMaxSpeed(t.OriginalMaxSpeed); this.$wS(t, 1, r))) || (this.RwS(t), t.MoveComp.SetMaxSpeed(e * r))
    }
    static WwS(t)
    {
        t.PreciseFollowActive || (t.PreciseFollowActive = !0, t.MoveComp.AddInputMovementLock(PLAYER_PRECISE_PATROL_INPUT_MOVEMENT_LOCK), t.MoveComp.SetMaxSpeed(t.OriginalMaxSpeed))
    }
    static TwS(t)
    {
        t.PreciseFollowActive && (t.PreciseFollowActive = !1, t.MoveComp.RemoveInputMovementLock(PLAYER_PRECISE_PATROL_INPUT_MOVEMENT_LOCK), t.ActorComp.ClearInput(!0); 2 === t.RootMotionScaleMode) && this.RwS(t)
    }
    static BwS(t, e, r, o, i)
    {
        var a, _;
        n = t.MoveComp;
        !n.CanMove() || n.MoveController.IsMoving() || 1 !== (a = n.CharacterMovement?.MovementMode) && 2 !== a ? this.TwS(t) : (this.WwS(t), t.AnimComp?.HasKuroRootMotion ? this.$wS(t, 2, 0) : 2 === t.RootMotionScaleMode && this.RwS(t), (a = Math.min(i * MathUtils_1.MathUtils.MillisecondToSecond * Time_1.Time.TimeDilation * Time_1.Time.FlowTimeDilation, PLAYER_PATROL_MAX_DELTA_SECONDS)) <= MathUtils_1.MathUtils.SmallNumber || r <= MathUtils_1.MathUtils.KindaSmallNumber ? t.ActorComp.SetInputDirect(Vector_1.Vector.ZeroVectorProxy) : (i = t.ActorComp.ActorLocationProxy; _ = t.TargetLocation.X - i.X; i = t.TargetLocation.Y - i.Y, t.PreciseMoveOffset.Set(_, i, 0), t.ActorComp.SetInputFacing(t.PreciseMoveOffset), t.ActorComp.SetInputDirect(t.ActorComp.ActorForwardProxy); e = 0 < (e = e.GetCaptainMaxSpeed()) ? e : t.OriginalMaxSpeed; o = MathUtils_1.MathUtils.Clamp(r / o, PLAYER_PATROL_MIN_SPEED_RATE, PLAYER_PATROL_MAX_SPEED_RATE); e = Math.min(e * o * a, r), t.PreciseMoveOffset.Set(_ / r * e, i / r * e, 0), n.MoveCharacter(t.PreciseMoveOffset, a, "MonsterGroupPatrol.PlayerPreciseFollow")))
    }
    static $wS(t, e, r)
    {
        var o = t.ActorComp.Owner;
        return o instanceof UE.Character && (t.RootMotionScaleMode !== e && (this.RwS(t); t.SavedRootMotionScale = o.GetAnimRootMotionTranslationScale(); t.RootMotionScaleMode = e); o.SetAnimRootMotionTranslationScale(r), !0)
    }
    static RwS(t)
    {
        var e;
        0 !== t.RootMotionScaleMode && ((e = t.ActorComp.Owner) instanceof UE.Character && 0 <= t.SavedRootMotionScale && e.SetAnimRootMotionTranslationScale(t.SavedRootMotionScale); t.SavedRootMotionScale = -1; t.RootMotionScaleMode = 0)
    }
    static AwS(t)
    {
        return PLAYER_PATROL_END_DISTANCE + Math.max(PLAYER_PATROL_END_DISTANCE, t.ActorComp.Radius)
    }
    static UwS(t, e)
    {
        var r = t.ActorComp.ActorLocationProxy;
        o = Vector_1.Vector.DistXY(r, t.LastPlayerLocation);
        i = Vector_1.Vector.DistXY(t.TargetLocation, t.LastTargetLocation);
        r = (t.LastPlayerLocation.DeepCopy(r), t.LastTargetLocation.DeepCopy(t.TargetLocation), Math.min(e * MathUtils_1.MathUtils.MillisecondToSecond * Time_1.Time.TimeDilation * Time_1.Time.FlowTimeDilation, PLAYER_PATROL_MAX_DELTA_SECONDS));
        r <= MathUtils_1.MathUtils.SmallNumber || (e = i / r, o / r > PLAYER_PATROL_STAND_MAX_SPEED || e > PLAYER_PATROL_STAND_MAX_SPEED ? (t.StationaryTimeSeconds = 0; this.jwS(t, 1)) : t.MoveComp.MoveController.IsMoving() ? t.StationaryTimeSeconds = 0 : (t.StationaryTimeSeconds += r, t.StationaryTimeSeconds >= PLAYER_PATROL_STAND_DELAY_SECONDS && this.jwS(t, 2)))
    }
    static DwS(t, e)
    {
        t.UnifiedComp?.Valid && t.UnifiedComp.Active && t.UnifiedComp.MarkWalkOrRun(e === CharacterUnifiedStateTypes_1.ECharMoveState.Walk, !1)
    }
    static jwS(t, e)
    {
        t.State !== e && (t.State = e; this.KwS(t))
    }
    static KwS(t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[GroupAi.Patrol.Player] 玩家巡逻状态变化", ["GroupEntityId", t.GroupEntityId], ["PlayerEntityId", t.PlayerEntityId], ["State", t.State])
    }
    static CwS(t, e)
    {
        e.CustomActionComp.SetPlayerControlImmediately(t)
    }
}
exports.MonsterGroupPatrolController = MonsterGroupPatrolController, (_a = MonsterGroupPatrolController).mie = -0;
MonsterGroupPatrolController.Ozp = new Map;
MonsterGroupPatrolController.eq0 = new Map;
MonsterGroupPatrolController.mwS = void 0;
MonsterGroupPatrolController.wwS = (t, e) =>
{
    var r = _a.mwS;
    r && t === r.GroupOwnerPbDataId && r.TagComp && (r.GroupSyncedTagIds.add(e), r.TagComp.HasTag(e) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 43, "[GroupAi.Patrol.Player] 玩家已持有群组同步Tag，跳过重复添加", ["GroupEntityId", r.GroupEntityId], ["PlayerEntityId", r.PlayerEntityId], ["TagId", e]) : r.TagComp.AddTag(e))
};
MonsterGroupPatrolController.GbS = (t, e) =>
{
    var r = _a.mwS;
    if (r && t === r.GroupOwnerPbDataId)
    {
        r.TagComp?.RemoveTag(e);
        for (const o of r.GroupSyncedTagIds) GameplayTagUtils_1.GameplayTagUtils.IsChildTag(o, e) && r.GroupSyncedTagIds.delete(o)
    }
};
MonsterGroupPatrolController.owS = () =>
{
    _a.StopPlayerGroupPatrol("玩家状态切换")
};
MonsterGroupPatrolController.nwS = () =>
{
    _a.StopPlayerGroupPatrol("玩家传送")
};
MonsterGroupPatrolController.swS = t =>
{
    _a.mwS?.PlayerEntityId === t.PassengerEntity?.Id && _a.StopPlayerGroupPatrol("玩家进入载具")
};
MonsterGroupPatrolController.awS = t =>
{
    _a.mwS?.PlayerEntityId === t && _a.StopPlayerGroupPatrol("玩家死亡")
};
MonsterGroupPatrolController.hwS = t =>
{
    _a.mwS?.PlayerEntityId === t.Id && _a.StopPlayerGroupPatrol("玩家失去控制权")
};
MonsterGroupPatrolController.lwS = (t, e) =>
{
    e || _a.mwS?.PlayerEntityId !== t || _a.StopPlayerGroupPatrol("玩家实体隐藏")
};
MonsterGroupPatrolController._wS = (t, e) =>
{
    _a.mwS?.PlayerEntityId === e.Id && _a.StopPlayerGroupPatrol("玩家实体销毁:" + t)
};
MonsterGroupPatrolController.uwS = (t, e) =>
{
    _a.mwS?.PlayerEntityId === t && _a.StopPlayerGroupPatrol("玩家使用技能:" + e)
};
//# sourceMappingURL=MonsterGroupPatrolController.js.map
