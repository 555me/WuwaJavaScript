"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DataLayersTransitionTask = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    LoadModeManager_1 = require("../../../Core/Performance/LoadMode/LoadModeManager"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    GlobalData_1 = require("../../GlobalData"),
    SimpleLevelSequenceActor_1 = require("../../LevelGamePlay/StaticScene/SimpleLevelSequenceActor"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    RenderModuleController_1 = require("../../Render/Manager/RenderModuleController"),
    RefCompDefine_1 = require("../SceneItem/RefCompController/RefCompDefine"),
    DEFAULT_WAIT_DATALAYER_STREAMING_RADIUS = ResourceSystem_1.STREAMING_SOURCE_RADIUS / 2;
class DataLayersTransitionTask {
    constructor() {
        this.BOe = 0, this.MatDataForActivating = void 0, this.MatPathForActivating = void 0, this.MatDataForActivatingLoaded = !1, this.MatDataForDeactivating = void 0, this.MatPathForDeactivating = void 0, this.MatDataForDeactivatingLoaded = !1, this.SeqData = void 0, this.SeqPath = void 0, this.SeqDataLoaded = !1, this.SeqMarkBeforeModifyMat = void 0, this.ToActivateDataLayerLabels = void 0, this.ToDeactivateDataLayerLabels = void 0, this.ShouldWaitDataLayersActivateFinish = !1, this.WaitDataLayerStreamingRadius = DEFAULT_WAIT_DATALAYER_STREAMING_RADIUS, this.MaxTimeForWaitDataLayerActivateFinish = 0, this.ShouldModifyBudgetDuringWaitDataLayerActivateFinish = !0, this.TaskFinishCallback = void 0, this.Anf = void 0, this.s3f = void 0, this.a3f = void 0, this.h3f = void 0, this.l3f = void 0, this.q6f = !1, this.xhf = void 0, this.tqf = 0, this.iqf = () => {
            switch (this.tqf++, this.tqf) {
                case 1:
                    this.rqf(this.iqf);
                    break;
                case 2:
                    this.oqf(this.iqf);
                    break;
                case 3:
                    this.nqf(this.iqf);
                    break;
                case 4:
                    this.sqf(this.iqf);
                    break;
                case 5:
                    this.aqf(this.iqf);
                    break;
                case 6:
                    this.hqf(this.iqf);
                    break;
                case 7:
                    this.StopTask(!0)
            }
        }, this.vrl = void 0, this.hyg = void 0, this.BOe = ++DataLayersTransitionTask.O6f
    }
    Bhf() {
        return this.xhf?.IsValid() || (this.xhf = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroSceneModifierSubsystem.StaticClass()), this.xhf?.IsValid()) || (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39, "[DataLayersTransitionTask] 获取KuroSceneModifierSubsystem失败", ["TaskId", this.BOe]), this.xhf = void 0), this.xhf
    }
    StartTask() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 39, "[DataLayersTransitionTask] DataLayer过渡开始", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels]), this.ToActivateDataLayerLabels || this.ToDeactivateDataLayerLabels ? (this.MatDataForActivatingLoaded || (this.MatPathForActivating?.length ? ResourceSystem_1.ResourceSystem.LoadAsync(this.MatPathForActivating, UE.KuroSceneMatModifyDataAsset, t => {
            this.MatDataForActivatingLoaded = !0, this.MatDataForActivating = t, this.khf()
        }) : this.MatDataForActivatingLoaded = !0), this.MatDataForDeactivatingLoaded || (this.MatPathForDeactivating?.length ? ResourceSystem_1.ResourceSystem.LoadAsync(this.MatPathForDeactivating, UE.KuroSceneMatModifyDataAsset, t => {
            this.MatDataForDeactivatingLoaded = !0, this.MatDataForDeactivating = t, this.khf()
        }) : this.MatDataForDeactivatingLoaded = !0), this.SeqDataLoaded || (this.SeqPath?.length ? ResourceSystem_1.ResourceSystem.LoadAsync(this.SeqPath, UE.LevelSequence, t => {
            this.SeqDataLoaded = !0, this.SeqData = t, this.khf()
        }) : this.SeqDataLoaded = !0), this.khf()) : this.StopTask(!0)
    }
    _3f(t, a) {
        for (const i of t) {
            var e = (0, puerts_1.$ref)(void 0),
                e = (UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldPartitionDataLayerNameByLabel(GlobalData_1.GlobalData.World, i, e), (0, puerts_1.$unref)(e));
            e && a.add(e)
        }
    }
    u3f(t, a) {
        a.Empty();
        for (const e of t) a.Add(e)
    }
    Ohf(t, a) {
        for (const i of t) {
            var e = i.toString();
            RenderModuleController_1.RenderModuleController.IsWorldPartitionDataLayerEnable(e) !== a && RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(e, a, !1)
        }
    }
    khf() {
        this.MatDataForActivatingLoaded && this.MatDataForDeactivatingLoaded && this.SeqDataLoaded && (this.q6f || this.vKi())
    }
    vKi() {
        this.q6f = !0, this.ToActivateDataLayerLabels && (this.s3f = new Set, this._3f(this.ToActivateDataLayerLabels, this.s3f), this.h3f = UE.NewSet(UE.BuiltinName), this.u3f(this.s3f, this.h3f)), this.ToDeactivateDataLayerLabels && (this.a3f = new Set, this._3f(this.ToDeactivateDataLayerLabels, this.a3f), this.l3f = UE.NewSet(UE.BuiltinName), this.u3f(this.a3f, this.l3f)), this.ToActivateDataLayerLabels?.size || this.ToDeactivateDataLayerLabels?.size ? (this.Ghf(), this.iqf()) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] 没有实际需要操作的DataLayer", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels]), this.StopTask(!0))
    }
    Ghf() {
        this.s3f?.size && this.a3f?.size && this.MatDataForActivating && this.MatDataForDeactivating && this.SeqData && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 39, "[DataLayersTransitionTask] 同时控制DataLayer显示的过渡和DataLayer隐藏的过渡，可能导致表现问题", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels]), (this.s3f?.size && this.MatDataForActivating || this.a3f?.size && this.MatDataForDeactivating) && !this.SeqData && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 39, "[DataLayersTransitionTask] 要处理的DataLayer和过渡材质DA, 但是没有过渡Seq, 可能导致表现问题", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels])
    }
    rqf(t) {
        if ((Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartPlaySeqToBeforeModifyMatMark", ["TaskId", this.BOe], ["SeqData", this.SeqData ? UE.KismetSystemLibrary.GetPathName(this.SeqData) : void 0], ["SeqMarkBeforeModifyMat", this.SeqMarkBeforeModifyMat]), this.SeqData?.IsValid() && ModelManager_1.ModelManager.GameModeModel && ModelManager_1.ModelManager.TeleportModel && !ModelManager_1.ModelManager.TeleportModel.IsTeleport && !ModelManager_1.ModelManager.GameModeModel.Loading) && (this.Anf || (this.Anf = new SimpleLevelSequenceActor_1.default(this.SeqData)), this.SeqMarkBeforeModifyMat?.length)) return this.Anf.AddOnPauseCallback(() => {
            this.Anf?.ClearOnPausedCallback(), TimerSystem_1.TimerSystem.Next(() => {
                t()
            })
        }), void this.Anf.PlayToMark(this.SeqMarkBeforeModifyMat, void 0, void 0, new RefCompDefine_1.PlayRateStruct, !1);
        t()
    }
    oqf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartModifyMat", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels], ["MatDataForActivating", UE.KismetSystemLibrary.GetPathName(this.MatDataForActivating)], ["MatDataForDeactivating", UE.KismetSystemLibrary.GetPathName(this.MatDataForDeactivating)]), this.MatDataForActivating?.IsValid() && this.Bhf()?.ModifyMaterialsByDataLayer(this.h3f, this.MatDataForActivating, !1), this.MatDataForDeactivating?.IsValid() && this.Bhf()?.ModifyMaterialsByDataLayer(this.l3f, this.MatDataForDeactivating, !0), t()
    }
    nqf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartLoadDataLayer", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToActivateDataLayerNames", this.s3f]), this.ToActivateDataLayerLabels?.size && this.s3f?.size ? (this.Ohf(this.ToActivateDataLayerLabels, !0), this.lyg(t)) : t()
    }
    lyg(t) {
        if (this._yg(), this.ShouldWaitDataLayersActivateFinish && ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition && this.s3f?.size) {
            const e = ModelManager_1.ModelManager.GameModeModel?.StreamingSource?.GetComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass());
            if (e) {
                const i = UE.NewArray(UE.BuiltinName),
                    s = (this.u3f(this.s3f, i), this.ShouldModifyBudgetDuringWaitDataLayerActivateFinish && LoadModeManager_1.LoadModeManager.SetLoadModeByReason("InGameLoading", "DataLayerTransition"), () => {
                        this.ShouldModifyBudgetDuringWaitDataLayerActivateFinish && LoadModeManager_1.LoadModeManager.ResetLoadModeByReason("DataLayerTransition"), this._yg(), t()
                    });
                var a;
                this.vrl = TimerSystem_1.TimerSystem.Forever(() => {
                    e.IsStreamingCompletedForLayers(i, !1, this.WaitDataLayerStreamingRadius, !1, void 0, !1) && s()
                }, 100), this.vrl ? (a = this.MaxTimeForWaitDataLayerActivateFinish * CommonDefine_1.MILLIONSECOND_PER_SECOND) <= 0 ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 39, "[DataLayersTransitionTask] 等待DataLayer加载的超时时间≤0，视作永不超时", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["WaitDataLayerStreamingMaxTime", this.MaxTimeForWaitDataLayerActivateFinish]) : a < TimerSystem_1.MIN_TIME ? (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39, "[DataLayersTransitionTask] 等待DataLayer加载的超时时间不≤0但又过短，强行结束", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["WaitDataLayerStreamingMaxTime", this.MaxTimeForWaitDataLayerActivateFinish]), s()) : (this.hyg = TimerSystem_1.TimerSystem.Delay(() => {
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 39, "[DataLayersTransitionTask] 等待DataLayer加载超时，强行结束", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["WaitDataLayerStreamingMaxTime", this.MaxTimeForWaitDataLayerActivateFinish]), s()
                }, a), this.hyg || (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39, "[DataLayersTransitionTask] 设置等待DataLayer加载超时的延迟计时器时出错，强行结束", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels]), s())) : (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39, "[DataLayersTransitionTask] 设置等待DataLayer加载的轮询计时器时出错", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels]), s())
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39, "[DataLayersTransitionTask] 未找到StreamingSourceComponent", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels]), t()
        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 39, "[DataLayersTransitionTask] 无需等待DataLayer加载", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels]), t()
    }
    _yg() {
        this.vrl && TimerSystem_1.TimerSystem.Has(this.vrl) && TimerSystem_1.TimerSystem.Remove(this.vrl), this.vrl = void 0, this.hyg && TimerSystem_1.TimerSystem.Has(this.hyg) && TimerSystem_1.TimerSystem.Remove(this.hyg), this.hyg = void 0
    }
    aqf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartUnloadDataLayer", ["TaskId", this.BOe], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels]), this.ToDeactivateDataLayerLabels?.size && this.Ohf(this.ToDeactivateDataLayerLabels, !1), t()
    }
    hqf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartResetMat", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToActivateDataLayerNames", this.s3f]), this.Bhf()?.ResetMaterialsByDataLayer(this.h3f), this.Bhf()?.ResetMaterialsByDataLayer(this.l3f), t()
    }
    sqf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartPlaySeqToEnd", ["TaskId", this.BOe], ["SeqData", this.SeqData]), this.SeqData?.IsValid() && ModelManager_1.ModelManager.GameModeModel && ModelManager_1.ModelManager.TeleportModel && !ModelManager_1.ModelManager.TeleportModel.IsTeleport && !ModelManager_1.ModelManager.GameModeModel.Loading ? (this.Anf || (this.Anf = new SimpleLevelSequenceActor_1.default(this.SeqData)), this.Anf.AddOnStopCallback(() => {
            this.Anf?.ClearOnStopCallback(), TimerSystem_1.TimerSystem.Next(() => {
                t()
            })
        }), this.Anf.PlayLoop(!1, 0, void 0, void 0, new RefCompDefine_1.PlayRateStruct)) : t()
    }
    StopTask(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 39, "[DataLayersTransitionTask] DataLayer过渡结束", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels]), this.Anf?.Clear(), this.Anf = void 0, this.TaskFinishCallback?.(this, t)
    }
}(exports.DataLayersTransitionTask = DataLayersTransitionTask).O6f = 0;
//# sourceMappingURL=DataLayerTransitionTask.js.map