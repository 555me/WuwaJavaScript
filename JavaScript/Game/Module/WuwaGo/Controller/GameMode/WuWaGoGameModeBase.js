"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoGameModeBase = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
WuWaGoTraversalGridEntity_1 = require("../../Model/GameplayEntity/WuWaGoTraversalGridEntity");
WuWaGoMoveMonster_1 = require("../../Model/Role/WuWaGoMoveMonster");
WuWaGoGridController_1 = require("../../Movement/WuWaGoGridController");
WuWaGoGridMutationService_1 = require("../../Movement/WuWaGoGridMutationService");
RoundManager_1 = require("../../Round/RoundManager");
WuWaGoGlobal_1 = require("../../WuWaGoGlobal");
WuWaGoTimeStop_1 = require("../../WuWaGoTimeStop");
BowTrapController_1 = require("../GameplayEntity/BowTrapController");
GameplayEntityLinkService_1 = require("../GameplayEntity/GameplayEntityLinkService");
GearTrapController_1 = require("../GameplayEntity/GearTrapController");
MovableFloorController_1 = require("../GameplayEntity/MovableFloorController");
PressureTriggerController_1 = require("../GameplayEntity/PressureTriggerController");
PullRodController_1 = require("../GameplayEntity/PullRodController");
SpikeTrapController_1 = require("../GameplayEntity/SpikeTrapController");
TraversalGridController_1 = require("../GameplayEntity/TraversalGridController");
MainControlRoleController_1 = require("../Role/MainControlRoleController");
MoveMonsterController_1 = require("../Role/MoveMonsterController");
StaticMonsterController_1 = require("../Role/StaticMonsterController");
WuWaGoMonsterControllerBase_1 = require("../Role/WuWaGoMonsterControllerBase");
RollbackManager_1 = require("../RollbackManager");
WUWAGO = "WuWaGo";
DISABLE_ENTITY_WAIT_TIMEOUT_MS = 5e3;
class WuWaGoGameModeBase
{
    constructor()
    {
        this.RoundManager = new RoundManager_1.RoundManager;
        this.RollbackManager = void 0;
        this.GameData = void 0;
        this.GridMutationService = void 0;
        this.GameplayEntityLinkServiceInner = void 0;
        this.AllRoleControllers = new Map;
        this.DeactivatedDeadRoleControllers = new Set;
        this.AllEntityControllers = new Map;
        this.AllGridControllers = new Map;
        this.IL0 = new Set;
        this.GW0 = !1;
        this.Qsv = void 0;
        this.Xsv = !1;
        this.$fy = !1;
        this.g3S = void 0;
        this.OQe = 0;
        this.Giv = void 0;
        this.Kyv = !1;
        this.zDy = new Map;
        this.JDy = void 0;
        this.Qyv = (t, e) =>
        {
            for (const i of this.AllRoleControllers.values())
                if (i.Role.GetActorAsObject() === t) return void i.Role.AddMaterialHandle(e)
        };
        this.Jze = t =>
        {
            var e = this.AllRoleControllers.get(t);
            if (e && (!this.Xsv || e.Role.IsMonster)) return e.Role.IsMonster ? this.DeactivatedDeadRoleControllers.has(e) ? void 0 : (this.bW0(e), void this.DeactivatedDeadRoleControllers.add(e)) : void(this.IsDamageBatchActive() ? this.JDy = t : this.ZDy(e.Role))
        };
        this.eAy = (t, e) =>
        {
            t ? this.zDy.set(e, (this.zDy.get(e) ?? 0) + 1) : void 0 === (t = this.zDy.get(e)) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "收到未开始的批处理伤害机关结束事件", ["reason", e]) : (t <= 1 ? this.zDy.delete(e) : this.zDy.set(e, t - 1); this.IsDamageBatchActive() || this.tAy())
        };
        this.jB0 = (t, e) =>
        {
            "WuWaGoPopupView" === t && this.Oiv()
        }
    }
    get RuntimeGameData()
    {
        return this.GameData
    }
    get GameplayEntityLinkService()
    {
        return this.GameplayEntityLinkServiceInner
    }
    get IsCinematicPlaying()
    {
        return this.Xsv
    }
    get IsDeathSequenceActive()
    {
        return this.Kyv
    }
    async Start(t)
    {
        return this.GameData = t;
        this.GridMutationService = new WuWaGoGridMutationService_1.WuWaGoGridMutationService(t);
        this.GameplayEntityLinkServiceInner = new GameplayEntityLinkService_1.GameplayEntityLinkService(t);
        this.RollbackManager = new RollbackManager_1.RollbackManager(this, t);
        this.e20(t), await this.Kn0(t), await this.Qn0(t), await this.Xn0();
        this.RoundManager.Init(t; this.GridMutationService, async t =>
        {
            await this.ExecutePostMovableFloorEnemyAttackJudgement(t)
        });
        this.LZs();
        this.is0(t);
        this.tv0(t), t.UnlockAllEntities(), await this.f3S(), await UiManager_1.UiManager.OpenViewAsync("WuWaGoView"), await this.L2v();
        this.Ysv();
        this.zW0();
        this.OnStart()
    }
    End()
    {
        WuWaGoTimeStop_1.WuWaGoTimeStop.CancelAll("GameMode.End");
        try
        {
            UiManager_1.UiManager.CloseView("WuWaGoView");
            this.C3S();
            this.DZs();
            this.Oiv();
            this.Kyv = !1;
            this.zDy.clear();
            this.JDy = void 0;
            this.PW0();
            for (var [, t] of this.AllRoleControllers) t.Destroy();
            this.AllRoleControllers.clear();
            for (var [, e] of this.AllEntityControllers) e.Destroy();
            return this.AllEntityControllers.clear();
            this.IL0.clear();
            this.RollbackManager.Clear();
            this.RoundManager.Clear();
            this.AllGridControllers.clear();
            this.Nw0();
            this.RollbackManager = void 0;
            this.GridMutationService = void 0;
            this.GameplayEntityLinkServiceInner = void 0;
            this.OnEnd()
        }
        finally
        {
            WuWaGoTimeStop_1.WuWaGoTimeStop.Clear()
        }
    }
    Tick(t)
    {
        this.RollbackManager?.TickYield();
        this.RollbackManager?.IsRestoring || (this.OnTick(t); this.TL0(t))
    }
    async f3S()
    {
        var t = ModelManager_1.ModelManager.SceneTeamModel;
        e = (t.IsTeamReady || (e = t.LoadTeamPromise?.Promise) && await Promise.race([e.catch(() =>
        {}), TimerSystem_1.TimerSystem.Wait(DISABLE_ENTITY_WAIT_TIMEOUT_MS)]); t.GetCurrentEntity?.Entity);
        e && (this.g3S = e; this.OQe = e.Disable(WUWAGO))
    }
    C3S()
    {
        this.g3S && (this.g3S.Enable(this.OQe, WUWAGO); this.g3S = void 0; this.OQe = 0)
    }
    OnTick(t)
    {}
    LZs()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoRoleDead; this.Jze), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoDamageBatchStateChanged; this.eAy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.jB0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAnimNotifyMaterialControllerHandleAdded; this.Qyv)
    }
    DZs()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoRoleDead; this.Jze), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoDamageBatchStateChanged; this.eAy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.jB0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAnimNotifyMaterialControllerHandleAdded; this.Qyv)
    }
    IsDamageBatchActive()
    {
        return 0 < this.zDy.size
    }
    tAy()
    {
        var t = this.JDy;
        void 0 !== t && (this.JDy = void 0; t = this.AllRoleControllers.get(t)) && !t.Role.IsMonster && t.Role.IsDead && this.ZDy(t.Role)
    }
    ZDy(t)
    {
        this.Kyv || (t.DeathCount++; this.zW0(); this.RollbackManager.FlushPendingPlayerActionTracking(); this.Kyv = !0; this.Xyv().finally(() =>
        {
            this.Kyv = !1
        }))
    }
    async Xyv()
    {
        var t = new CustomPromise_1.CustomPromise;
        this.Giv = t, UiManager_1.UiManager.OpenView("WuWaGoPopupView");
        this.RollbackManager && await this.RollbackManager.RollbackToLastStepAsync(), await t.Promise
    }
    Oiv()
    {
        this.Giv && (this.Giv.SetResult(void 0); this.Giv = void 0)
    }
    bW0(t)
    {
        this.RoundManager.RemoveController(t);
        this.IL0.delete(t), t.Role.SetStandGrid(void 0), t.Role.SetHiddenInGame(!0)
    }
    PW0()
    {
        for (const t of this.DeactivatedDeadRoleControllers) this.AW0(t);
        this.DeactivatedDeadRoleControllers.clear()
    }
    AW0(t)
    {
        var e = t.Role;
        this.AllRoleControllers.delete(e.Id);
        this.IL0.delete(t);
        this.GameData.RemoveRole(e), t.Destroy()
    }
    RestoreDeactivatedRoleControllersFromRollback()
    {
        for (const i of this.DeactivatedDeadRoleControllers)
        {
            var t;
            i.Role.IsDead || (t = this.rv0(i.Role.Type); this.RoundManager.RegisterUnit(t, i); this.RL0(i), i.Role.SetHiddenInGame(!1); this.DeactivatedDeadRoleControllers.delete(i))
        }
        for (var [, e] of this.AllRoleControllers) !e.Role.IsMonster || this.DeactivatedDeadRoleControllers.has(e) || e.Role.IsDead && (this.bW0(e); this.DeactivatedDeadRoleControllers.add(e))
    }
    NotifyAllControllersRollbackRestore()
    {
        for (var [, t] of this.AllRoleControllers) t.OnRollbackRestore();
        for (var [, e] of this.AllEntityControllers) e.OnRollbackRestore()
    }
    NotifyGameplayEntityLinkServiceRollbackRestore()
    {
        this.GameplayEntityLinkServiceInner.OnRollbackRestore()
    }
    async PlayPlayTipCinematicAsync()
    {
        if (!this.Xsv)
        {
            var e = this.Qsv?.HintSteps;
            if (e && 0 !== e.length)
            {
                const r = this.uPv();
                if (r)
                {
                    this.Jsv(!0);
                    this.GameData.TipCount++;
                    var t = RollbackManager_1.RollbackManager.CaptureAllUnits(this.GameData);
                    try
                    {
                        var i = this.RollbackManager.GetSavePointSnapshot();
                        i && await this.RollbackManager.RestoreCapturesAsync(i);
                        let t = Promise.resolve();
                        const o = async (t, e) =>
                        {
                            this.$fy || (await t(); this.$fy) || e && await this.RoundManager.RunResolutionPhaseAsync()
                        };
                        for (const s of e)
                            if (s.Type === IComponent_1.EWuWaGoHintStepType.Move)
                            {
                                const a = Vector_1.Vector.Create();
                                a.X = s.Position.X ?? 0;
                                a.Y = s.Position.Y ?? 0;
                                a.Z = s.Position.Z ?? 0;
                                t = t.then(async () => o(async () => r.PlayHintMoveAsync(a), !0))
                            }
                        else t = t.then(async () => o(async () => r.PlayHintInteractAsync(), !1));
                        await t
                    }
                    finally
                    {
                        await this.RollbackManager.RestoreCapturesAsync(t);
                        this.Jsv(!1)
                    }
                }
            }
        }
    }
    RequestInterruptPlayTipCinematic()
    {
        this.Xsv && (this.$fy = !0)
    }
    async RollbackToLastStepAsync()
    {
        this.IsDamageBatchActive() || (this.GameData.BackCount++, await this.RollbackManager.RollbackToLastStepAsync())
    }
    async RollbackToSavePointAsync()
    {
        this.IsDamageBatchActive() || (this.GameData.ResetCount++, await this.RollbackManager.RollbackToSavePointAsync())
    }
    NotifyArrivedSavePoint(t)
    {
        var e;
        this.Xsv || (e = this.GameData.GetGameplayEntityByPbDataId(t.EntityPbDataId); this.Qsv = e instanceof WuWaGoTraversalGridEntity_1.WuWaGoTraversalGridEntity ? e : void 0; t.EntityType === IComponent_1.EWuWaGoEntityType.SaveGrid && (this.RollbackManager.ResetForSavePoint(); this.PW0()); this.zW0())
    }
    IsRollbackAvailable()
    {
        return !this.IsDamageBatchActive() && this.RollbackManager.IsAvailable
    }
    CanUsePlayTip()
    {
        return !(this.IsCinematicPlaying || this.IsDamageBatchActive() || this.IsDeathSequenceActive || this.IsRollbackRestoring || !this.GameData.MainControlRole?.IsAcceptingInput)
    }
    get IsRollbackRestoring()
    {
        return this.RollbackManager?.IsRestoring ?? !1
    }
    CanExecuteGameplayEntityAction()
    {
        return !this.IsDeathSequenceActive && !this.IsRollbackRestoring && !this.RoundManager.ShouldAbortCurrentRound()
    }
    OnRollbackTriggered()
    {
        WuWaGoTimeStop_1.WuWaGoTimeStop.CancelAll("WuWaGo.Rollback");
        this.RoundManager.ResetForRollback()
    }
    ResetPlayerActionCaptures()
    {
        this.RollbackManager.ResetPlayerActionCaptures()
    }
    FlushPendingPlayerActionTracking()
    {
        this.RollbackManager.FlushPendingPlayerActionTracking()
    }
    BeginPlayerActionTracking()
    {
        this.RollbackManager.BeginPlayerActionTracking()
    }
    NotifyMainControlInputAcceptingChanged(t)
    {
        this.RollbackManager.SetAcceptingInput(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoMainControlInputAcceptingChanged, t)
    }
    SetMainControlInputAccepting(t)
    {
        this.uPv()?.SetInputAcceptingFromExternal(t)
    }
    zW0()
    {
        var t = this.iK0();
        t !== this.GW0 && (this.GW0 = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoPlayTipAvailable, t))
    }
    iK0()
    {
        var t;
        return !this.Xsv && !((this.GameData.MainControlRole?.DeathCount ?? 0) < (WuWaGoGlobal_1.WuWaGoGlobal.Setting?.TipButtonShowDeadCount ?? 0) || !(t = this.Qsv?.HintSteps)) && 0 < t.length
    }
    Jsv(t)
    {
        this.Xsv !== t && ((this.Xsv = t) && (this.$fy = !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoCinematicPlayingChanged, t); this.zW0())
    }
    Ysv()
    {
        for (const t of this.GameData.GetGameplayEntitiesByType(IComponent_1.EWuWaGoEntityType.StartGrid))
            if (t instanceof WuWaGoTraversalGridEntity_1.WuWaGoTraversalGridEntity) return this.Qsv = t, void this.RollbackManager.CaptureSavePointSnapshot()
    }
    uPv()
    {
        for (var [, t] of this.AllRoleControllers)
            if (t instanceof MainControlRoleController_1.MainControlRoleController) return t
    }
    GetEntityControllerByPbDataId(t)
    {
        t = this.GameData.GetGameplayEntityByPbDataId(t);
        if (t) return this.AllEntityControllers.get(t.Id)
    }
    GetRoleController(t)
    {
        return this.AllRoleControllers.get(t)
    }
    GetGridControllerById(t)
    {
        return this.AllGridControllers.get(t)
    }
    NotifyMoveMonsterActed()
    {
        this.RoundManager.NotifyMoveMonsterActed()
    }
    async ExecuteImmediateMovableFloorBatch(t, e)
    {
        t = this.t20(t);
        t = await this.GridMutationService.ExecuteMovableFloorBatch(t, e);
        await this.ExecutePostMovableFloorEnemyAttackJudgement(t)
    }
    async ExecutePostMovableFloorEnemyAttackJudgement(t)
    {
        if (t.Committed && 0 !== t.MovedRoleIds.length)
            for (var [, e] of this.AllRoleControllers)
                if (e instanceof WuWaGoMonsterControllerBase_1.WuWaGoMonsterControllerBase)
                {
                    if (this.Dcv()) return;
                    if (await e.ExecutePostMovableFloorAttackJudgement(); this.Dcv()) return
                }
    }
    Dcv()
    {
        var t = this.GameData.MainControlRole;
        return !(t && !t.IsDead) || (this.GameData.GetGridById(t.StandGridId)?.IsEndPoint ?? !1)
    }
    is0(t)
    {
        for (const r of t.AllRoles)
        {
            var e;
            i = this.rs0(r);
            i && (i.Create(); this.AllRoleControllers.set(r.Id, i); e = this.rv0(r.Type); this.RoundManager.RegisterUnit(e, i); this.RL0(i))
        }
    }
    rs0(t)
    {
        switch (t.Type)
        {
            case "AircraftSoldiers":
                return new MainControlRoleController_1.MainControlRoleController(t; this.GameData, this);
            case "HeatFusionEnemy":
                return new StaticMonsterController_1.StaticMonsterController(t; this.GameData, this);
            case "DiffractionEnemy":
                return t instanceof WuWaGoMoveMonster_1.WuWaGoMoveMonster ? new MoveMonsterController_1.MoveMonsterController(t; this.GameData, this) : void 0;
            default:
                return
        }
    }
    tv0(t)
    {
        for (var [, e] of t.AllGameplayEntities)
        {
            var i = this.ov0(e);
            i && i.Create() && (this.AllEntityControllers.set(e.Id, i), void 0 !== (e = this.nv0(e.EntityType)) && this.RoundManager.RegisterUnit(e, i); this.RL0(i))
        }
    }
    ov0(t)
    {
        switch (t.EntityType)
        {
            case IComponent_1.EWuWaGoEntityType.SpikeTrap:
                return new SpikeTrapController_1.SpikeTrapController(t; this.GameData, this);
            case IComponent_1.EWuWaGoEntityType.BowTrap:
                return new BowTrapController_1.BowTrapController(t; this.GameData, this);
            case IComponent_1.EWuWaGoEntityType.Gear:
                return new GearTrapController_1.GearTrapController(t; this.GameData, this);
            case IComponent_1.EWuWaGoEntityType.PressureTrigger:
                return new PressureTriggerController_1.PressureTriggerController(t; this.GameData, this);
            case IComponent_1.EWuWaGoEntityType.PullRod:
                return new PullRodController_1.PullRodController(t; this.GameData, this);
            case IComponent_1.EWuWaGoEntityType.MovableFloor:
                return new MovableFloorController_1.MovableFloorController(t; this.GameData, this);
            case IComponent_1.EWuWaGoEntityType.StartGrid:
            case IComponent_1.EWuWaGoEntityType.SaveGrid:
            case IComponent_1.EWuWaGoEntityType.EndGrid:
                return new TraversalGridController_1.TraversalGridController(t; this.GameData, this);
            default:
                return
        }
    }
    e20(t)
    {
        this.AllGridControllers.clear();
        for (var [, e] of t.Girds) this.AllGridControllers.set(e.Id, new WuWaGoGridController_1.WuWaGoGridController(e))
    }
    RL0(t)
    {
        !0 === t.constructor.EnableTick && this.IL0.add(t)
    }
    TL0(t)
    {
        for (const e of this.IL0) e.OnTick?.(t)
    }
    rv0(t)
    {
        return "AircraftSoldiers" !== t ? 4 : 0
    }
    nv0(t)
    {
        switch (t)
        {
            case IComponent_1.EWuWaGoEntityType.SpikeTrap:
                return 1;
            case IComponent_1.EWuWaGoEntityType.PressureTrigger:
                return 2;
            case IComponent_1.EWuWaGoEntityType.BowTrap:
                return 6;
            case IComponent_1.EWuWaGoEntityType.MovableFloor:
                return 3;
            case IComponent_1.EWuWaGoEntityType.Gear:
                return 5;
            default:
                return
        }
    }
    async Kn0(t)
    {
        t.PlaneMeshCache?.IsValid() || (t.PlaneMeshCache = await WuWaGoGameModeBase.Zn0());
        var e;
        i = [];
        for ([, e] of t.Girds) i.push(e.Create());
        await Promise.all(i)
    }
    static async Zn0()
    {
        const e = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync("/Engine/BasicShapes/Plane.Plane", UE.StaticMesh; t =>
        {
            e.SetResult(t)
        }), e.Promise
    }
    async Qn0(t)
    {
        var e = [];
        for (const r of t.AllRoles)
        {
            e.push(r.Create());
            var i = ModelManager_1.ModelManager.WuWaGoModel.GetGrid(r.Coordinate);
            i ? r.SetStandGrid(i) : Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "角色所在的grid不存在", ["coordinate", r.Coordinate], ["roleType", r.Type])
        }
        await Promise.all(e)
    }
    async Xn0()
    {
        await Promise.all([new Promise(t =>
        {
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_WuWaGo_LandBox_C", () =>
            {
                t()
            })
        }), new Promise(t =>
        {
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_WuWaGo_WallBox_C", () =>
            {
                t()
            })
        })])
    }
    async L2v()
    {
        const e = WuWaGoGlobal_1.WuWaGoGlobal.Setting;
        e && await Promise.all(this.GameData.AllRoles.map(async t => t.ApplyPetrifyMaterial(e)))
    }
    async WaitPlayIntroAsync()
    {
        await Promise.all(this.GameData.AllRoles.map(async t => t.PlayPetrifyDissolve()))
    }
    OnEnterIntro()
    {
        for (var [, t] of this.AllRoleControllers) t.OnPlayIntroBegin()
    }
    OnEnterRunning()
    {
        for (var [, t] of this.AllRoleControllers) t.OnEnterRunning()
    }
    Nw0()
    {
        for (const i of this.GameData.AllRoles) i.Destroy();
        for (var [, t] of this.GameData.Girds) t.Destroy();
        for (var [, e] of this.GameData.AllGameplayEntities) e.RestoreInitialStateForGameOver(), e.Destroy()
    }
    t20(t)
    {
        var e;
        i = new Set(t);
        r = [];
        for ([, e] of this.AllEntityControllers) e instanceof MovableFloorController_1.MovableFloorController && i.has(e.Entity.EntityPbDataId) && r.push(e);
        for (const o of i) r.some(t => t.Entity.EntityPbDataId === o) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "移动板批量执行找不到目标Controller", ["pbDataId", o]);
        return r
    }
}
exports.WuWaGoGameModeBase = WuWaGoGameModeBase;
//# sourceMappingURL=WuWaGoGameModeBase.js.map
