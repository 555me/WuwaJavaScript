"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Queue_1 = require("../../../Core/Container/Queue"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    DataLayerTransitionTask_1 = require("./DataLayerTransitionTask");
class TsTransitionWorldPartitionTriggerVolume extends UE.WorldPartitionTriggerVolume {
    constructor() {
        super(...arguments), this.FunctionEnable = !0, this.UseTransitionWhenTeleport = !1, this
            .MatForActivatingDataLayers = void 0, this.MatPathForActivatingDataLayers = void 0, this
            .MatForActivatingDataLayersLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId, this
            .MatForDeactivatingDataLayers = void 0, this.MatPathForDeactivatingDataLayers = void 0, this
            .MatForDeactivatingDataLayersLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId, this
            .SeqForSourceIn = void 0, this.SeqMarkBeforeModifyMatForSourceIn = "", this.SeqPathForSourceIn =
            void 0, this.SeqForSourceInLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId, this
            .SeqForSourceOut = void 0, this.SeqMarkBeforeModifyMatForSourceOut = "", this.SeqPathForSourceOut =
            void 0, this.SeqForSourceOutLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId, this
            .WaitDataLayerStreamingRadius = 10, this.MaxTimeForWaitDataLayerActivateFinish = 5, this
            .TransitionTaskQueue = new Queue_1.Queue, this.ExecutingTransitionTasks = new Set, this
            .OnTransitionTaskFinish = t => {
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
            .ExecutingTransitionTasks = new Set, this.OnTransitionTaskFinish = t => {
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
            let e = !1;
            t = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.KuroSceneMatModifyDataAsset, t => {
                e = !0, this.MatForActivatingDataLayersLoadingHandle = ResourceSystem_1.ResourceSystem
                    .InvalidId, this.SetMatForActivatingDataLayers(t)
            });
            e || (this.MatForActivatingDataLayersLoadingHandle = t)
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
            let e = !1;
            t = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.KuroSceneMatModifyDataAsset, t => {
                e = !0, this.MatForDeactivatingDataLayersLoadingHandle = ResourceSystem_1.ResourceSystem
                    .InvalidId, this.SetMatForDeactivatingDataLayers(t)
            });
            e || (this.MatForDeactivatingDataLayersLoadingHandle = t)
        }
    }
    WasMatForDeactivatingDataLayersSet() {
        return this.MatForDeactivatingDataLayersLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId ? !!
            this.MatPathForDeactivatingDataLayers?.length : !!this.MatForDeactivatingDataLayers?.IsValid()
    }
    SetSeqForSourceIn(t, e) {
        this.SeqForSourceIn = t, this.SeqPathForSourceIn = void 0, this.SeqMarkBeforeModifyMatForSourceIn = e,
            this.SeqForSourceInLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1
                .ResourceSystem.CancelAsyncLoad(this.SeqForSourceInLoadingHandle), this
                .SeqForSourceInLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId)
    }
    SetSeqForSourceInByPath(t, s = "") {
        if (this.SeqForSourceIn = void 0, this.SeqPathForSourceIn = t, this.SeqMarkBeforeModifyMatForSourceIn =
            s, this.SeqForSourceInLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId && (
                ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.SeqForSourceInLoadingHandle), this
                .SeqForSourceInLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId), t) {
            let e = !1;
            t = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.LevelSequence, t => {
                e = !0, this.SeqForSourceInLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId,
                    this.SetSeqForSourceIn(t, s)
            });
            e || (this.SeqForSourceInLoadingHandle = t)
        }
    }
    WasSeqForSourceInSet() {
        return this.SeqForSourceInLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId ? !!this
            .SeqPathForSourceIn?.length : !!this.SeqForSourceIn?.IsValid()
    }
    SetSeqForSourceOut(t, e) {
        this.SeqForSourceOut = t, this.SeqPathForSourceOut = void 0, this.SeqMarkBeforeModifyMatForSourceOut =
            e, this.SeqForSourceOutLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId && (
                ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.SeqForSourceOutLoadingHandle), this
                .SeqForSourceOutLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId)
    }
    SetSeqForSourceOutByPath(t, s = "") {
        if (this.SeqForSourceOut = void 0, this.SeqPathForSourceOut = t, this
            .SeqMarkBeforeModifyMatForSourceOut = s, this.SeqForSourceOutLoadingHandle !== ResourceSystem_1
            .ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this
                    .SeqForSourceOutLoadingHandle), this.SeqForSourceOutLoadingHandle = ResourceSystem_1
                .ResourceSystem.InvalidId), t) {
            let e = !1;
            t = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.LevelSequence, t => {
                e = !0, this.SeqForSourceOutLoadingHandle = ResourceSystem_1.ResourceSystem.InvalidId,
                    this.SetSeqForSourceOut(t, s)
            });
            e || (this.SeqForSourceOutLoadingHandle = t)
        }
    }
    WasSeqForSourceOutSet() {
        return this.SeqForSourceOutLoadingHandle !== ResourceSystem_1.ResourceSystem.InvalidId ? !!this
            .SeqPathForSourceOut?.length : !!this.SeqForSourceOut?.IsValid()
    }
    OnStateChanged() {
        if (this.FunctionEnable) {
            var e, s, i = new Set,
                r = new Set;
            for (let t = 0; t <= this.DatalayerStateMap.GetMaxIndex(); t++) this.DatalayerStateMap.IsValidIndex(
                t) && (e = this.DatalayerStateMap.GetKey(t), s = this.DatalayerStateMap.Get(e), ((1 === this
                    .State ? s : !s) ? i : r)
                .add(e), (s = e.toString())
                .includes("DLV") || Log_1.Log.CheckWarn() && Log_1.Log.Warn("TriggerVolume", 39,
                    "[TsTransitionWorldPartitionTriggerVolume] 使用TsTransitionWorldPartitionTriggerVolume控制非DLV的Datalayer, 可能存在冲突, 请检查配置",
                    ["Volume", UE.KismetSystemLibrary.GetPathName(this)], ["State", this.State], [
                        "DatalayerLabel", s
                    ]));
            i.size && r.size && this.WasMatForActivatingDataLayersSet() && this
                .WasMatForDeactivatingDataLayersSet() && (1 === this.State ? this.WasSeqForSourceInSet() : this
                    .WasSeqForSourceOutSet()) && Log_1.Log.CheckError() && Log_1.Log.Error("TriggerVolume", 39,
                    "[TsTransitionWorldPartitionTriggerVolume] 暂时不支持同时控制DataLayer显示的过渡和DataLayer隐藏的过渡, 可能存在表现问题, 请检查配置",
                    ["Volume", UE.KismetSystemLibrary.GetPathName(this)], ["State", this.State]), (i.size &&
                    this.WasMatForActivatingDataLayersSet() || r.size && this
                    .WasMatForDeactivatingDataLayersSet()) && !(1 === this.State ? this.WasSeqForSourceInSet() :
                    this.WasSeqForSourceOutSet()) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("TriggerVolume",
                    39,
                    "[TsTransitionWorldPartitionTriggerVolume] 设置了过渡DA和DataLayer, 但是没有设置过渡Seq, 可能存在表现问题, 请检查配置",
                    ["Volume", UE.KismetSystemLibrary.GetPathName(this)], ["State", this.State]);
            let t = !0;
            (ModelManager_1.ModelManager.TeleportModel?.IsTeleport || ModelManager_1.ModelManager.GameModeModel
                ?.Loading) && (t = this.UseTransitionWhenTeleport ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                "TriggerVolume", 39,
                "[TsTransitionWorldPartitionTriggerVolume] 正在进行传送或加载, 根据配置仍使用过渡效果, 可能存在表现问题, 请检查配置", [
                    "Volume", UE.KismetSystemLibrary.GetPathName(this)
                ], ["State", this.State]), !0) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("TriggerVolume",
                39, "[TsTransitionWorldPartitionTriggerVolume] 正在进行传送或加载, 根据配置忽略过渡效果", ["Volume", UE
                    .KismetSystemLibrary.GetPathName(this)
                ], ["State", this.State]), !1));
            var o = new DataLayerTransitionTask_1.DataLayersTransitionTask;
            o.ToActivateDataLayerLabels = i, o.ToDeactivateDataLayerLabels = r, t && (o.MatDataForActivating =
                    this.MatForActivatingDataLayers, o.MatPathForActivating = this
                    .MatPathForActivatingDataLayers, o.MatDataForActivatingLoaded = this
                    .MatForActivatingDataLayersLoadingHandle === ResourceSystem_1.ResourceSystem.InvalidId, o
                    .MatDataForDeactivating = this.MatForDeactivatingDataLayers, o.MatPathForDeactivating = this
                    .MatPathForDeactivatingDataLayers, o.MatDataForDeactivatingLoaded = this
                    .MatForDeactivatingDataLayersLoadingHandle === ResourceSystem_1.ResourceSystem.InvalidId,
                    1 === this.State ? (o.SeqData = this.SeqForSourceIn, o.SeqPath = this.SeqPathForSourceIn, o
                        .SeqDataLoaded = this.SeqForSourceInLoadingHandle === ResourceSystem_1.ResourceSystem
                        .InvalidId, o.SeqMarkBeforeModifyMat = this.SeqMarkBeforeModifyMatForSourceIn) : (o
                        .SeqData = this.SeqForSourceOut, o.SeqPath = this.SeqPathForSourceOut, o.SeqDataLoaded =
                        this.SeqForSourceOutLoadingHandle === ResourceSystem_1.ResourceSystem.InvalidId, o
                        .SeqMarkBeforeModifyMat = this.SeqMarkBeforeModifyMatForSourceOut)), o
                .ShouldWaitDataLayersActivateFinish = 0 < this.WaitDataLayerStreamingRadius, o
                .WaitDataLayerStreamingRadius = MathUtils_1.MathUtils.Clamp(this.WaitDataLayerStreamingRadius,
                    0, ResourceSystem_1.STREAMING_SOURCE_RADIUS), o.MaxTimeForWaitDataLayerActivateFinish = this
                .MaxTimeForWaitDataLayerActivateFinish, o
                .ShouldModifyBudgetDuringWaitDataLayerActivateFinish = !0, o.TaskFinishCallback = this
                .OnTransitionTaskFinish, Log_1.Log.CheckInfo() && Log_1.Log.Info("TriggerVolume", 39,
                    "[TsTransitionWorldPartitionTriggerVolume] 添加DataLayer过渡切换Task", ["Volume", UE
                        .KismetSystemLibrary.GetPathName(this)
                    ], ["State", this.State], ["DataLayersToActivate", o.ToActivateDataLayerLabels], [
                        "DataLayersToDeactivate", o.ToDeactivateDataLayerLabels
                    ]), this.TransitionTaskQueue.Push(o), this.TryStartNextTask()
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
exports.default = TsTransitionWorldPartitionTriggerVolume;
//# sourceMappingURL=TsTransitionWorldPartitionTriggerVolume.js.map
