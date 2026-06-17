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
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
WuWaGoMoveMonster_1 = require("../../Model/Role/WuWaGoMoveMonster");
WuWaGoGridController_1 = require("../../Movement/WuWaGoGridController");
WuWaGoGridMutationService_1 = require("../../Movement/WuWaGoGridMutationService");
RoundManager_1 = require("../../Round/RoundManager");
WuWaGoGlobal_1 = require("../../WuWaGoGlobal");
BowTrapController_1 = require("../GameplayEntity/BowTrapController");
GameplayEntityLinkService_1 = require("../GameplayEntity/GameplayEntityLinkService");
GearTrapController_1 = require("../GameplayEntity/GearTrapController");
MovableFloorController_1 = require("../GameplayEntity/MovableFloorController");
PressureTriggerController_1 = require("../GameplayEntity/PressureTriggerController");
PullRodController_1 = require("../GameplayEntity/PullRodController");
SpikeTrapController_1 = require("../GameplayEntity/SpikeTrapController");
MainControlRoleController_1 = require("../Role/MainControlRoleController");
MoveMonsterController_1 = require("../Role/MoveMonsterController");
StaticMonsterController_1 = require("../Role/StaticMonsterController");
RollbackManager_1 = require("../RollbackManager");
WUWAGO = "WuWaGo";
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
        this.WR0 = new Set;
        this.GameOverHandler = void 0;
        this.T$0 = !1;
        this._rv = void 0;
        this.urv = !1;
        this.OQe = 0;
        this.pZ0 = void 0;
        this.Jze = e =>
        {
            e = this.AllRoleControllers.get(e);
            if (e)
            {
                if (e.Role.IsMonster) return this.DeactivatedDeadRoleControllers.has(e) ? void 0 : (this.C$0(e), void this.DeactivatedDeadRoleControllers.add(e));
                e.Role.DeathCount++;
                this.O$0();
                this.RollbackManager.FlushPendingPlayerActionTracking();
                this.vZ0()
            }
        };
        this.lB0 = (e, t) =>
        {
            "WuWaGoPopupView" === e && this.yZ0()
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
        return this.urv
    }
    async Start(e, t)
    {
        this.GameData = e;
        this.GameOverHandler = t;
        this.GridMutationService = new WuWaGoGridMutationService_1.WuWaGoGridMutationService(e);
        this.GameplayEntityLinkServiceInner = new GameplayEntityLinkService_1.GameplayEntityLinkService(e);
        this.RollbackManager = new RollbackManager_1.RollbackManager(this, e);
        this.vk0(e), await this.Fn0(e), await this.Nn0(e), await this.Vn0();
        this.RoundManager.Init(e; this.GridMutationService);
        this.LZs();
        this.Xn0(e);
        this.Q00(e), e.UnlockAllEntities();
        t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        return t && (this.OQe = t.Disable(WUWAGO)), await UiManager_1.UiManager.OpenViewAsync("WuWaGoView");
        this.crv();
        this.O$0();
        this.OnStart()
    }
    End()
    {
        UiManager_1.UiManager.CloseView("WuWaGoView");
        var e, t;
        r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        r && r.Enable(this.OQe, WUWAGO);
        this.DZs();
        this.yZ0();
        this.p$0();
        for ([, e] of this.AllRoleControllers) e.Destroy();
        this.AllRoleControllers.clear();
        for ([, t] of this.AllEntityControllers) t.Destroy();
        return this.AllEntityControllers.clear();
        this.WR0.clear();
        this.RollbackManager.Clear();
        this.RoundManager.Clear();
        this.AllGridControllers.clear();
        this.lw0();
        this.RollbackManager = void 0;
        this.GridMutationService = void 0;
        this.GameplayEntityLinkServiceInner = void 0;
        this.GameOverHandler = void 0;
        this.OnEnd()
    }
    Tick(e)
    {
        this.RollbackManager?.TickYield();
        this.RollbackManager?.IsRestoring || (this.OnTick(e); this.KR0(e))
    }
    OnGameOver(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "游戏结束", ["isWin", e]);
        this.GameOverHandler?.(e)
    }
    OnTick(e)
    {}
    LZs()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoRoleDead; this.Jze), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.lB0)
    }
    DZs()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoRoleDead; this.Jze), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.lB0)
    }
    async vZ0()
    {
        var e = new CustomPromise_1.CustomPromise;
        this.pZ0 = e, UiManager_1.UiManager.OpenView("WuWaGoPopupView"), await e.Promise;
        this.RollbackManager && await this.RollbackManager.RollbackToLastStepAsync()
    }
    yZ0()
    {
        this.pZ0 && (this.pZ0.SetResult(void 0); this.pZ0 = void 0)
    }
    C$0(e)
    {
        this.RoundManager.RemoveController(e);
        this.WR0.delete(e), e.Role.SetStandGrid(void 0), e.Role.SetHiddenInGame(!0)
    }
    p$0()
    {
        for (const e of this.DeactivatedDeadRoleControllers) this.v$0(e);
        this.DeactivatedDeadRoleControllers.clear()
    }
    v$0(e)
    {
        var t = e.Role;
        this.AllRoleControllers.delete(t.Id);
        this.WR0.delete(e);
        this.GameData.RemoveRole(t), e.Destroy()
    }
    RestoreDeactivatedRoleControllersFromRollback()
    {
        for (const t of this.DeactivatedDeadRoleControllers)
        {
            var e;
            t.Role.IsDead || (e = this.Y00(t.Role.Type); this.RoundManager.RegisterUnit(e, t); this.QR0(t), t.Role.SetHiddenInGame(!1); this.DeactivatedDeadRoleControllers.delete(t))
        }
    }
    NotifyAllControllersRollbackRestore()
    {
        for (var [, e] of this.AllRoleControllers) e.OnRollbackRestore();
        for (var [, t] of this.AllEntityControllers) t.OnRollbackRestore()
    }
    NotifyGameplayEntityLinkServiceRollbackRestore()
    {
        this.GameplayEntityLinkServiceInner.OnRollbackRestore()
    }
    async PlayPlayTipCinematicAsync()
    {
        if (!this.urv)
        {
            var t = this._rv?.HintSteps;
            if (t && 0 !== t.length)
            {
                const i = this.drv();
                if (i)
                {
                    this.mrv(!0);
                    var e = RollbackManager_1.RollbackManager.CaptureAllUnits(this.GameData);
                    try
                    {
                        var r = this.RollbackManager.GetSavePointSnapshot();
                        r && await this.RollbackManager.RestoreCapturesAsync(r);
                        let e = Promise.resolve();
                        for (const o of t)
                            if (o.Type === IComponent_1.EWuWaGoHintStepType.Move)
                            {
                                const s = Vector_1.Vector.Create();
                                s.X = o.Position.X ?? 0;
                                s.Y = o.Position.Y ?? 0;
                                s.Z = o.Position.Z ?? 0;
                                e = e.then(async () => i.PlayHintMoveAsync(s))
                            }
                        else e = e.then(async () => i.PlayHintInteractAsync());
                        await e
                    }
                    finally
                    {
                        await this.RollbackManager.RestoreCapturesAsync(e);
                        this.mrv(!1)
                    }
                }
            }
        }
    }
    RollbackToLastStepAsync()
    {
        this.RollbackManager.RollbackToLastStepAsync()
    }
    RollbackToSavePointAsync()
    {
        this.RollbackManager.RollbackToSavePointAsync()
    }
    NotifyArrivedSavePoint(e)
    {
        this.urv || ((this._rv = e).EntityType === IComponent_1.EWuWaGoEntityType.SaveGrid && (this.RollbackManager.ResetForSavePoint(); this.p$0()); this.O$0())
    }
    IsRollbackAvailable()
    {
        return this.RollbackManager.IsAvailable
    }
    get IsRollbackRestoring()
    {
        return this.RollbackManager?.IsRestoring ?? !1
    }
    OnRollbackTriggered()
    {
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
    NotifyMainControlInputAcceptingChanged(e)
    {
        this.RollbackManager.SetAcceptingInput(e)
    }
    O$0()
    {
        var e = this.j$0();
        e !== this.T$0 && (this.T$0 = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoPlayTipAvailable, e))
    }
    j$0()
    {
        var e;
        return !this.urv && !((this.GameData.MainControlRole?.DeathCount ?? 0) < (WuWaGoGlobal_1.WuWaGoGlobal.Setting?.TipButtonShowDeadCount ?? 0) || !(e = this._rv?.HintSteps)) && 0 < e.length
    }
    mrv(e)
    {
        this.urv !== e && (this.urv = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoCinematicPlayingChanged, e); this.O$0())
    }
    crv()
    {
        for (var [, e] of this.GameData.Girds)
            if (e.EntityType === IComponent_1.EWuWaGoEntityType.StartGrid) return this._rv = e, void this.RollbackManager.CaptureSavePointSnapshot()
    }
    drv()
    {
        for (var [, e] of this.AllRoleControllers)
            if (e instanceof MainControlRoleController_1.MainControlRoleController) return e
    }
    GetEntityControllerByPbDataId(e)
    {
        e = this.GameData.GetGameplayEntityByPbDataId(e);
        if (e) return this.AllEntityControllers.get(e.Id)
    }
    GetRoleController(e)
    {
        return this.AllRoleControllers.get(e)
    }
    GetGridControllerById(e)
    {
        return this.AllGridControllers.get(e)
    }
    NotifyMoveMonsterActed()
    {
        this.RoundManager.NotifyMoveMonsterActed()
    }
    async ExecuteImmediateMovableFloorBatch(e, t)
    {
        e = this.yk0(e);
        await this.GridMutationService.ExecuteMovableFloorBatch(e, t)
    }
    Xn0(e)
    {
        for (const i of e.AllRoles)
        {
            var t;
            r = this.Yn0(i);
            r && (r.Create(); this.AllRoleControllers.set(i.Id, r); t = this.Y00(i.Type); this.RoundManager.RegisterUnit(t, r); this.QR0(r))
        }
    }
    Yn0(e)
    {
        switch (e.Type)
        {
            case "AircraftSoldiers":
                return new MainControlRoleController_1.MainControlRoleController(e; this.GameData, this);
            case "HeatFusionEnemy":
                return new StaticMonsterController_1.StaticMonsterController(e; this.GameData, this);
            case "DiffractionEnemy":
                return e instanceof WuWaGoMoveMonster_1.WuWaGoMoveMonster ? new MoveMonsterController_1.MoveMonsterController(e; this.GameData, this) : void 0;
            default:
                return
        }
    }
    Q00(e)
    {
        for (var [, t] of e.AllGameplayEntities)
        {
            var r = this.z00(t);
            r && r.Create() && (this.AllEntityControllers.set(t.Id, r), void 0 !== (t = this.J00(t.EntityType)) && this.RoundManager.RegisterUnit(t, r); this.QR0(r))
        }
    }
    z00(e)
    {
        switch (e.EntityType)
        {
            case IComponent_1.EWuWaGoEntityType.SpikeTrap:
                return new SpikeTrapController_1.SpikeTrapController(e; this.GameData, this);
            case IComponent_1.EWuWaGoEntityType.BowTrap:
                return new BowTrapController_1.BowTrapController(e; this.GameData, this);
            case IComponent_1.EWuWaGoEntityType.Gear:
                return new GearTrapController_1.GearTrapController(e; this.GameData, this);
            case IComponent_1.EWuWaGoEntityType.PressureTrigger:
                return new PressureTriggerController_1.PressureTriggerController(e; this.GameData, this);
            case IComponent_1.EWuWaGoEntityType.PullRod:
                return new PullRodController_1.PullRodController(e; this.GameData, this);
            case IComponent_1.EWuWaGoEntityType.MovableFloor:
                return new MovableFloorController_1.MovableFloorController(e; this.GameData, this);
            default:
                return
        }
    }
    vk0(e)
    {
        this.AllGridControllers.clear();
        for (var [, t] of e.Girds) this.AllGridControllers.set(t.Id, new WuWaGoGridController_1.WuWaGoGridController(t))
    }
    QR0(e)
    {
        !0 === e.constructor.EnableTick && this.WR0.add(e)
    }
    KR0(e)
    {
        for (const t of this.WR0) t.OnTick?.(e)
    }
    Y00(e)
    {
        return "AircraftSoldiers" !== e ? 4 : 0
    }
    J00(e)
    {
        switch (e)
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
    async Fn0(e)
    {
        e.PlaneMeshCache?.IsValid() || (e.PlaneMeshCache = await WuWaGoGameModeBase.Wn0());
        var t;
        r = [];
        for ([, t] of e.Girds) r.push(t.Create());
        await Promise.all(r)
    }
    static async Wn0()
    {
        const t = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync("/Engine/BasicShapes/Plane.Plane", UE.StaticMesh; e =>
        {
            t.SetResult(e)
        }), t.Promise
    }
    async Nn0(e)
    {
        var t = [];
        for (const i of e.AllRoles)
        {
            t.push(i.Create());
            var r = ModelManager_1.ModelManager.WuWaGoModel.GetGrid(i.Coordinate);
            r ? i.SetStandGrid(r) : Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "角色所在的grid不存在", ["coordinate", i.Coordinate], ["roleType", i.Type])
        }
        await Promise.all(t)
    }
    async Vn0()
    {
        await Promise.all([new Promise(e =>
        {
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_WuWaGo_LandBox_C", () =>
            {
                e()
            })
        }), new Promise(e =>
        {
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_WuWaGo_WallBox_C", () =>
            {
                e()
            })
        })])
    }
    lw0()
    {
        for (const r of this.GameData.AllRoles) r.Destroy();
        for (var [, e] of this.GameData.Girds) e.Destroy();
        for (var [, t] of this.GameData.AllGameplayEntities) t.Destroy()
    }
    yk0(e)
    {
        var t;
        r = new Set(e);
        i = [];
        for ([, t] of this.AllEntityControllers) t instanceof MovableFloorController_1.MovableFloorController && r.has(t.Entity.EntityPbDataId) && i.push(t);
        for (const o of r) i.some(e => e.Entity.EntityPbDataId === o) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "移动板批量执行找不到目标Controller", ["pbDataId", o]);
        return i
    }
}
exports.WuWaGoGameModeBase = WuWaGoGameModeBase;
//# sourceMappingURL=WuWaGoGameModeBase.js.map
