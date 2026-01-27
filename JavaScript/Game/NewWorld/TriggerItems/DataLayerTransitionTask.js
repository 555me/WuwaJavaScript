"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DataLayersTransitionTask = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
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
        this.BOe = 0, this.MatDataForActivating = void 0, this.MatPathForActivating = void 0, this.MatDataForActivatingLoaded = !1, this.MatDataForDeactivating = void 0, this.MatPathForDeactivating = void 0, this.MatDataForDeactivatingLoaded = !1, this.SeqData = void 0, this.SeqPath = void 0, this.SeqDataLoaded = !1, this.SeqMarkBeforeModifyMat = void 0, this.ToActivateDataLayerLabels = void 0, this.ToDeactivateDataLayerLabels = void 0, this.ShouldWaitDataLayersActivateFinish = !1, this.WaitDataLayerStreamingRadius = DEFAULT_WAIT_DATALAYER_STREAMING_RADIUS, this.MaxTimeForWaitDataLayerActivateFinish = 0, this.ShouldModifyBudgetDuringWaitDataLayerActivateFinish = !0, this.TaskFinishCallback = void 0, this.srf = void 0, this.mkf = void 0, this.fkf = void 0, this.gkf = void 0, this.Ckf = void 0, this.MGf = !1, this.esf = void 0, this.MAf = 0, this.EAf = () => {
            switch (this.MAf++, this.MAf) {
                case 1:
                    this.IAf(this.EAf);
                    break;
                case 2:
                    this.TAf(this.EAf);
                    break;
                case 3:
                    this.bAf(this.EAf);
                    break;
                case 4:
                    this.RAf(this.EAf);
                    break;
                case 6:
                    this.LAf(this.EAf);
                    break;
                case 5:
                    this.wAf(this.EAf);
                    break;
                case 7:
                    this.StopTask(!0)
            }
        }, this.vrl = void 0, this.gZf = void 0, this.BOe = ++DataLayersTransitionTask.EGf
    }
    tsf() {
        return this.esf?.IsValid() || (this.esf = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroSceneModifierSubsystem.StaticClass()), this.esf?.IsValid()) || (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39, "[DataLayersTransitionTask] 获取KuroSceneModifierSubsystem失败", ["TaskId", this.BOe]), this.esf = void 0), this.esf
    }
    StartTask() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 39, "[DataLayersTransitionTask] DataLayer过渡开始", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels]), this.ToActivateDataLayerLabels || this.ToDeactivateDataLayerLabels ? (this.MatDataForActivatingLoaded || (this.MatPathForActivating?.length ? ResourceSystem_1.ResourceSystem.LoadAsync(this.MatPathForActivating, UE.KuroSceneMatModifyDataAsset, t => {
            this.MatDataForActivatingLoaded = !0, this.MatDataForActivating = t, this.isf()
        }) : this.MatDataForActivatingLoaded = !0), this.MatDataForDeactivatingLoaded || (this.MatPathForDeactivating?.length ? ResourceSystem_1.ResourceSystem.LoadAsync(this.MatPathForDeactivating, UE.KuroSceneMatModifyDataAsset, t => {
            this.MatDataForDeactivatingLoaded = !0, this.MatDataForDeactivating = t, this.isf()
        }) : this.MatDataForDeactivatingLoaded = !0), this.SeqDataLoaded || (this.SeqPath?.length ? ResourceSystem_1.ResourceSystem.LoadAsync(this.SeqPath, UE.LevelSequence, t => {
            this.SeqDataLoaded = !0, this.SeqData = t, this.isf()
        }) : this.SeqDataLoaded = !0), this.isf()) : this.StopTask(!0)
    }
    pkf(t, a) {
        for (const e of t) {
            var i = (0, puerts_1.$ref)(void 0),
                i = (UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldPartitionDataLayerNameByLabel(GlobalData_1.GlobalData.World, e, i), (0, puerts_1.$unref)(i));
            i && a.add(i)
        }
    }
    vkf(t, a) {
        a.Empty();
        for (const i of t) a.Add(i)
    }
    osf(t, a) {
        for (const e of t) {
            var i = e.toString();
            RenderModuleController_1.RenderModuleController.IsWorldPartitionDataLayerEnable(i) !== a && RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(i, a, !0)
        }
    }
    isf() {
        this.MatDataForActivatingLoaded && this.MatDataForDeactivatingLoaded && this.SeqDataLoaded && (this.MGf || this.vKi())
    }
    vKi() {
        this.MGf = !0, this.ToActivateDataLayerLabels && (this.mkf = new Set, this.pkf(this.ToActivateDataLayerLabels, this.mkf), this.gkf = UE.NewSet(UE.BuiltinName), this.vkf(this.mkf, this.gkf)), this.ToDeactivateDataLayerLabels && (this.fkf = new Set, this.pkf(this.ToDeactivateDataLayerLabels, this.fkf), this.Ckf = UE.NewSet(UE.BuiltinName), this.vkf(this.fkf, this.Ckf)), this.ToActivateDataLayerLabels?.size || this.ToDeactivateDataLayerLabels?.size ? (this.nsf(), this.EAf()) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] 没有实际需要操作的DataLayer", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels]), this.StopTask(!0))
    }
    nsf() {
        this.mkf?.size && this.fkf?.size && this.MatDataForActivating && this.MatDataForDeactivating && this.SeqData && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 39, "[DataLayersTransitionTask] 同时控制DataLayer显示的过渡和DataLayer隐藏的过渡，可能导致表现问题", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels]), (this.mkf?.size && this.MatDataForActivating || this.fkf?.size && this.MatDataForDeactivating) && !this.SeqData && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 39, "[DataLayersTransitionTask] 要处理的DataLayer和过渡材质DA, 但是没有过渡Seq, 可能导致表现问题", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels])
    }
    IAf(t) {
        if ((Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartPlaySeqToBeforeModifyMatMark", ["TaskId", this.BOe], ["SeqData", this.SeqData ? UE.KismetSystemLibrary.GetPathName(this.SeqData) : void 0], ["SeqMarkBeforeModifyMat", this.SeqMarkBeforeModifyMat]), this.SeqData?.IsValid() && ModelManager_1.ModelManager.GameModeModel && ModelManager_1.ModelManager.TeleportModel && !ModelManager_1.ModelManager.TeleportModel.IsTeleport && !ModelManager_1.ModelManager.GameModeModel.Loading) && (this.srf || (this.srf = new SimpleLevelSequenceActor_1.default(this.SeqData)), this.SeqMarkBeforeModifyMat?.length)) return this.srf.AddOnPauseCallback(() => {
            this.srf?.ClearOnPausedCallback(), TimerSystem_1.TimerSystem.Next(() => {
                t()
            })
        }), void this.srf.PlayToMark(this.SeqMarkBeforeModifyMat, void 0, void 0, new RefCompDefine_1.PlayRateStruct, !1);
        t()
    }
    TAf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartModifyMat", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels], ["MatDataForActivating", UE.KismetSystemLibrary.GetPathName(this.MatDataForActivating)], ["MatDataForDeactivating", UE.KismetSystemLibrary.GetPathName(this.MatDataForDeactivating)]), this.MatDataForActivating?.IsValid() && this.tsf()?.ModifyMaterialsByDataLayer(this.gkf, this.MatDataForActivating, !1), this.MatDataForDeactivating?.IsValid() && this.tsf()?.ModifyMaterialsByDataLayer(this.Ckf, this.MatDataForDeactivating, !0), t()
    }
    bAf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartLoadDataLayer", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToActivateDataLayerNames", this.mkf]), this.ToActivateDataLayerLabels?.size && this.mkf?.size ? (this.osf(this.ToActivateDataLayerLabels, !0), this.CZf(t)) : t()
    }
    CZf(t) {
        if (this.pZf(), this.ShouldWaitDataLayersActivateFinish && ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition && this.mkf?.size) {
            const i = ModelManager_1.ModelManager.GameModeModel?.StreamingSource?.GetComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass());
            if (i) {
                const e = UE.NewArray(UE.BuiltinName),
                    s = (this.vkf(this.mkf, e), this.ShouldModifyBudgetDuringWaitDataLayerActivateFinish && ResourceSystem_1.ResourceSystem.SetLoadModeInDataLayerTransition(GlobalData_1.GlobalData.World, !0), () => {
                        this.ShouldModifyBudgetDuringWaitDataLayerActivateFinish && ResourceSystem_1.ResourceSystem.SetLoadModeInDataLayerTransition(GlobalData_1.GlobalData.World, !1), this.pZf(), t()
                    });
                var a;
                this.vrl = TimerSystem_1.TimerSystem.Forever(() => {
                    i.IsStreamingCompletedForLayers(e, !1, this.WaitDataLayerStreamingRadius, !1, void 0, !1) && s()
                }, 100), this.vrl ? (a = this.MaxTimeForWaitDataLayerActivateFinish * CommonDefine_1.MILLIONSECOND_PER_SECOND) <= 0 ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 39, "[DataLayersTransitionTask] 等待DataLayer加载的超时时间≤0，视作永不超时", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["WaitDataLayerStreamingMaxTime", this.MaxTimeForWaitDataLayerActivateFinish]) : a < TimerSystem_1.MIN_TIME ? (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39, "[DataLayersTransitionTask] 等待DataLayer加载的超时时间不≤0但又过短，强行结束", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["WaitDataLayerStreamingMaxTime", this.MaxTimeForWaitDataLayerActivateFinish]), s()) : (this.gZf = TimerSystem_1.TimerSystem.Delay(() => {
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 39, "[DataLayersTransitionTask] 等待DataLayer加载超时，强行结束", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["WaitDataLayerStreamingMaxTime", this.MaxTimeForWaitDataLayerActivateFinish]), s()
                }, a), this.gZf || (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39, "[DataLayersTransitionTask] 设置等待DataLayer加载超时的延迟计时器时出错，强行结束", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels]), s())) : (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39, "[DataLayersTransitionTask] 设置等待DataLayer加载的轮询计时器时出错", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels]), s())
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 39, "[DataLayersTransitionTask] 未找到StreamingSourceComponent", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels]), t()
        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 39, "[DataLayersTransitionTask] 无需等待DataLayer加载", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels]), t()
    }
    pZf() {
        this.vrl && TimerSystem_1.TimerSystem.Has(this.vrl) && TimerSystem_1.TimerSystem.Remove(this.vrl), this.vrl = void 0, this.gZf && TimerSystem_1.TimerSystem.Has(this.gZf) && TimerSystem_1.TimerSystem.Remove(this.gZf), this.gZf = void 0
    }
    LAf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartUnloadDataLayer", ["TaskId", this.BOe], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels]), this.ToDeactivateDataLayerLabels?.size && this.osf(this.ToDeactivateDataLayerLabels, !1), t()
    }
    wAf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartResetMat", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToActivateDataLayerNames", this.mkf]), this.tsf()?.ResetMaterialsByDataLayer(this.gkf), this.tsf()?.ResetMaterialsByDataLayer(this.Ckf), t()
    }
    RAf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 39, "[DataLayersTransitionTask] TransitionPartPlaySeqToEnd", ["TaskId", this.BOe], ["SeqData", this.SeqData]), this.SeqData?.IsValid() && ModelManager_1.ModelManager.GameModeModel && ModelManager_1.ModelManager.TeleportModel && !ModelManager_1.ModelManager.TeleportModel.IsTeleport && !ModelManager_1.ModelManager.GameModeModel.Loading ? (this.srf || (this.srf = new SimpleLevelSequenceActor_1.default(this.SeqData)), this.srf.AddOnStopCallback(() => {
            this.srf?.ClearOnStopCallback(), TimerSystem_1.TimerSystem.Next(() => {
                t()
            })
        }), this.srf.PlayLoop(!1, 0, void 0, void 0, new RefCompDefine_1.PlayRateStruct)) : t()
    }
    StopTask(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 39, "[DataLayersTransitionTask] DataLayer过渡结束", ["TaskId", this.BOe], ["ToActivateDataLayerLabels", this.ToActivateDataLayerLabels], ["ToDeactivateDataLayerLabels", this.ToDeactivateDataLayerLabels]), this.srf?.Clear(), this.srf = void 0, this.TaskFinishCallback?.(this, t)
    }
}(exports.DataLayersTransitionTask = DataLayersTransitionTask).EGf = 0;
//# sourceMappingURL=DataLayerTransitionTask.js.map