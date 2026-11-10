"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var o;
    h = arguments.length;
    n = h < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, s);
    else
        for (var r = t.length - 1; 0 <= r; r--)(o = t[r]) && (n = (h < 3 ? o(n) : 3 < h ? o(e, i, n) : o(e, i)) || n);
    return 3 < h && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcTimetableComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Net_1 = require("../../../../../Core/Net/Net");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
BehaviorTreeDefines_1 = require("../../../../LevelGamePlay/LevelAi/BehaviorTree/BehaviorTreeDefines");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
NpcTimetableController_1 = require("../Controller/NpcTimetableController");
let NpcTimetableComponent = class NpcTimetableComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.AiComp = void 0;
        this.PatrolComp = void 0;
        this.PerformComp = void 0;
        this.IsEventAdded = !1;
        this.CreatureId = 0;
        this.IsBehaviorTreeRunning = !1;
        this.CurTimetableData = void 0;
        this.CurrentSelectedBTPath = "";
        this.LastSavedData = void 0;
        this.LastSavedPatrolData = void 0;
        this.LastSavedPatrolIsAiSpline = !1;
        this.DelaySwitchHandle = void 0;
        this.OnRunBehaviorTree = () =>
        {
            var t = this.TryLoadTimetableSavedData();
            Log_1.Log.CheckInfo() && Log_1.Log.Info("BehaviorTree", 118, "[OnRunBehaviorTree链路] NpcTimetableComponent处理完成", ["EntityName";
this.ActorComp?.Actor?.GetName()], ["EntityId";
this.Entity.Id], ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["LoadSavedDataResult", t]);
            this.IsBehaviorTreeRunning = !0
        };
        this.OnBeforeAiDisable = () =>
        {
            this.TrySaveTimetableSavedData();
            this.IsBehaviorTreeRunning = !1
        };
        this.OnAiEnable = () =>
        {
            this.LastSavedData = void 0;
            this.IsBehaviorTreeRunning = !0
        };
        this.OnPatrolStartOrResume = t =>
        {
            this.IsBehaviorTreeRunning || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 清除样条存档", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["PatrolData";
this.LastSavedPatrolData]); this.LastSavedPatrolData = void 0; this.LastSavedPatrolIsAiSpline = !1)
        };
        this.OnPatrolPauseOrStop = t =>
        {
            this.IsBehaviorTreeRunning || this.CurTimetableData?.SplineId === t && (this.LastSavedPatrolData = this.PatrolComp?.SavePatrolData(); this.LastSavedPatrolIsAiSpline = !1, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 保存样条存档", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["PatrolData";
this.LastSavedPatrolData])
        }
    }
    static get Dependencies()
    {
        return [3, 54]
    }
    OnInitData(t)
    {
        var e = this.Entity.GetComponent(0);
        return this.CreatureId = e.GetCreatureDataId(), !0
    }
    OnStart()
    {
        return this.ActorComp = this.Entity.CheckGetComponent(3);
        this.AiComp = this.Entity.CheckGetComponent(54);
        this.PatrolComp = this.Entity.GetComponent(55);
        this.PerformComp = this.Entity.GetComponent(53);
        this.AddEvents(), !0
    }
    OnActivate()
    {
        var t = ControllerHolder_1.ControllerHolder.NpcTimetableController.GetTimeScheduleByCreatureId(this.CreatureId);
        t && this.SwitchTimetable(t, "Activate")
    }
    OnClear()
    {
        return this.RemoveEvents();
        this.DelaySwitchHandle?.Remove();
        this.DelaySwitchHandle = void 0;
        this.SendTimetableSavedDataToExternal(), !0
    }
    AddEvents()
    {
        this.IsEventAdded || (this.IsEventAdded = !0, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnRunBehaviorTree; this.OnRunBehaviorTree), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnBeforeAiDisable; this.OnBeforeAiDisable), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnAiEnable; this.OnAiEnable), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolStart; this.OnPatrolStartOrResume), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolResume; this.OnPatrolStartOrResume), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolPause; this.OnPatrolPauseOrStop), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolStop; this.OnPatrolPauseOrStop))
    }
    RemoveEvents()
    {
        this.IsEventAdded && (this.IsEventAdded = !1, EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnRunBehaviorTree; this.OnRunBehaviorTree), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnBeforeAiDisable; this.OnBeforeAiDisable), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnAiEnable; this.OnAiEnable), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolStart; this.OnPatrolStartOrResume), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolResume; this.OnPatrolStartOrResume), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolPause; this.OnPatrolPauseOrStop), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnPatrolStop; this.OnPatrolPauseOrStop))
    }
    TrySaveTimetableSavedData()
    {
        var t, e;
        return !!this.CurTimetableData && (this.LastSavedPatrolData = this.PatrolComp?.SavePatrolData(); this.LastSavedPatrolIsAiSpline = this.IsBehaviorTreeRunning, !!this.AiComp?.TsAiController.BrainComponent?.IsValid()) && this.CurrentSelectedBTPath === this.AiComp.CurrentAiBehaviorTree && !(!(e = this.AiComp.TsAiController.BrainComponent) || !e.IsA(UE.BehaviorTreeComponent.StaticClass()) || (t = (0, puerts_1.$ref)(new UE.BtSaveLoadRecord); e = UE.KuroAILibrary.SaveBehaviorTreeNodeInfoWithSubtree(e, t); t = (0, puerts_1.$unref)(t), e && ((e = new NpcTimetableController_1.TimetableSavedData(this.CurTimetableData)).BehaviorTreeData.Path = this.AiComp.CurrentAiBehaviorTree; e.BehaviorTreeData.BtRecord = t; e.PatrolData = this.LastSavedPatrolData?.DeepCopy(); e.SavedSelectedBTPath = this.CurrentSelectedBTPath, Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 暂存日程存档", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["BTPath", e.BehaviorTreeData.Path], ["NodeInfo", e.BehaviorTreeData.BtRecord.Items], ["PatrolInfo", e.PatrolData]); this.LastSavedData = e), 0))
    }
    CanLoadTimetableSavedData()
    {
        var t;
        return !!this.CurTimetableData && !!this.AiComp?.TsAiController.BrainComponent?.IsValid() && !(!(t = this.AiComp.TsAiController.BrainComponent) || !t.IsA(UE.BehaviorTreeComponent.StaticClass()) || !(t = ControllerHolder_1.ControllerHolder.NpcTimetableController.GetTimetableSavedData(this.CreatureId))?.IsValid() || t.BehaviorTreeData.Path !== this.AiComp.CurrentAiBehaviorTree)
    }
    TryLoadTimetableSavedData()
    {
        var t;
        return this.CanLoadTimetableSavedData() ? (t = ControllerHolder_1.ControllerHolder.NpcTimetableController.GetTimetableSavedData(this.CreatureId); this.LoadBehaviorSavedData(t.BehaviorTreeData); this.PatrolComp?.LoadPatrolData(t.PatrolData), !0) : (ControllerHolder_1.ControllerHolder.NpcTimetableController.ClearTimetableSavedData(this.CreatureId, "NoNeedLoad"), !1)
    }
    LoadBehaviorSavedData(t)
    {
        var e, i;
        t.IsValid() && (e = this.AiComp.TsAiController.BrainComponent; i = t.ConsumeRecord(), UE.KuroAILibrary.LoadBehaviorTreeNodeInfoFromRecordItem(e, i), t.IsValid() || ControllerHolder_1.ControllerHolder.NpcTimetableController.ClearTimetableSavedData(this.CreatureId, "NoNextRecord"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 读取日程存档", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["BTPath", t.Path], ["ParentNodeId", i.RunBehaviorNodeId], ["NodeInfo", i.SavedNodeMap])
    }
    SendTimetableSavedDataToExternal()
    {
        var t, e;
        this.CurTimetableData && (this.LastSavedData && this.LastSavedData.TimetableConfig === this.CurTimetableData && ControllerHolder_1.ControllerHolder.NpcTimetableController.SaveTimetableSavedData(this.CreatureId; this.LastSavedData); this.LastSavedPatrolData?.SplineId) && 1 === this.LastSavedPatrolData.State && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 请求样条模拟", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["InstanceId", ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id], ["SplineId";
this.LastSavedPatrolData.SplineId], ["IsAiSpline";
this.LastSavedPatrolIsAiSpline], ["PatrolData";
this.LastSavedPatrolData]); t = this.ActorComp.CreatureData.GetCreatureDataId(), (e = Protocol_1.Aki.Protocol.DhC.create()).r6n = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id; e.OhC = this.LastSavedPatrolData.SplineId; e.GhC = this.LastSavedPatrolData.PointId; e.V4n = this.LastSavedPatrolData.Direction; e.F4n = MathUtils_1.MathUtils.NumberToLong(t); e.nHM = this.LastSavedPatrolIsAiSpline ? Protocol_1.Aki.Protocol.sHM.Proto_AiSpline : Protocol_1.Aki.Protocol.sHM.Proto_PathSpline, Net_1.Net.Call(24134, e, () =>
        {}))
    }
    SwitchTimetable(t; e = ""; i = !1)
    {
        this.DelaySwitchHandle?.Remove();
        this.DelaySwitchHandle = void 0;
        i = i ? ControllerHolder_1.ControllerHolder.NpcTimetableController.GetMaxDelaySwitchTime() : 0;
        i = MathUtils_1.MathUtils.GetRandomFloatNumber(0, i);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 切换日程", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["StartTime", t.StartTime], ["BTPath", t.BehaviorTreePath], ["CommonBTID", t.CommonBtOverride?.CommonBtId], ["SplineId", t.SplineId], ["Reason", e], ["Delay", i]), i < TimerSystem_1.MIN_TIME ? this.SwitchTimetableInternal(t) : this.DelaySwitchHandle = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.DelaySwitchHandle = void 0;
            this.SwitchTimetableInternal(t)
        }, i)
    }
    SwitchTimetableInternal(e)
    {
        this.CurTimetableData = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 执行日程表切换，当前时间信息", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Hour", ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Hour], ["Minute", ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Minute % 60], ["Second", ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second % 60]), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnNpcSwitchTimetable);
        let i = e.BehaviorTreePath;
        s = !1;
        var t = BehaviorTreeDefines_1.BehaviorTreeDefines.TryGetBtPathFromOverrideConfig(e.CommonBtOverride);
        t = (void 0 !== t && "" !== t && (i = t; s = !0); this.CurrentSelectedBTPath = i, ControllerHolder_1.ControllerHolder.NpcTimetableController.GetTimetableSavedData(this.CreatureId));
        e.SplineId && t?.BehaviorTreeData.Path !== i ? (this.AiComp?.DisableAi("NpcTimetableComp.SwitchTimetable"); t = {
            SplineId: e.SplineId,
            Context: "SwitchTimetable",
            DebugMode: !1,
            StartMode: 1,
            ReturnFalseWhenNavigationFailed: !1,
            OnPatrolEndHandle: t =>
            {
                this.AiComp?.EnableAi("NpcTimetableComp.SwitchTimetable");
                1 === t && (s ? this.AiComp?.ChangeAiBehaviorTreeByCommonBt(e.CommonBtOverride) : this.AiComp?.ChangeAiBehaviorTree(i); this.AiComp?.TrySetLevelAiController())
            }
        }; this.PerformComp?.PerformStartMove(3, t)) : (s ? this.AiComp?.ChangeAiBehaviorTreeByCommonBt(e.CommonBtOverride) : this.AiComp?.ChangeAiBehaviorTree(i); this.AiComp?.TrySetLevelAiController())
    }
    StopTimetable(t = ""; e = !1)
    {
        this.CurTimetableData && (this.DelaySwitchHandle?.Remove(); this.DelaySwitchHandle = void 0; e = e ? ControllerHolder_1.ControllerHolder.NpcTimetableController.GetMaxDelaySwitchTime() : 0; e = MathUtils_1.MathUtils.GetRandomFloatNumber(0, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 停止日程", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["StartTime";
this.CurTimetableData?.StartTime], ["BTPath";
this.CurTimetableData?.BehaviorTreePath], ["SplineId";
this.CurTimetableData?.SplineId], ["Reason", t], ["Delay", e]), e < TimerSystem_1.MIN_TIME ? this.KU0() : this.DelaySwitchHandle = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.DelaySwitchHandle = void 0;
            this.KU0()
        }, e))
    }
    KU0()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 执行日程表停止，当前时间信息", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Hour", ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Hour], ["Minute", ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Minute % 60], ["Second", ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second % 60]), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnNpcStopTimetable);
        var t = this.CurTimetableData?.SplineId ?? 0;
        this.CurTimetableData = void 0;
        this.CurrentSelectedBTPath = "";
        this.PerformComp?.PerformStopMove(3,
        {
            SplineId: t,
            Context: "StopTimetable"
        });
        this.AiComp?.EnableAi("NpcTimetableComp.SwitchTimetable"), !1 === this.AiComp?.TrySetLevelAIBehaviorTree() && Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelAi", 118, "[NpcTimetable] 回退Levelai失败", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["EntityID";
this.Entity.Id])
    }
};
NpcTimetableComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(207)], NpcTimetableComponent);
exports.NpcTimetableComponent = NpcTimetableComponent;
//# sourceMappingURL=NpcTimetableComponent.js.map
