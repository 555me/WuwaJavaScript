"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotFormationMemory = void 0;
const Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
WaitEntityTask_1 = require("../../World/Define/WaitEntityTask");
SceneTeamData_1 = require("../SceneTeam/SceneTeamData");
RESTORE_MASK_TIMEOUT_MS = 15e3;
ENTER_WAIT_ENTITY_TIMEOUT_MS = 15e3;
class PlotFormationMemory
{
    constructor()
    {
        this.$my = !1;
        this.Wmy = void 0;
        this.Kmy = void 0
    }
    Enter(e)
    {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[编队内存优化] Enter 检查", ["flowListName", e.FlowListName], ["flowId", e.FlowId], ["stateId", e.StateId], ["forceGm", PlotFormationMemory.ForceEnableForGm], ["isLowMemory", Info_1.Info.IsLowMemoryDevice]), PlotFormationMemory.ForceEnableForGm || e.ProgramSpecialProcess?.Type === IAction_1.ELogicProgramSpecialProcess.ChangeTeamOptimization)
            if (PlotFormationMemory.ForceEnableForGm || PlotFormationMemory.IgnoreLowMemoryForGm || Info_1.Info.IsLowMemoryDevice)
                if (ModelManager_1.ModelManager.PlotModel.IsFormationMemoryOptimized) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[编队内存优化] 跳过：已处于优化态（防重入）");
                else if (ModelManager_1.ModelManager.GameModeModel.IsMulti) Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[编队内存优化] 跳过：联机下不启用");
        else if (ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode()) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[编队内存优化] 跳过：GM 逻辑树推进模式");
        else if (e.IsBackground || e.IsAsync) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[编队内存优化] 跳过：后台/异步剧情", ["isBackground", e.IsBackground], ["isAsync", e.IsAsync]);
        else
        {
            var r = this.R0f(e);
            ModelManager_1.ModelManager.PlotModel.FormationMemoryNeedMask = r;
            this.Qmy(r, "PlotFormationMemory.Enter");
            let o = ControllerHolder_1.ControllerHolder.PlotController.FindMainRoleTeamItemForFormationMemory();
            if (o || (o = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentTeamItem) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[编队内存优化] 编队中无主角，降级保留当前控制角色", ["keepCreatureDataId";
o.GetCreatureDataId()]), o)
                if (o.EntityHandle) this.Xmy(o);
            this.Ymy("PlotFormationMemory.Enter");
            else
            {
                const t = o.GetCreatureDataId();
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[编队内存优化] 保留角色实体未就绪，等待加载后收缩", ["keepCreatureDataId", t]);
                this.Kmy = WaitEntityTask_1.WaitEntityTask.Create("PlotFormationMemory.Enter", [t]; o =>
                {
                    var e;
                    this.Kmy = void 0, ModelManager_1.ModelManager.PlotModel.IsInPlot ? (e = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(t,
                    {
                        ParamType: 3
                    }), o && e?.EntityHandle ? this.Xmy(e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[编队内存优化] 保留角色实体加载失败/超时，放弃优化", ["keepCreatureDataId", t], ["result", o])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[编队内存优化] 等待保留角色实体期间剧情已结束，放弃收缩");
                    this.Ymy("PlotFormationMemory.Enter")
                }, ENTER_WAIT_ENTITY_TIMEOUT_MS)
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[编队内存优化] 无主角且无当前控制角色，放弃优化");
            this.Ymy("PlotFormationMemory.Enter")
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[编队内存优化] 跳过：非低内存设备（可用 GM ForcePlotFormationMemory / IgnoreLowMemoryPlotFormationMemory 放行）");
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[编队内存优化] 跳过：未配置 ChangeTeamOptimization", ["specialProcessType", e.ProgramSpecialProcess?.Type])
    }
    Xmy(o)
    {
        var e = o.GetCreatureDataId();
        o = o.GetConfigId;
        r = (ControllerHolder_1.ControllerHolder.SceneTeamController.RequestChangeRole(e,
        {
            GoBattleInvincible: !0,
            CanUseGoBattleSkill: !1
        }), ModelManager_1.ModelManager.SceneTeamModel.GetCurrentTeamItem);
        if (r?.GetCreatureDataId() !== e) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[编队内存优化] 切换保留角色失败，放弃优化", ["keepCreatureDataId", e], ["currentCreatureDataId", r?.GetCreatureDataId()]);
        else
        {
            var t = new Array;
            for (const l of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems(!0))
            {
                var a = l.GetCreatureDataId();
                a !== e && t.push(a)
            }
            r = new SceneTeamData_1.SceneTeamRole;
            r = (r.CreatureDataId = e; r.RoleId = o,
            {
                GroupType: 1,
                GroupRoleList: [r],
                CurrentRoleId: o
            });
            ModelManager_1.ModelManager.SceneTeamModel.UpdateGroupData(ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), r);
            for (const n of t) ControllerHolder_1.ControllerHolder.CreatureController.RemoveEntity(n, "PlotFormationMemory"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[编队内存优化] 删除编队实体", ["creatureDataId", n]);
            ControllerHolder_1.ControllerHolder.WorldController.ManuallyGarbageCollection(4), ControllerHolder_1.ControllerHolder.WorldController.ForceGarbageCollection(!0);
            ModelManager_1.ModelManager.PlotModel.IsFormationMemoryOptimized = !0;
            ModelManager_1.ModelManager.PlotModel.IsFormationMemoryShrunk = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[编队内存优化] 进入完成", ["keepCreatureDataId", e])
        }
    }
    EnsureMaskBeforePlotEnd()
    {
        ModelManager_1.ModelManager.PlotModel.IsFormationMemoryOptimized && ModelManager_1.ModelManager.PlotModel.FormationMemoryNeedMask && this.Qmy(!0, "PlotFormationMemory.BeforePlotEnd")
    }
    Restore()
    {
        var o;
        this.Kmy ? (this.Kmy.Cancel(); this.Kmy = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[编队内存优化] 剧情结束时仍在等待保留角色实体，取消等待并收幕"); this.Ymy("PlotFormationMemory.Restore.EnterWaitCancel"); ModelManager_1.ModelManager.PlotModel.FormationMemoryNeedMask = !1) : ModelManager_1.ModelManager.PlotModel.IsFormationMemoryOptimized && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[编队内存优化] Restore 开始：请求服务端编队快照"); ModelManager_1.ModelManager.PlotModel.IsFormationMemoryOptimized = !1; this.Qmy(ModelManager_1.ModelManager.PlotModel.FormationMemoryNeedMask, "PlotFormationMemory.Restore"); o = new Protocol_1.Aki.Protocol.u6v, Net_1.Net.Call(16481, o; o =>
        {
            this.zmy(o)
        }))
    }
    zmy(o)
    {
        if (o && o.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs)
        {
            for (const n of o.d6v)
            {
                var r;
                t = MathUtils_1.MathUtils.LongToNumber(n.s5n);
                ModelManager_1.ModelManager.CreatureModel.ExistEntity(t) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[编队内存优化] 还原时实体已在场，跳过重建", ["creatureDataId", t]) : (r = ControllerHolder_1.ControllerHolder.CreatureController.CreateEntity(n, "PlotFormationMemory.Restore")) ? ControllerHolder_1.ControllerHolder.CreatureController.LoadEntityAsync(r) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[编队内存优化] 还原时实体创建失败，跳过该角色", ["creatureDataId", t])
            }
            var a = this.Jmy(o.yRs);
            ModelManager_1.ModelManager.SceneTeamModel.UpdateAllPlayerData(a);
            ModelManager_1.ModelManager.PlotModel.IsFormationMemoryShrunk = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[编队内存优化] Restore 服务端快照已应用", ["entityCount", o.d6v.length], ["playerCount", a.length]);
            let e = !1;
            const l = o =>
            {
                e || (e = !0; this.Wmy?.Remove(); this.Wmy = void 0; this.Ymy(o); ModelManager_1.ModelManager.PlotModel.FormationMemoryNeedMask = !1)
            };
            a = ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise;
            a ? (this.Wmy = TimerSystem_1.RealTimeTimerSystem.Delay(() =>
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 7, "[编队内存优化] 等待编队加载超时，强制收幕"), l("PlotFormationMemory.Restore.Timeout")
            }, RESTORE_MASK_TIMEOUT_MS, void 0, "PlotFormationMemory.Restore"), a.then(() =>
            {
                l("PlotFormationMemory.Restore")
            }).catch(o =>
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 7, "[编队内存优化] 等待编队加载异常", ["error", o]), l("PlotFormationMemory.Restore")
            })) : l("PlotFormationMemory.Restore"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[编队内存优化] 还原编队完成")
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 7, "[编队内存优化] 还原编队请求失败", ["errorCode", o?.Q4n]);
        this.Ymy("PlotFormationMemory.Restore");
        ModelManager_1.ModelManager.PlotModel.FormationMemoryNeedMask = !1;
        ModelManager_1.ModelManager.PlotModel.IsFormationMemoryShrunk = !1
    }
    Jmy(o)
    {
        var e = new Array;
        for (const l of o)
        {
            var r = new Array;
            for (const n of l.ERs)
            {
                var t = new Array;
                for (const _ of n.gRs)
                {
                    var a = new SceneTeamData_1.SceneTeamRole;
                    a.CreatureDataId = MathUtils_1.MathUtils.LongToNumber(_.F4n);
                    a.RoleId = _.Q6n;
                    a.OnStageWithoutControl = _.eT_, t.push(a)
                }
                r.push(
                {
                    GroupType: n.USs,
                    GroupRoleList: t,
                    CurrentRoleId: n.NVn,
                    LivingState: ControllerHolder_1.ControllerHolder.SceneTeamController.GetLivingSate(n.JEs)
                })
            }
            e.push(
            {
                PlayerId: l.W5n,
                CurrentGroupType: l.ZI_,
                Groups: r
            })
        }
        return e
    }
    R0f(o)
    {
        return !!PlotFormationMemory.ForceEnableForGm || !!o.ProgramSpecialProcess?.IsOpenBlackScreen
    }
    Qmy(o, e)
    {
        !o || this.$my ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[编队内存优化] 开幕跳过", ["context", e], ["needMask", o], ["alreadyOpened";
this.$my]) : (ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(27, 3, e, void 0, 0); this.$my = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[编队内存优化] 开幕（CameraFade 计数+1）", ["context", e]))
    }
    Ymy(o)
    {
        this.$my ? (ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(27, o); this.$my = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[编队内存优化] 收幕（CameraFade 计数-1）", ["context", o])) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[编队内存优化] 收幕跳过：本功能未持幕", ["context", o])
    }
}(exports.PlotFormationMemory = PlotFormationMemory).ForceEnableForGm = !1;
PlotFormationMemory.IgnoreLowMemoryForGm = !1;
//# sourceMappingURL=PlotFormationMemory.js.map
