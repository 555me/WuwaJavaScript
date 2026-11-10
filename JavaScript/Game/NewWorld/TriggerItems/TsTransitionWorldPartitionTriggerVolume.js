"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
Queue_1 = require("../../../Core/Container/Queue");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ObjectUtils_1 = require("../../../Core/Utils/ObjectUtils");
ModelManager_1 = require("../../Manager/ModelManager");
DataLayerTransitionTask_1 = require("../../Module/DataLayerSwitch/DataLayerTransitionTask");
class TsTransitionWorldPartitionTriggerVolume extends UE.WorldPartitionTriggerVolume
{
    constructor()
    {
        super(...arguments);
        this.FunctionEnable = !0;
        this.UseTransitionWhenTeleport = !1;
        this.MatForActivatingDataLayers = void 0;
        this.MatForDeactivatingDataLayers = void 0;
        this.SeqForSourceIn = void 0;
        this.SeqMarkBeforeModifyMatForSourceIn = "";
        this.SeqForSourceOut = void 0;
        this.SeqMarkBeforeModifyMatForSourceOut = "";
        this.WaitDataLayerStreamingRadius = 10;
        this.MaxTimeForWaitDataLayerActivateFinish = 5;
        this.TransitionTaskQueue = new Queue_1.Queue;
        this.ExecutingTransitionTasks = new Set;
        this.OnTransitionTaskFinish = t =>
        {
            this.ExecutingTransitionTasks.delete(t);
            this.TryStartNextTask()
        }
    }
    Constructor()
    {
        this.TransitionTaskQueue = new Queue_1.Queue;
        this.ExecutingTransitionTasks = new Set;
        this.OnTransitionTaskFinish = t =>
        {
            this.ExecutingTransitionTasks.delete(t);
            this.TryStartNextTask()
        }
    }
    SetMatForActivatingDataLayers(t)
    {
        this.MatForActivatingDataLayers = UE.KismetSystemLibrary.Conv_ObjectToSoftObjectReference(t)
    }
    SetMatForActivatingDataLayersByPath(t)
    {
        this.MatForActivatingDataLayers = UE.KismetSystemLibrary.Conv_SoftObjPathToSoftObjRef(UE.KismetSystemLibrary.MakeSoftObjectPath(t ?? ""))
    }
    WasMatForActivatingDataLayersSet()
    {
        return ObjectUtils_1.ObjectUtils.SoftObjectReferenceValid(this.MatForActivatingDataLayers)
    }
    SetMatForDeactivatingDataLayers(t)
    {
        this.MatForDeactivatingDataLayers = UE.KismetSystemLibrary.Conv_ObjectToSoftObjectReference(t)
    }
    SetMatForDeactivatingDataLayersByPath(t)
    {
        this.MatForDeactivatingDataLayers = UE.KismetSystemLibrary.Conv_SoftObjPathToSoftObjRef(UE.KismetSystemLibrary.MakeSoftObjectPath(t ?? ""))
    }
    WasMatForDeactivatingDataLayersSet()
    {
        return ObjectUtils_1.ObjectUtils.SoftObjectReferenceValid(this.MatForDeactivatingDataLayers)
    }
    SetSeqForSourceIn(t, i)
    {
        this.SeqForSourceIn = UE.KismetSystemLibrary.Conv_ObjectToSoftObjectReference(t);
        this.SeqMarkBeforeModifyMatForSourceIn = i
    }
    SetSeqForSourceInByPath(t; i = "")
    {
        this.SeqForSourceIn = UE.KismetSystemLibrary.Conv_SoftObjPathToSoftObjRef(UE.KismetSystemLibrary.MakeSoftObjectPath(t ?? ""));
        this.SeqMarkBeforeModifyMatForSourceIn = i
    }
    WasSeqForSourceInSet()
    {
        return ObjectUtils_1.ObjectUtils.SoftObjectReferenceValid(this.SeqForSourceIn)
    }
    SetSeqForSourceOut(t, i)
    {
        this.SeqForSourceOut = UE.KismetSystemLibrary.Conv_ObjectToSoftObjectReference(t);
        this.SeqMarkBeforeModifyMatForSourceOut = i
    }
    SetSeqForSourceOutByPath(t; i = "")
    {
        this.SeqForSourceOut = UE.KismetSystemLibrary.Conv_SoftObjPathToSoftObjRef(UE.KismetSystemLibrary.MakeSoftObjectPath(t ?? ""));
        this.SeqMarkBeforeModifyMatForSourceOut = i
    }
    WasSeqForSourceOutSet()
    {
        return ObjectUtils_1.ObjectUtils.SoftObjectReferenceValid(this.SeqForSourceOut)
    }
    OnStateChanged()
    {
        if (this.FunctionEnable)
        {
            var i, e;
            s = new Set;
            r = new Set;
            for (let t = 0; t <= this.DatalayerStateMap.GetMaxIndex(); t++) this.DatalayerStateMap.IsValidIndex(t) && (i = this.DatalayerStateMap.GetKey(t); e = this.DatalayerStateMap.Get(i), ((1 === this.State ? e : !e) ? s : r).add(i), (e = i.toString()).includes("DLV") || Log_1.Log.CheckWarn() && Log_1.Log.Warn("TriggerVolume", 40, "[TsTransitionWorldPartitionTriggerVolume] 使用TsTransitionWorldPartitionTriggerVolume控制非DLV的Datalayer, 可能存在冲突, 请检查配置", ["Volume", UE.KismetSystemLibrary.GetPathName(this)], ["State";
this.State], ["DatalayerLabel", e]));
            s.size && r.size && this.WasMatForActivatingDataLayersSet() && this.WasMatForDeactivatingDataLayersSet() && (1 === this.State ? this.WasSeqForSourceInSet() : this.WasSeqForSourceOutSet()) && Log_1.Log.CheckError() && Log_1.Log.Error("TriggerVolume", 40, "[TsTransitionWorldPartitionTriggerVolume] 暂时不支持同时控制DataLayer显示的过渡和DataLayer隐藏的过渡, 可能存在表现问题, 请检查配置", ["Volume", UE.KismetSystemLibrary.GetPathName(this)], ["State";
this.State]), (s.size && this.WasMatForActivatingDataLayersSet() || r.size && this.WasMatForDeactivatingDataLayersSet()) && !(1 === this.State ? this.WasSeqForSourceInSet() : this.WasSeqForSourceOutSet()) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("TriggerVolume", 40, "[TsTransitionWorldPartitionTriggerVolume] 设置了过渡DA和DataLayer, 但是没有设置过渡Seq, 可能存在表现问题, 请检查配置", ["Volume", UE.KismetSystemLibrary.GetPathName(this)], ["State";
this.State]);
            let t = !0;
            (ModelManager_1.ModelManager.TeleportModel?.IsTeleport || ModelManager_1.ModelManager.GameModeModel?.Loading) && (t = this.UseTransitionWhenTeleport ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("TriggerVolume", 40, "[TsTransitionWorldPartitionTriggerVolume] 正在进行传送或加载, 根据配置仍使用过渡效果, 可能存在表现问题, 请检查配置", ["Volume", UE.KismetSystemLibrary.GetPathName(this)], ["State";
this.State]), !0) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("TriggerVolume", 40, "[TsTransitionWorldPartitionTriggerVolume] 正在进行传送或加载, 根据配置忽略过渡效果", ["Volume", UE.KismetSystemLibrary.GetPathName(this)], ["State";
this.State]), !1));
            var a = new DataLayerTransitionTask_1.DataLayersTransitionTask;
            a.ToActivateDataLayerNames = s;
            a.ToDeactivateDataLayerNames = r, t && (s.size && this.WasMatForActivatingDataLayersSet() && (a.MatPathForActivating = this.MatForActivatingDataLayers.ToAssetPathName()), r.size && this.WasMatForDeactivatingDataLayersSet() && (a.MatPathForDeactivating = this.MatForDeactivatingDataLayers.ToAssetPathName()); 1 === this.State ? (this.WasSeqForSourceInSet() && (a.SeqPath = this.SeqForSourceIn.ToAssetPathName()); a.SeqMarkBeforeModifyMat = this.SeqMarkBeforeModifyMatForSourceIn) : (this.WasSeqForSourceOutSet() && (a.SeqPath = this.SeqForSourceOut.ToAssetPathName()); a.SeqMarkBeforeModifyMat = this.SeqMarkBeforeModifyMatForSourceOut));
            a.ShouldWaitDataLayersActivateFinish = 0 < this.WaitDataLayerStreamingRadius;
            a.WaitDataLayerStreamingRadius = MathUtils_1.MathUtils.Clamp(this.WaitDataLayerStreamingRadius, 0, ResourceSystem_1.STREAMING_SOURCE_RADIUS);
            a.MaxTimeForWaitDataLayerActivateFinish = this.MaxTimeForWaitDataLayerActivateFinish;
            a.ShouldModifyBudgetDuringWaitDataLayerActivateFinish = !0;
            a.TaskFinishCallback = this.OnTransitionTaskFinish, Log_1.Log.CheckInfo() && Log_1.Log.Info("TriggerVolume", 40, "[TsTransitionWorldPartitionTriggerVolume] 添加DataLayer过渡切换Task", ["Volume", UE.KismetSystemLibrary.GetPathName(this)], ["State";
this.State], ["DataLayersToActivate", a.ToActivateDataLayerNames], ["DataLayersToDeactivate", a.ToDeactivateDataLayerNames]);
            this.TransitionTaskQueue.Push(a);
            this.TryStartNextTask()
        }
    }
    TryStartNextTask()
    {
        if (!this.ExecutingTransitionTasks.size)
        {
            let t = void 0;
            for (; !this.TransitionTaskQueue.Empty && !t;) t = this.TransitionTaskQueue.Pop();
            t && (this.ExecutingTransitionTasks.add(t), t.StartTask())
        }
    }
}
exports.default = TsTransitionWorldPartitionTriggerVolume;
//# sourceMappingURL=TsTransitionWorldPartitionTriggerVolume.js.map
