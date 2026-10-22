"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameBudgetInterfaceController = void 0;
const cpp_1 = require("cpp");
UE = require("ue");
EventDefine_1 = require("../../Game/Common/Event/EventDefine");
EventSystem_1 = require("../../Game/Common/Event/EventSystem");
GameBudgetAllocatorConfigCreator_1 = require("../../Game/World/Define/GameBudgetAllocatorConfigCreator");
Log_1 = require("../Common/Log");
ControllerBase_1 = require("../Framework/ControllerBase");
PerfSight_1 = require("../PerfSight/PerfSight");
Vector_1 = require("../Utils/Math/Vector");
GameBudgetModeDefine_1 = require("./GameBudgetModeDefine");
GameBudgetTimeEstimationFramesOffset_1 = require("./GameBudgetTimeEstimationFramesOffset");
class GameBudgetInterfaceController extends ControllerBase_1.ControllerBase
{
    static get CenterRole()
    {
        return this.EK
    }
    static get CurrentGlobalMode()
    {
        return this.wPa
    }
    static OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged; this.yK);
        this.TK = GameBudgetModeDefine_1.gameBudgetModeNone;
        this.nzp(this.TK), super.OnInit()
    }
    static nzp(e)
    {
        PerfSight_1.PerfSight.IsEnable && cpp_1.FKuroPerfSightHelper.BeginExtTag(e.GameBudgetModeName), e.OnEnterMode()
    }
    static szp(e)
    {
        PerfSight_1.PerfSight.IsEnable && cpp_1.FKuroPerfSightHelper.EndExtTag(e.GameBudgetModeName), e.OnExitMode()
    }
    static OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged; this.yK);
        this.SequenceCamera = void 0;
        this.szp(this.TK), super.OnClear()
    }
    static InitializeEnvironment(e)
    {
        cpp_1.FKuroGameBudgetAllocatorInterface.InitializeEnvironment(e), cpp_1.FKuroGameBudgetAllocatorInterface.SetUpdateCompensateEnable(0);
        this.DK && cpp_1.FKuroGameBudgetAllocatorInterface.UpdateMinUpdateFIFOBudgetTime(this.DK);
        this.RK.Initialize()
    }
    static IsEnvironmentValid()
    {
        return cpp_1.FKuroGameBudgetAllocatorInterface.IsEnvironmentValid()
    }
    static SetMaximumFrameRate(e)
    {
        cpp_1.FKuroGameBudgetAllocatorInterface.SetMaximumFrameRate(e);
        this.RK.SetMaximumFrameRate(e)
    }
    static get MinUpdateFifoBudgetTime()
    {
        return this.DK
    }
    static UpdateMinUpdateFifoBudgetTime(e)
    {
        this.DK = e;
        this.IsEnvironmentValid() && cpp_1.FKuroGameBudgetAllocatorInterface.UpdateMinUpdateFIFOBudgetTime(e)
    }
    static UpdateBudgetTime(e)
    {
        this.RK.UpdateBudgetTime(e)
    }
    static RegisterTick(e, t, r, a; i = !0; o = !0; s = !0; n = !0)
    {
        return this.UK.has(r) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Game", 25, "Object has already added!"); this.UK.get(r)) : (e = cpp_1.FKuroGameBudgetAllocatorInterface.RegisterFunction(e, t, a, r.ScheduledTick, i ? r.ScheduledAfterTick : void 0, o ? r.OnEnabledChange : void 0, s ? r.OnWasRecentlyRenderedOnScreenChange : void 0, n ? r.LocationProxyFunction : void 0, r); this.UK.set(r, e), e)
    }
    static UnregisterTick(e)
    {
        var t = this.UK.get(e);
        t ? (this.UK.delete(e), cpp_1.FKuroGameBudgetAllocatorInterface.UnregisterFunction(t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Game", 25, "Not found error!")
    }
    static UpdateRegisterActor(e, t, r)
    {
        cpp_1.FKuroGameBudgetAllocatorInterface.UpdateActor(e, t, r)
    }
    static ComputeDistanceScore(e, t, r, a)
    {
        var e = new UE.Vector(e[0], e[1], e[2]);
        t = new UE.Vector(t[0], t[1], t[2]);
        i = (GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsCharacterDtailConfig || GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.CreateCharacterEntityConfigOnly(), GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsCharacterDtailConfig);
        a = a ? i.Normal_Render : i.Normal_NotRendered;
        return cpp_1.FKuroGameBudgetAllocatorInterface.ComputeDistanceScore(e, t, .01 * a.TickReductionStartSize, .01 * a.TickReductionIntervalSize, a.MaxInterval, r)
    }
    static RegisterOnceTaskDefaultGroup(e, t, r)
    {
        cpp_1.FKuroGameBudgetAllocatorInterface.RegisterOnceTaskDefaultGroup(e, t, r)
    }
    static ProduceOnceTaskOnDefaultGroup(e, t, r)
    {
        cpp_1.FKuroGameBudgetAllocatorInterface.ProduceOnceTask(e, t, r)
    }
    static RegisterOnceTaskCustomGroup(e)
    {
        cpp_1.FKuroGameBudgetAllocatorInterface.RegisterOnceTaskCustomGroup(e.GroupId, e.Priority, e.IsEmpty, e.Consume, e)
    }
    static GetCenterOffset()
    {
        return this.YVo
    }
    static SetUseBoundsCalculateDistance(e, t, r)
    {
        cpp_1.FKuroGameBudgetAllocatorInterface.SetUseBoundsCalculateDistance(e, t, r)
    }
    static SetUsePerformanceActorCalculateBounds(e, t, r)
    {
        cpp_1.FKuroGameBudgetAllocatorInterface.SetUsePerformanceActorCalculateBounds(e, t, r)
    }
    static SetConstantTick(e, t, r, a; i = !0)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Game", 37, "[GameBudget]设置对象恒定高频Tick", ["GroupName", e], ["Token", t], ["Value", r], ["Reason", a], ["ReduceWhenInvisible", i]), cpp_1.FKuroGameBudgetAllocatorInterface.SetConstantTick(e, t, r, i)
    }
    static SetPerformanceLimitMode(e)
    {
        this.AK = e;
        this.PK()
    }
    static SetPlotMode(e)
    {
        this.IsInPlot = e;
        this.PK()
    }
    static TryUpdateCenterRoleOffset(e)
    {
        e = e.GetComponent(323)?.GetCenterActorLocationOffset();
        e && this.SetCenterActorLocationOffset(e)
    }
    static PK()
    {
        var e = this.IsInPlot ? 2 : this.IsInFight && !this.AK ? 1 : 0;
        this.wPa = e, cpp_1.FKuroGameBudgetAllocatorInterface.SetGlobalMode(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Game", 37, "[GameBudget]RefreshGlobalMode", ["IsInPlot";
this.IsInPlot], ["IsInFight";
this.IsInFight], ["IsPerformanceLimitMode";
this.AK])
    }
    static get BudgetMode()
    {
        return this.TK.Mode
    }
    static BK(e)
    {
        this.TK !== e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Game", 37, "[GameBudget]时间预算管理模式更改", ["NewModel", e.GameBudgetModeName], ["OldModel";
this.TK.GameBudgetModeName]); this.szp(this.TK); this.TK = e; this.nzp(this.TK))
    }
    static OnBudgetModelChange(e)
    {
        this.BK(e)
    }
    static SetCenterActorLocationOffset(e)
    {
        this.YVo = Vector_1.Vector.Create(e), cpp_1.FKuroGameBudgetAllocatorInterface.SetCenterActorLocationOffset(e)
    }
    static SetCenterRole(e)
    {
        e && this.EK !== e && (cpp_1.FKuroGameBudgetAllocatorInterface.SetCenterActor(e); this.EK = e; this.SetCenterActorLocationOffset(Vector_1.Vector.ZeroVectorDouble))
    }
    static OnChangeCenterRole(e, t)
    {
        e && this.SetCenterRole(e), t && this.SetCenterActorLocationOffset(t)
    }
}
exports.GameBudgetInterfaceController = GameBudgetInterfaceController, (_a = GameBudgetInterfaceController).IsOpen = !0;
GameBudgetInterfaceController.UK = new Map;
GameBudgetInterfaceController.TsGlobalFifoTaskGroupName = new UE.FName("TsGlobalFifoTaskGroup");
GameBudgetInterfaceController.TsGlobalFifoTaskSignificanceGroup = 2;
GameBudgetInterfaceController.EK = void 0;
GameBudgetInterfaceController.DK = void 0;
GameBudgetInterfaceController.IsInPlot = !1;
GameBudgetInterfaceController.IsInFight = !1;
GameBudgetInterfaceController.AK = !1;
GameBudgetInterfaceController.wPa = 0;
GameBudgetInterfaceController.RK = new GameBudgetTimeEstimationFramesOffset_1.GameBudgetTimeEstimationFramesOffset;
GameBudgetInterfaceController.YVo = void 0;
GameBudgetInterfaceController.yK = e =>
{
    _a.IsInFight = e, _a.IsInFight && _a.IsInPlot && (_a.IsInPlot = !1, Log_1.Log.CheckError()) && Log_1.Log.Error("Game", 37, "[GameBudget]进入战斗时时间预算管理仍然处于剧情模式"), _a.PK()
};
GameBudgetInterfaceController.TK = GameBudgetModeDefine_1.gameBudgetModeNone;
GameBudgetInterfaceController.SequenceCamera = void 0;
//# sourceMappingURL=GameBudgetInterfaceController.js.map
