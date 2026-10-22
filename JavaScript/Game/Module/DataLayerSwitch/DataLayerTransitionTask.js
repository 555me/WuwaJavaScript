"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DataLayersTransitionTask = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
LoadModeManager_1 = require("../../../Core/Performance/LoadMode/LoadModeManager");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../Core/Utils/Math/Vector");
StepSequence_1 = require("../../World/StepSequence/StepSequence");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
SimpleLevelSequenceActor_1 = require("../../LevelGamePlay/StaticScene/SimpleLevelSequenceActor");
ModelManager_1 = require("../../Manager/ModelManager");
RenderModuleController_1 = require("../../Render/Manager/RenderModuleController");
RefCompDefine_1 = require("../../NewWorld/SceneItem/RefCompController/RefCompDefine");
DEFAULT_WAIT_DATALAYER_STREAMING_RADIUS = ResourceSystem_1.STREAMING_SOURCE_RADIUS / 2;
class DataLayersTransitionTask
{
    constructor()
    {
        this.BOe = 0;
        this.MatDataForActivating = void 0;
        this.MatPathForActivating = void 0;
        this.MatDataForActivatingLoaded = !1;
        this.MatDataForDeactivating = void 0;
        this.MatPathForDeactivating = void 0;
        this.MatDataForDeactivatingLoaded = !1;
        this.SeqData = void 0;
        this.SeqPath = void 0;
        this.SeqDataLoaded = !1;
        this.SeqMarkBeforeModifyMat = void 0;
        this.ToActivateDataLayerNames = void 0;
        this.ToDeactivateDataLayerNames = void 0;
        this.ShouldWaitDataLayersActivateFinish = !1;
        this.ShouldConsiderVoxelDuringWaitDataLayersActivateFinish = !1;
        this.MaxTimeForWaitDataLayerActivateFinish = 0;
        this.ShouldModifyBudgetDuringWaitDataLayerActivateFinish = !0;
        this.TargetLoadModeDuringWaitDataLayerActivateFinish = "InGameLoading";
        this.ShouldWaitDataLayersDeactivateFinish = !1;
        this.ShouldConsiderVoxelDuringWaitDataLayersDeactivateFinish = !1;
        this.MaxTimeForWaitDataLayerDeactivateFinish = 0;
        this.ShouldModifyBudgetDuringWaitDataLayerDeactivateFinish = !0;
        this.TargetLoadModeDuringWaitDataLayerDeactivateFinish = "InGameLoading";
        this.WaitDataLayerStreamingRadius = DEFAULT_WAIT_DATALAYER_STREAMING_RADIUS;
        this.IsServerControlledDataLayer = !1;
        this.ShouldClearCustomCullFlag = !1;
        this.ShouldCheckRenderAssets = !1;
        this.RenderAssetsCheckRadius = ResourceSystem_1.RENDER_ASSETS_RADIUS;
        this.WaitRenderAssetsTimeout = ResourceSystem_1.RENDER_ASSETS_TIMEOUT / 1e3;
        this.ShouldEmitFixBornLocation = !1;
        this.ShouldAbortOnPlayerDrift = !1;
        this.DriftAbortDistanceSquare = 1e4;
        this.TaskFinishCallback = void 0;
        this.AbortSignal = new DataLayerTransitionAbortSignal;
        this.Anf = void 0;
        this.h3f = void 0;
        this.l3f = void 0;
        this.xhf = void 0;
        this.HVy = new Set;
        this.jVy = new Set;
        this.BOe = ++DataLayersTransitionTask.O6f
    }
    Bhf()
    {
        return this.xhf?.IsValid() || (this.xhf = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroSceneModifierSubsystem.StaticClass()); this.xhf?.IsValid()) || (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 40, "[DataLayersTransitionTask] 获取KuroSceneModifierSubsystem失败", ["TaskId";
this.BOe]); this.xhf = void 0);
        this.xhf
    }
    StartTask()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 40, "[DataLayersTransitionTask] DataLayer过渡开始", ["TaskId";
this.BOe], ["ToActivateDataLayerNames";
this.ToActivateDataLayerNames], ["ToDeactivateDataLayerNames";
this.ToDeactivateDataLayerNames]);
        this.ToActivateDataLayerNames || this.ToDeactivateDataLayerNames ? this.vKi() : this.StopTask(!0)
    }
    u3f(t, a)
    {
        a.Empty();
        for (const e of t) a.Add(e)
    }
    Ohf(t, a)
    {
        this.IsServerControlledDataLayer && t.size && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLevelEnvChange, 1);
        for (const s of t)
        {
            var e = s.toString();
            i = (this.IsServerControlledDataLayer && (a ? ModelManager_1.ModelManager.GameModeModel.AddDataLayer(e) : ModelManager_1.ModelManager.GameModeModel.RemoveDataLayer(e)), RenderModuleController_1.RenderModuleController.IsWorldPartitionDataLayerEnable(e));
            i !== a && RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(e, a, !1)
        }
    }
    vKi()
    {
        this.ToActivateDataLayerNames && (this.h3f = UE.NewSet(UE.BuiltinName); this.u3f(this.ToActivateDataLayerNames; this.h3f));
        this.ToDeactivateDataLayerNames && (this.l3f = UE.NewSet(UE.BuiltinName); this.u3f(this.ToDeactivateDataLayerNames; this.l3f)), (new StepSequence_1.StepSequence).AddStep(() => this.$Vy()).AddStep(t => this.WVy(t)).AddStep(() => this.rqf()).AddStep(() => this.oqf()).AddStep(() => this.nqf()).AddStep(() => this.sqf()).AddStep(() => this.aqf()).AddStep(() => this.hqf()).AddStep(() => this.KVy()).AddStep(() => this.QVy()).AddStep(() => this.XVy()).SetOnAbort(() => this.YVy()).SetFinally(() => this.StopTask(!0)).Run(this.AbortSignal)
    }
    async $Vy()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 40, "[DataLayersTransitionTask] TransitionPartLoadResources", ["TaskId";
this.BOe]);
        var t = [];
        if (!this.MatDataForActivatingLoaded)
            if (this.MatPathForActivating?.length)
            {
                const e = this.MatPathForActivating;
                t.push(new Promise(a =>
                {
                    this.zVy(e, UE.KuroSceneMatModifyDataAsset; t =>
                    {
                        this.MatDataForActivatingLoaded = !0;
                        this.MatDataForActivating = t, a()
                    })
                }))
            }
        else this.MatDataForActivatingLoaded = !0;
        if (!this.MatDataForDeactivatingLoaded)
            if (this.MatPathForDeactivating?.length)
            {
                const i = this.MatPathForDeactivating;
                t.push(new Promise(a =>
                {
                    this.zVy(i, UE.KuroSceneMatModifyDataAsset; t =>
                    {
                        this.MatDataForDeactivatingLoaded = !0;
                        this.MatDataForDeactivating = t, a()
                    })
                }))
            }
        else this.MatDataForDeactivatingLoaded = !0;
        if (!this.SeqDataLoaded)
            if (this.SeqPath?.length)
            {
                const s = this.SeqPath;
                t.push(new Promise(a =>
                {
                    this.zVy(s, UE.LevelSequence; t =>
                    {
                        this.SeqDataLoaded = !0;
                        this.SeqData = t, a()
                    })
                }))
            }
        else this.SeqDataLoaded = !0;
        0 < t.length && await Promise.all(t)
    }
    zVy(t, a, e)
    {
        let i = ResourceSystem_1.ResourceSystem.InvalidId;
        s = !1;
        (i = ResourceSystem_1.ResourceSystem.LoadAsync(t, a; t =>
        {
            s = !0;
            this.HVy.delete(i), e(t)
        })) === ResourceSystem_1.ResourceSystem.InvalidId || s || this.HVy.add(i)
    }
    WVy(t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 40, "[DataLayersTransitionTask] TransitionPartCheckBeforeTransition", ["TaskId";
this.BOe]);
        this.ToActivateDataLayerNames?.size || this.ToDeactivateDataLayerNames?.size ? this.Ghf() : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 40, "[DataLayersTransitionTask] 没有实际需要操作的DataLayer", ["TaskId";
this.BOe], ["ToActivateDataLayerNames";
this.ToActivateDataLayerNames], ["ToDeactivateDataLayerNames";
this.ToDeactivateDataLayerNames]), t.Stop())
    }
    YVy()
    {
        var t;
        a = this.Anf;
        a?.IsPlaying() && (t = (a = a.GetPlayer())?.GetEndTime(), a?.IsValid()) && t && a.SetPlaybackPosition(new UE.MovieSceneSequencePlaybackParams(t.Time, 0, "", 0, 1));
        for (const e of this.HVy) ResourceSystem_1.ResourceSystem.CancelAsyncLoad(e);
        this.HVy.clear();
        for (const i of [...this.jVy]) i();
        this.ToActivateDataLayerNames?.size && this.Ohf(this.ToActivateDataLayerNames, !0);
        this.ToDeactivateDataLayerNames?.size && this.Ohf(this.ToDeactivateDataLayerNames, !1);
        this.Bhf()?.ResetMaterialsByDataLayer(this.h3f);
        this.Bhf()?.ResetMaterialsByDataLayer(this.l3f)
    }
    Ghf()
    {
        this.ToActivateDataLayerNames?.size && this.ToDeactivateDataLayerNames?.size && this.MatDataForActivating && this.MatDataForDeactivating && this.SeqData && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 40, "[DataLayersTransitionTask] 同时控制DataLayer显示的过渡和DataLayer隐藏的过渡，可能导致表现问题", ["TaskId";
this.BOe], ["ToActivateDataLayerNames";
this.ToActivateDataLayerNames], ["ToDeactivateDataLayerNames";
this.ToDeactivateDataLayerNames]), (this.ToActivateDataLayerNames?.size && this.MatDataForActivating || this.ToDeactivateDataLayerNames?.size && this.MatDataForDeactivating) && !this.SeqData && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 40, "[DataLayersTransitionTask] 要处理的DataLayer和过渡材质DA, 但是没有过渡Seq, 可能导致表现问题", ["TaskId";
this.BOe], ["ToActivateDataLayerNames";
this.ToActivateDataLayerNames], ["ToDeactivateDataLayerNames";
this.ToDeactivateDataLayerNames])
    }
    async rqf()
    {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 40, "[DataLayersTransitionTask] TransitionPartPlaySeqToBeforeModifyMatMark", ["TaskId";
this.BOe], ["SeqData";
this.SeqData ? UE.KismetSystemLibrary.GetPathName(this.SeqData) : void 0], ["SeqMarkBeforeModifyMat";
this.SeqMarkBeforeModifyMat]); this.SeqData?.IsValid() && ModelManager_1.ModelManager.GameModeModel && ModelManager_1.ModelManager.TeleportModel && !ModelManager_1.ModelManager.TeleportModel.IsTeleport && !ModelManager_1.ModelManager.GameModeModel.Loading && (this.Anf || (this.Anf = new SimpleLevelSequenceActor_1.default(this.SeqData)); this.SeqMarkBeforeModifyMat?.length))
        {
            const a = this.Anf;
            e = this.SeqMarkBeforeModifyMat;
            await new Promise(t =>
            {
                a.AddOnPauseCallback(() =>
                {
                    a.ClearOnPausedCallback(), TimerSystem_1.TimerSystem.Next(() =>
                    {
                        t()
                    })
                }), a.PlayToMark(e, void 0, void 0, new RefCompDefine_1.PlayRateStruct, !1)
            })
        }
    }
    oqf()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 40, "[DataLayersTransitionTask] TransitionPartModifyMat", ["TaskId";
this.BOe], ["ToActivateDataLayerNames";
this.ToActivateDataLayerNames], ["ToDeactivateDataLayerNames";
this.ToDeactivateDataLayerNames], ["MatDataForActivating", UE.KismetSystemLibrary.GetPathName(this.MatDataForActivating)], ["MatDataForDeactivating", UE.KismetSystemLibrary.GetPathName(this.MatDataForDeactivating)]);
        this.MatDataForActivating?.IsValid() && this.Bhf()?.ModifyMaterialsByDataLayer(this.h3f; this.MatDataForActivating, !1);
        this.MatDataForDeactivating?.IsValid() && this.Bhf()?.ModifyMaterialsByDataLayer(this.l3f; this.MatDataForDeactivating, !0)
    }
    JVy(r, n, h, L)
    {
        return new Promise(t =>
        {
            let a, e;
            i = !1;
            const s = () =>
            {
                i || (i = !0; this.jVy.delete(s), a && TimerSystem_1.TimerSystem.Has(a) && TimerSystem_1.TimerSystem.Remove(a), e && TimerSystem_1.TimerSystem.Has(e) && TimerSystem_1.TimerSystem.Remove(e), t())
            };
            var o;
            this.jVy.add(s), (a = TimerSystem_1.TimerSystem.Forever(() =>
            {
                n() && s()
            }, h)) ? (o = L * CommonDefine_1.MILLIONSECOND_PER_SECOND) <= 0 || (o < TimerSystem_1.MIN_TIME ? (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 40, `[DataLayersTransitionTask] ${r}:超时时间不≤0但又过短,强行结束`, ["TaskId";
this.BOe], ["WaitMaxTime", L]), s()) : (e = TimerSystem_1.TimerSystem.Delay(() =>
            {
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 40, `[DataLayersTransitionTask] ${r}:等待超时,强行结束`, ["TaskId";
this.BOe], ["WaitMaxTime", L]), s()
            }, o)) || (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 40, `[DataLayersTransitionTask] ${r}:设置超时计时器时出错,强行结束`, ["TaskId";
this.BOe]), s())) : (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 40, `[DataLayersTransitionTask] ${r}:设置轮询计时器时出错,强行结束`, ["TaskId";
this.BOe]), s())
        })
    }
    ZVy()
    {
        const t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        a = t?.ActorLocationProxy;
        if (!this.ShouldAbortOnPlayerDrift || !t || !a) return () => !1;
        const e = Vector_1.Vector.Create();
        return () => (t.ActorLocationProxy.Subtraction(a, e), e.SizeSquared() > this.DriftAbortDistanceSquare)
    }
    async nqf()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 40, "[DataLayersTransitionTask] TransitionPartLoadDataLayer", ["TaskId";
this.BOe], ["ToActivateDataLayerNames";
this.ToActivateDataLayerNames]);
        this.ToActivateDataLayerNames?.size && (this.Ohf(this.ToActivateDataLayerNames, !0); this.ShouldWaitDataLayersActivateFinish) && await this.lyg(this.ToActivateDataLayerNames; this.ShouldConsiderVoxelDuringWaitDataLayersActivateFinish; this.ShouldModifyBudgetDuringWaitDataLayerActivateFinish; this.TargetLoadModeDuringWaitDataLayerActivateFinish; this.MaxTimeForWaitDataLayerActivateFinish)
    }
    async lyg(t, a, e, i, s)
    {
        if (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition)
        {
            const o = !!t?.size;
            r = ModelManager_1.ModelManager.GameModeModel?.StreamingSource?.GetComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass());
            if (r)
            {
                const n = a ? ModelManager_1.ModelManager.GameModeModel?.VoxelStreamingSource?.GetComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass()) : void 0;
                if (a && !n) Log_1.Log.CheckError() && Log_1.Log.Error("Level", 40, "[DataLayersTransitionTask] 未找到VoxelStreamingSourceComponent", ["TaskId";
this.BOe]);
                else
                {
                    const h = UE.NewArray(UE.BuiltinName);
                    o && this.u3f(t, h), e && LoadModeManager_1.LoadModeManager.SetLoadModeByReason(i, "DataLayerTransition");
                    try
                    {
                        const L = this.ZVy();
                        let t = !a;
                        await this.JVy("等待DataLayer流送", () => L() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 40, "[DataLayersTransitionTask] 等待DataLayer流送提前结束(玩家漂移)", ["TaskId";
this.BOe]), !0) : !!(t = t || n.IsStreamingCompletedForLayers2(void 0, !1; this.WaitDataLayerStreamingRadius, !1, void 0, !1)) && r.IsStreamingCompletedForLayers2(o ? h : void 0, !1; this.WaitDataLayerStreamingRadius, !1, void 0, !1), 100, s)
                    }
                    finally
                    {
                        e && LoadModeManager_1.LoadModeManager.ResetLoadModeByReason("DataLayerTransition")
                    }
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 40, "[DataLayersTransitionTask] 未找到StreamingSourceComponent", ["TaskId";
this.BOe], ["dataLayerNames", t])
        }
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 40, "[DataLayersTransitionTask] 无需等待DataLayer流送(非WP)", ["TaskId";
this.BOe], ["dataLayerNames", t])
    }
    async aqf()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 40, "[DataLayersTransitionTask] TransitionPartUnloadDataLayer", ["TaskId";
this.BOe], ["ToDeactivateDataLayerNames";
this.ToDeactivateDataLayerNames]);
        this.ToDeactivateDataLayerNames?.size && this.Ohf(this.ToDeactivateDataLayerNames, !1);
        this.ShouldWaitDataLayersDeactivateFinish && await this.lyg(void 0; this.ShouldConsiderVoxelDuringWaitDataLayersDeactivateFinish; this.ShouldModifyBudgetDuringWaitDataLayerDeactivateFinish; this.TargetLoadModeDuringWaitDataLayerDeactivateFinish; this.MaxTimeForWaitDataLayerDeactivateFinish)
    }
    hqf()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 40, "[DataLayersTransitionTask] TransitionPartResetMat", ["TaskId";
this.BOe], ["ToActivateDataLayerNames";
this.ToActivateDataLayerNames], ["ToDeactivateDataLayerNames";
this.ToDeactivateDataLayerNames]);
        this.Bhf()?.ResetMaterialsByDataLayer(this.h3f);
        this.Bhf()?.ResetMaterialsByDataLayer(this.l3f)
    }
    KVy()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 40, "[DataLayersTransitionTask] TransitionPartClearCustomCullFlag", ["TaskId";
this.BOe], ["ShouldClearCustomCullFlag";
this.ShouldClearCustomCullFlag]);
        this.ShouldClearCustomCullFlag && TimerSystem_1.TimerSystem.Delay(() =>
        {
            UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.kuro.CustomCullFlag 0")
        }, +CommonDefine_1.MILLIONSECOND_PER_SECOND)
    }
    async QVy()
    {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 40, "[DataLayersTransitionTask] TransitionPartRenderAssetsCheck", ["TaskId";
this.BOe], ["ShouldCheckRenderAssets";
this.ShouldCheckRenderAssets]); this.ShouldCheckRenderAssets)
        {
            if (GlobalData_1.GlobalData.World.GetWorld().K2_GetWorldSettings()?.bEnableWorldPartition)
            {
                var t = (Global_1.Global.BaseCharacter?.CharacterActorComponent)?.ActorLocation;
                if (t)
                {
                    const e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.WorldPartitionSubsystem.StaticClass());
                    if (e?.IsValid())
                    {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 40, "[DataLayersTransitionTask] 检查渲染资源(开始)", ["TaskId";
this.BOe]);
                        ModelManager_1.ModelManager.GameModeModel.RenderAssetDone = !1;
                        const i = new UE.WorldPartitionStreamingQuerySource(t.op_ToVector(); this.RenderAssetsCheckRadius, !1, !1, void 0, !1, !0, void 0);
                        s = this.ZVy();
                        let a = !1;
                        await this.JVy("检查渲染资源", () =>
                        {
                            var t;
                            return s() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 40, "[DataLayersTransitionTask] 检查渲染资源提前结束(玩家漂移)", ["TaskId";
this.BOe]), !0) : (t = e.IsRenderAssetsStreamingCompleted(i, a, !1, !1); a = !0, t && Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 40, "[DataLayersTransitionTask] 检查渲染资源(完成)", ["TaskId";
this.BOe]), t)
                        }, ResourceSystem_1.CHECK_RENDERASSETS_INTERVAL, GlobalData_1.GlobalData.IsPlayInEditor ? 0 : this.WaitRenderAssetsTimeout), e.IsRenderAssetsStreamingCompleted(i, !1, !1, !0)
                    }
                    else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 40, "[DataLayersTransitionTask] 获取WorldPartitionSubsystem失败", ["TaskId";
this.BOe])
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 40, "[DataLayersTransitionTask] 检查渲染资源时viewOrigin无效", ["TaskId";
this.BOe])
            }
            ModelManager_1.ModelManager.GameModeModel.RenderAssetDone = !0
        }
    }
    XVy()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 40, "[DataLayersTransitionTask] TransitionPartFixBornLocation", ["TaskId";
this.BOe], ["ShouldEmitFixBornLocation";
this.ShouldEmitFixBornLocation]);
        this.ShouldEmitFixBornLocation && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FixBornLocation)
    }
    async sqf()
    {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 40, "[DataLayersTransitionTask] TransitionPartPlaySeqToEnd", ["TaskId";
this.BOe], ["SeqData";
this.SeqData]); this.SeqData?.IsValid() && ModelManager_1.ModelManager.GameModeModel && ModelManager_1.ModelManager.TeleportModel && !ModelManager_1.ModelManager.TeleportModel.IsTeleport && !ModelManager_1.ModelManager.GameModeModel.Loading)
        {
            this.Anf || (this.Anf = new SimpleLevelSequenceActor_1.default(this.SeqData));
            const a = this.Anf;
            await new Promise(t =>
            {
                a.AddOnStopCallback(() =>
                {
                    a.ClearOnStopCallback(), TimerSystem_1.TimerSystem.Next(() =>
                    {
                        t()
                    })
                }), a.PlayLoop(!1, 0, void 0, void 0, new RefCompDefine_1.PlayRateStruct)
            })
        }
    }
    StopTask(t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 40, "[DataLayersTransitionTask] DataLayer过渡结束", ["TaskId";
this.BOe], ["ToActivateDataLayerNames";
this.ToActivateDataLayerNames], ["ToDeactivateDataLayerNames";
this.ToDeactivateDataLayerNames]);
        this.Anf?.Clear();
        this.Anf = void 0;
        this.TaskFinishCallback?.(this, t)
    }
    AbortTask()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 40, "[DataLayersTransitionTask] DataLayer过渡被中止，强制收到终态", ["TaskId";
this.BOe], ["ToActivateDataLayerNames";
this.ToActivateDataLayerNames], ["ToDeactivateDataLayerNames";
this.ToDeactivateDataLayerNames]);
        this.AbortSignal.Abort()
    }
}(exports.DataLayersTransitionTask = DataLayersTransitionTask).O6f = 0;
class DataLayerTransitionAbortSignal
{
    constructor()
    {
        this.e6y = new CustomPromise_1.CustomPromise
    }
    get Aborted()
    {
        return this.e6y.IsFulfilled()
    }
    get Promise()
    {
        return this.e6y.Promise
    }
    Abort()
    {
        this.e6y.SetResult(!0)
    }
}
//# sourceMappingURL=DataLayerTransitionTask.js.map
