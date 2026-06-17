"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Queue_1 = require("../../../Core/Container/Queue"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    DataLayerTransitionTask_1 = require("./DataLayerTransitionTask"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder");
class TsDataLayerTransitionTrigger extends UE.Actor {
    constructor() {
        super(...arguments), this.FunctionEnable = !0, this.TriggerState = !1, this
            .UseTransitionWhenTeleport = !1, this.Volume = void 0, this.DatalayerStateMap = UE.NewMap(UE
                .BuiltinName, UE.BuiltinBool), this.MatForActivatingDataLayers = void 0, this
            .MatPathForActivatingDataLayers = void 0, this.MatForActivatingDataLayersLoadingHandle =
            ResourceSystem_1.ResourceSystem.InvalidId, this.MatForDeactivatingDataLayers = void 0, this
            .MatPathForDeactivatingDataLayers = void 0, this.MatForDeactivatingDataLayersLoadingHandle =
            ResourceSystem_1.ResourceSystem.InvalidId, this.SeqForSourceIn = void 0, this
            .SeqMarkBeforeModifyMatForSourceIn = "", this.SeqPathForSourceIn = void 0, this
            .SeqForSourceInLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId, this.SeqForSourceOut =
            void 0, this.SeqMarkBeforeModifyMatForSourceOut = "", this.SeqPathForSourceOut = void 0, this
            .SeqForSourceOutLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId, this
            .TransitionTaskQueue = new Queue_1.Queue, this.ExecutingTransitionTasks = new Set, this
            .OnVolumeEndPlayHandle = (t, s) => {
                this.Volume?.OnActorBeginOverlap.Remove(this.OnVolumeActorBeginOverlapHandle), this.Volume
                    ?.OnActorEndOverlap.Remove(this.OnVolumeActorEndOverlapHandle)
            }, this.OnVolumeActorBeginOverlapHandle = (t, s) => {
                s === ControllerHolder_1.ControllerHolder.RoleTriggerController.GetMyRoleTriggerOrUndefined() &&
                    (this.TriggerState = !0, this.OnTriggerStateChanged())
            }, this.OnVolumeActorEndOverlapHandle = (t, s) => {
                s === ControllerHolder_1.ControllerHolder.RoleTriggerController.GetMyRoleTriggerOrUndefined() &&
                    (this.TriggerState = !1, this.OnTriggerStateChanged())
            }, this.OnTransitionTaskFinish = t => {
                this.ExecutingTransitionTasks.delete(t), this.TryStartNextTask()
            }
    }
    Constructor() {
        this.MatPathForActivatingDataLayers = void 0, this.MatForActivatingDataLayersLoadingHandle =
            ResourceSystem_1.ResourceSystem.InvalidId, this.MatPathForDeactivatingDataLayers = void 0, this
            .MatForDeactivatingDataLayersLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId, this
            .SeqPathForSourceIn = void 0, this.SeqForSourceInLoadingHandle = ResourceSystem_1.ResourceSystem
            .InvalidId, this.SeqPathForSourceOut = void 0, this.SeqForSourceOutLoadingHandle = ResourceSystem_1
            .ResourceSystem.InvalidId, this.TransitionTaskQueue = new Queue_1.Queue, this
            .ExecutingTransitionTasks = new Set, this.OnVolumeEndPlayHandle = (t, s) => {
                this.Volume?.OnActorBeginOverlap.Remove(this.OnVolumeActorBeginOverlapHandle), this.Volume
                    ?.OnActorEndOverlap.Remove(this.OnVolumeActorEndOverlapHandle)
            }, this.OnVolumeActorBeginOverlapHandle = (t, s) => {
                s === ControllerHolder_1.ControllerHolder.RoleTriggerController.GetMyRoleTriggerOrUndefined() &&
                    (this.TriggerState = !0, this.OnTriggerStateChanged())
            }, this.OnVolumeActorEndOverlapHandle = (t, s) => {
                s === ControllerHolder_1.ControllerHolder.RoleTriggerController.GetMyRoleTriggerOrUndefined() &&
                    (this.TriggerState = !1, this.OnTriggerStateChanged())
            }, this.OnTransitionTaskFinish = t => {
                this.ExecutingTransitionTasks.delete(t), this.TryStartNextTask()
            }
    }
    SetMatForActivatingDataLayers(t) {
        this.MatForActivatingDataLayers = t, this.MatPathForActivatingDataLayers = void 0, this
            .MatForActivatingDataLayersLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId && (
                ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.MatForActivatingDataLayersLoadingHandle),
                this.MatForActivatingDataLayersLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId)
    }
    SetMatForActivatingDataLayersByPath(t) {
        if (this.MatForActivatingDataLayers = void 0, this.MatPathForActivatingDataLayers = t, this
            .MatForActivatingDataLayersLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId && (
                ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.MatForActivatingDataLayersLoadingHandle),
                this.MatForActivatingDataLayersLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId), t) {
            let s = !1;
            t = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.KuroSceneMatModifyDataAsset, t => {
                s = !0, this.MatForActivatingDataLayersLoadingHandle = ResourceSystem_1.ResourceSystem
                    .InvalidId, this.SetMatForActivatingDataLayers(t)
            });
            s || (this.MatForActivatingDataLayersLoadingHandle = t)
        }
    }
    WasMatForActivatingDataLayersSet() {
        return this.MatForActivatingDataLayersLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId ? !!
            this.MatPathForActivatingDataLayers?.length : !!this.MatForActivatingDataLayers?.IsValid()
    }
    SetMatForDeactivatingDataLayers(t) {
        this.MatForDeactivatingDataLayers = t, this.MatPathForDeactivatingDataLayers = void 0, this
            .MatForDeactivatingDataLayersLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId && (
                ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.MatForDeactivatingDataLayersLoadingHandle),
                this.MatForDeactivatingDataLayersLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId)
    }
    SetMatForDeactivatingDataLayersByPath(t) {
        if (this.MatForDeactivatingDataLayers = void 0, this.MatPathForDeactivatingDataLayers = t, this
            .MatForDeactivatingDataLayersLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId && (
                ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.MatForDeactivatingDataLayersLoadingHandle),
                this.MatForDeactivatingDataLayersLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId), t
            ) {
            let s = !1;
            t = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.KuroSceneMatModifyDataAsset, t => {
                s = !0, this.MatForDeactivatingDataLayersLoadingHandle = ResourceSystem_1.ResourceSystem
                    .InvalidId, this.SetMatForDeactivatingDataLayers(t)
            });
            s || (this.MatForDeactivatingDataLayersLoadingHandle = t)
        }
    }
    WasMatForDeactivatingDataLayersSet() {
        return this.MatForDeactivatingDataLayersLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId ? !!
            this.MatPathForDeactivatingDataLayers?.length : !!this.MatForDeactivatingDataLayers?.IsValid()
    }
    SetSeqForSourceIn(t, s) {
        this.SeqForSourceIn = t, this.SeqPathForSourceIn = void 0, this.SeqMarkBeforeModifyMatForSourceIn = s,
            this.SeqForSourceInLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1
                .ResourceSystem.CancelAsyncLoad(this.SeqForSourceInLoadingHandle), this
                .SeqForSourceInLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId)
    }
    SetSeqForSourceInByPath(t, e = "") {
        if (this.SeqForSourceIn = void 0, this.SeqPathForSourceIn = t, this.SeqMarkBeforeModifyMatForSourceIn =
            e, this.SeqForSourceInLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId && (
                ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.SeqForSourceInLoadingHandle), this
                .SeqForSourceInLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId), t) {
            let s = !1;
            t = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.LevelSequence, t => {
                s = !0, this.SeqForSourceInLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId,
                    this.SetSeqForSourceIn(t, e)
            });
            s || (this.SeqForSourceInLoadingHandle = t)
        }
    }
    WasSeqForSourceInSet() {
        return this.SeqForSourceInLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId ? !!this
            .SeqPathForSourceIn?.length : !!this.SeqForSourceIn?.IsValid()
    }
    SetSeqForSourceOut(t, s) {
        this.SeqForSourceOut = t, this.SeqPathForSourceOut = void 0, this.SeqMarkBeforeModifyMatForSourceOut =
            s, this.SeqForSourceOutLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId && (
                ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.SeqForSourceOutLoadingHandle), this
                .SeqForSourceOutLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId)
    }
    SetSeqForSourceOutByPath(t, e = "") {
        if (this.SeqForSourceOut = void 0, this.SeqPathForSourceOut = t, this
            .SeqMarkBeforeModifyMatForSourceOut = e, this.SeqForSourceOutLoadingHandle !== ResourceSystem_1
            .ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this
                    .SeqForSourceOutLoadingHandle), this.SeqForSourceOutLoadingHandle = ResourceSystem_1
                .ResourceSystem.InvalidId), t) {
            let s = !1;
            t = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.LevelSequence, t => {
                s = !0, this.SeqForSourceOutLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId,
                    this.SetSeqForSourceOut(t, e)
            });
            s || (this.SeqForSourceOutLoadingHandle = t)
        }
    }
    WasSeqForSourceOutSet() {
        return this.SeqForSourceOutLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId ? !!this
            .SeqPathForSourceOut?.length : !!this.SeqForSourceOut?.IsValid()
    }
    ReceiveBeginPlay() {
        var t = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(this);
        1 !== t && 3 !== t || this.InitVolume()
    }
    InitVolume() {
        this.Volume && (this.Volume?.OnActorBeginOverlap.Add(this.OnVolumeActorBeginOverlapHandle), this.Volume
            ?.OnActorEndOverlap.Add(this.OnVolumeActorEndOverlapHandle), this.Volume.OnEndPlay.Add(this
                .OnVolumeEndPlayHandle), this.Volume.IsOverlappingActor(ControllerHolder_1.ControllerHolder
                .RoleTriggerController.GetMyRoleTriggerOrUndefined())) && (this.TriggerState = !0, this
            .OnTriggerStateChanged())
    }
    OnTriggerStateChanged() {
        if (this.FunctionEnable) {
            var s, e, i = new Set,
                h = new Set;
            for (let t = 0; t <= this.DatalayerStateMap.GetMaxIndex(); t++) this.DatalayerStateMap.IsValidIndex(
                t) && (s = this.DatalayerStateMap.GetKey(t), e = this.DatalayerStateMap.Get(s), ((this
                    .TriggerState ? e : !e) ? i : h)
                .add(s));
            i.size && h.size && this.WasMatForActivatingDataLayersSet() && this
                .WasMatForDeactivatingDataLayersSet() && (this.TriggerState ? this.WasSeqForSourceInSet() : this
                    .WasSeqForSourceOutSet()) && Log_1.Log.CheckError() && Log_1.Log.Error("TriggerVolume", 39,
                    "[TsDataLayerTransitionTrigger] 暂时不支持同时控制DataLayer显示的过渡和DataLayer隐藏的过渡, 可能存在表现问题, 请检查配置", [
                        "Volume", UE.KismetSystemLibrary.GetPathName(this.Volume)
                    ], ["TriggerState", this.TriggerState]), (i.size && this
                .WasMatForActivatingDataLayersSet() || h.size && this.WasMatForDeactivatingDataLayersSet()) && !
                (this.TriggerState ? this.WasSeqForSourceInSet() : this.WasSeqForSourceOutSet()) && Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("TriggerVolume", 39,
                    "[TsDataLayerTransitionTrigger] 设置了过渡DA和DataLayer, 但是没有设置过渡Seq, 可能存在表现问题, 请检查配置", ["Volume",
                        UE.KismetSystemLibrary.GetPathName(this.Volume)
                    ], ["TriggerState", this.TriggerState]);
            var t = new DataLayerTransitionTask_1.DataLayersTransitionTask;
            t.ToActivateDataLayerLabels = i, t.ToDeactivateDataLayerLabels = h, !this
                .UseTransitionWhenTeleport && (ModelManager_1.ModelManager.TeleportModel?.IsTeleport ||
                    ModelManager_1.ModelManager.GameModeModel?.Loading) || (t.MatDataForActivating = this
                    .MatForActivatingDataLayers, t.MatPathForActivating = this.MatPathForActivatingDataLayers, t
                    .MatDataForActivatingLoaded = this.MatForActivatingDataLayersLoadingHandle ===
                    ResourceSystem_1.ResourceSystem.InvalidId, t.MatDataForDeactivating = this
                    .MatForDeactivatingDataLayers, t.MatPathForDeactivating = this
                    .MatPathForDeactivatingDataLayers, t.MatDataForDeactivatingLoaded = this
                    .MatForDeactivatingDataLayersLoadingHandle === ResourceSystem_1.ResourceSystem.InvalidId,
                    this.TriggerState ? (t.SeqData = this.SeqForSourceIn, t.SeqPath = this.SeqPathForSourceIn, t
                        .SeqDataLoaded = this.SeqForSourceInLoadingHandle === ResourceSystem_1.ResourceSystem
                        .InvalidId, t.SeqMarkBeforeModifyMat = this.SeqMarkBeforeModifyMatForSourceIn) : (t
                        .SeqData = this.SeqForSourceOut, t.SeqPath = this.SeqPathForSourceOut, t.SeqDataLoaded =
                        this.SeqForSourceOutLoadingHandle === ResourceSystem_1.ResourceSystem.InvalidId, t
                        .SeqMarkBeforeModifyMat = this.SeqMarkBeforeModifyMatForSourceOut)), t
                .ShouldWaitDataLayersActivateFinish = !0, t.TaskFinishCallback = this.OnTransitionTaskFinish,
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TriggerVolume", 39,
                    "[TsDataLayerTransitionTrigger] 添加DataLayer过渡切换Task", ["Volume", UE.KismetSystemLibrary
                        .GetPathName(this.Volume)
                    ], ["TriggerState", this.TriggerState], ["DataLayersToActivate", t
                        .ToActivateDataLayerLabels], ["DataLayersToDeactivate", t.ToDeactivateDataLayerLabels]),
                this.TransitionTaskQueue.Push(t), this.TryStartNextTask()
        }
    }
    TryStartNextTask() {
        if (!this.ExecutingTransitionTasks.size) {
            let t = void 0;
            for (; !this.TransitionTaskQueue.Empty && !t;) t = this.TransitionTaskQueue.Pop();
            t && (this.ExecutingTransitionTasks.add(t), t.StartTask())
        }
    }
}
exports.default = TsDataLayerTransitionTrigger;
//# sourceMappingURL=TsDataLayerTransitionTrigger.js.map
