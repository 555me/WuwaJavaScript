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
        this.BOe = 0, this.MatDataForActivating = void 0, this.MatPathForActivating = void 0, this.MatDataForActivatingLoaded = !1, this.MatDataForDeactivating = void 0, this.MatPathForDeactivating = void 0, this.MatDataForDeactivatingLoaded = !1, this.SeqData = void 0, this.SeqPath = void 0, this.SeqDataLoaded = !1, this.SeqMarkBeforeModifyMat = void 0, this.ToActivateDataLayerLabels = void 0, this.ToDeactivateDataLayerLabels = void 0, this.ShouldWaitDataLayersActivateFinish = !1, this.WaitDataLayerStreamingRadius = DEFAULT_WAIT_DATALAYER_STREAMING_RADIUS, this.MaxTimeForWaitDataLayerActivateFinish = 0, this.ShouldModifyBudgetDuringWaitDataLayerActivateFinish = !0, this.TaskFinishCallback = void 0, this.Tnf = void 0, this.n3f = void 0, this.s3f = void 0, this.a3f = void 0, this.h3f = void 0, this.k6f = !1, this.vhf = void 0, this.eqf = 0, this.tqf = () => {
            switch (this.eqf++, this.eqf) {
                case 1:
                    this.iqf(this.tqf);
                    break;
                case 2:
                    this.rqf(this.tqf);
                    break;
                case 3:
                    this.oqf(this.tqf);
                    break;
                case 4:
                    this.nqf(this.tqf);
                    break;
                case 5:
                    this.sqf(this.tqf);
                    break;
                case 6:
                    this.aqf(this.tqf);
                    break;
                case 7:
                    this.StopTask(!0)
            }
        }, this.vrl = void 0, this.ayg = void 0, this.BOe = ++DataLayersTransitionTask.q6f
    }
    yhf() {
        return this.vhf?.IsValid() || (this.vhf = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroSceneModifierSubsystem.StaticClass()), this.vhf?.IsValid()) || (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39, "[DataLayersTransitionTask] 获取KuroSceneModifierSubsystem失败", ["TaskId", this.BOe]), this.vhf = void 0), this.vhf
    }
    StartTask() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 39, "[DataLayersTransitionTask] DataLayer过渡开始", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels]), this.ToActivateDataLayerLabels || this.ToDeactivateDataLayerLabels ? (this.MatDataForActivatingLoaded || (this.MatPathForActivating?.length ? ResourceSystem_1.ResourceSystem.LoadAsync(this.MatPathForActivating, UE.KuroSceneMatModifyDataAsset, t => {
            this.MatDataForActivatingLoaded = !0, this.MatDataForActivating = t, this.Shf()
        }) : this.MatDataForActivatingLoaded = !0), this.MatDataForDeactivatingLoaded || (this.MatPathForDeactivating?.length ? ResourceSystem_1.ResourceSystem.LoadAsync(this.MatPathForDeactivating, UE.KuroSceneMatModifyDataAsset, t => {
            this.MatDataForDeactivatingLoaded = !0, this.MatDataForDeactivating = t, this.Shf()
        }) : this.MatDataForDeactivatingLoaded = !0), this.SeqDataLoaded || (this.SeqPath?.length ? ResourceSystem_1.ResourceSystem.LoadAsync(this.SeqPath, UE.LevelSequence, t => {
            this.SeqDataLoaded = !0, this.SeqData = t, this.Shf()
        }) : this.SeqDataLoaded = !0), this.Shf()) : this.StopTask(!0)
    }
    l3f(t, a) {
        for (const i of t) {
            var e = (0, puerts_1.$ref)(void 0),
                e = (UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldPartitionDataLayerNameByLabel(GlobalData_1.GlobalData.World, i, e), (0, puerts_1.$unref)(e));
            e && a.add(e)
        }
    }
    _3f(t, a) {
        a.Empty();
        for (const e of t) a.Add(e)
    }
    Ehf(t, a) {
        for (const i of t) {
            var e = i.toString();
            RenderModuleController_1.RenderModuleController.IsWorldPartitionDataLayerEnable(e) !== a && RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(e, a, !1)
        }
    }
    Shf() {
        this.MatDataForActivatingLoaded && this.MatDataForDeactivatingLoaded && this.SeqDataLoaded && (this.k6f || this.vKi())
    }
    vKi() {
        this.k6f = !0, this.ToActivateDataLayerLabels && (this.n3f = new Set, this.l3f(this.ToActivateDataLayerLabels, this.n3f), this.a3f = UE.NewSet(UE.BuiltinName), this._3f(this.n3f, this.a3f)), this.ToDeactivateDataLayerLabels && (this.s3f = new Set, this.l3f(this.ToDeactivateDataLayerLabels, this.s3f), this.h3f = UE.NewSet(UE.BuiltinName), this._3f(this.s3f, this.h3f)), this.ToActivateDataLayerLabels?.size || this.ToDeactivateDataLayerLabels?.size ? (this.Ihf(), this.tqf()) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] 没有实际需要操作的DataLayer", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels]), this.StopTask(!0))
    }
    Ihf() {
        this.n3f?.size && this.s3f?.size && this.MatDataForActivating && this.MatDataForDeactivating && this.SeqData && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 39, "[DataLayersTransitionTask] 同时控制DataLayer显示的过渡和DataLayer隐藏的过渡，可能导致表现问题", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels]), (this.n3f?.size && this.MatDataForActivating || this.s3f?.size && this.MatDataForDeactivating) && !this.SeqData && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 39, "[DataLayersTransitionTask] 要处理的DataLayer和过渡材质DA, 但是没有过渡Seq, 可能导致表现问题", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels])
    }
    iqf(t) {
        if ((Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartPlaySeqToBeforeModifyMatMark", ["TaskId", this.BOe], ["SeqData", this.SeqData ? UE.KismetSystemLibrary.GetPathName(this.SeqData) : void 0], ["SeqMarkBeforeModifyMat", this.SeqMarkBeforeModifyMat]), this.SeqData?.IsValid() && ModelManager_1.ModelManager.GameModeModel && ModelManager_1.ModelManager.TeleportModel && !ModelManager_1.ModelManager.TeleportModel.IsTeleport && !ModelManager_1.ModelManager.GameModeModel.Loading) && (this.Tnf || (this.Tnf = new SimpleLevelSequenceActor_1.default(this.SeqData)), this.SeqMarkBeforeModifyMat?.length)) return this.Tnf.AddOnPauseCallback(() => {
            this.Tnf?.ClearOnPausedCallback(), TimerSystem_1.TimerSystem.Next(() => {
                t()
            })
        }), void this.Tnf.PlayToMark(this.SeqMarkBeforeModifyMat, void 0, void 0, new RefCompDefine_1.PlayRateStruct, !1);
        t()
    }
    rqf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartModifyMat", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels], ["MatDataForActivating", UE.KismetSystemLibrary.GetPathName(this.MatDataForActivating)], ["MatDataForDeactivating", UE.KismetSystemLibrary.GetPathName(this.MatDataForDeactivating)]), this.MatDataForActivating?.IsValid() && this.yhf()?.ModifyMaterialsByDataLayer(this.a3f, this.MatDataForActivating, !1), this.MatDataForDeactivating?.IsValid() && this.yhf()?.ModifyMaterialsByDataLayer(this.h3f, this.MatDataForDeactivating, !0), t()
    }
    oqf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartLoadDataLayer", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToActivateDataLayerNames", this.n3f]), this.ToActivateDataLayerLabels?.size && this.n3f?.size ? (this.Ehf(this.ToActivateDataLayerLabels, !0), this.hyg(t)) : t()
    }
    hyg(t) {
        if (this.lyg(), this.ShouldWaitDataLayersActivateFinish && ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition && this.n3f?.size) {
            const e = ModelManager_1.ModelManager.GameModeModel?.StreamingSource?.GetComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass());
            if (e) {
                const i = UE.NewArray(UE.BuiltinName),
                    s = (this._3f(this.n3f, i), this.ShouldModifyBudgetDuringWaitDataLayerActivateFinish && LoadModeManager_1.LoadModeManager.SetLoadModeByReason("InGameLoading", "DataLayerTransition"), () => {
                        this.ShouldModifyBudgetDuringWaitDataLayerActivateFinish && LoadModeManager_1.LoadModeManager.ResetLoadModeByReason("DataLayerTransition"), this.lyg(), t()
                    });
                var a;
                this.vrl = TimerSystem_1.TimerSystem.Forever(() => {
                    e.IsStreamingCompletedForLayers(i, !1, this.WaitDataLayerStreamingRadius, !1, void 0, !1) && s()
                }, 100), this.vrl ? (a = this.MaxTimeForWaitDataLayerActivateFinish * CommonDefine_1.MILLIONSECOND_PER_SECOND) <= 0 ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 39, "[DataLayersTransitionTask] 等待DataLayer加载的超时时间≤0，视作永不超时", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["WaitDataLayerStreamingMaxTime", this.MaxTimeForWaitDataLayerActivateFinish]) : a < TimerSystem_1.MIN_TIME ? (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39, "[DataLayersTransitionTask] 等待DataLayer加载的超时时间不≤0但又过短，强行结束", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["WaitDataLayerStreamingMaxTime", this.MaxTimeForWaitDataLayerActivateFinish]), s()) : (this.ayg = TimerSystem_1.TimerSystem.Delay(() => {
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 39, "[DataLayersTransitionTask] 等待DataLayer加载超时，强行结束", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["WaitDataLayerStreamingMaxTime", this.MaxTimeForWaitDataLayerActivateFinish]), s()
                }, a), this.ayg || (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39, "[DataLayersTransitionTask] 设置等待DataLayer加载超时的延迟计时器时出错，强行结束", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels]), s())) : (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39, "[DataLayersTransitionTask] 设置等待DataLayer加载的轮询计时器时出错", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels]), s())
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39, "[DataLayersTransitionTask] 未找到StreamingSourceComponent", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels]), t()
        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 39, "[DataLayersTransitionTask] 无需等待DataLayer加载", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels]), t()
    }
    lyg() {
        this.vrl && TimerSystem_1.TimerSystem.Has(this.vrl) && TimerSystem_1.TimerSystem.Remove(this.vrl), this.vrl = void 0, this.ayg && TimerSystem_1.TimerSystem.Has(this.ayg) && TimerSystem_1.TimerSystem.Remove(this.ayg), this.ayg = void 0
    }
    sqf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartUnloadDataLayer", ["TaskId", this.BOe], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels]), this.ToDeactivateDataLayerLabels?.size && this.Ehf(this.ToDeactivateDataLayerLabels, !1), t()
    }
    aqf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartResetMat", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToActivateDataLayerNames", this.n3f]), this.yhf()?.ResetMaterialsByDataLayer(this.a3f), this.yhf()?.ResetMaterialsByDataLayer(this.h3f), t()
    }
    nqf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartPlaySeqToEnd", ["TaskId", this.BOe], ["SeqData", this.SeqData]), this.SeqData?.IsValid() && ModelManager_1.ModelManager.GameModeModel && ModelManager_1.ModelManager.TeleportModel && !ModelManager_1.ModelManager.TeleportModel.IsTeleport && !ModelManager_1.ModelManager.GameModeModel.Loading ? (this.Tnf || (this.Tnf = new SimpleLevelSequenceActor_1.default(this.SeqData)), this.Tnf.AddOnStopCallback(() => {
            this.Tnf?.ClearOnStopCallback(), TimerSystem_1.TimerSystem.Next(() => {
                t()
            })
        }), this.Tnf.PlayLoop(!1, 0, void 0, void 0, new RefCompDefine_1.PlayRateStruct)) : t()
    }
    StopTask(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 39, "[DataLayersTransitionTask] DataLayer过渡结束", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels]), this.Tnf?.Clear(), this.Tnf = void 0, this.TaskFinishCallback?.(this, t)
    }
}(exports.DataLayersTransitionTask = DataLayersTransitionTask).q6f = 0;
//# sourceMappingURL=DataLayerTransitionTask.js.map