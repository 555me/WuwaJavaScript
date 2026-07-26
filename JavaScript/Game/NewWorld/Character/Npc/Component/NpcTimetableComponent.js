"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s)
{
    var o;
    n = arguments.length;
    r = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, s);
    else
        for (var h = e.length - 1; 0 <= h; h--)(o = e[h]) && (r = (n < 3 ? o(r) : 3 < n ? o(t, i, r) : o(t, i)) || r);
    return 3 < n && r && Object.defineProperty(t, i, r), r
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
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
BehaviorTreeDefines_1 = require("../../../../LevelGamePlay/LevelAi/BehaviorTree/BehaviorTreeDefines");
CommonBtRuntimeHelper_1 = require("../../../../LevelGamePlay/LevelAi/BehaviorTree/CommonBtRuntimeHelper");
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
        this.LastSavedData = void 0;
        this.LastSavedPatrolData = void 0;
        this.DelaySwitchHandle = void 0;
        this.OnRunBehaviorTree = () =>
        {
            this.TryLoadTimetableSavedData();
            this.TryInitCommonBehaviorTree();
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
        this.OnPatrolStartOrResume = e =>
        {
            this.IsBehaviorTreeRunning || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 清除样条存档", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["PatrolData";
this.LastSavedPatrolData]); this.LastSavedPatrolData = void 0)
        };
        this.OnPatrolPauseOrStop = e =>
        {
            this.IsBehaviorTreeRunning || this.CurTimetableData?.SplineId === e && this.CurTimetableData.IsMatchTime(ModelManager_1.ModelManager.TimeOfDayModel.GameTime) && (this.LastSavedPatrolData = this.PatrolComp?.SavePatrolData(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 保存样条存档", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["PatrolData";
this.LastSavedPatrolData])
        }
    }
    static get Dependencies()
    {
        return [3, 53]
    }
    OnInitData(e)
    {
        var t = this.Entity.GetComponent(0);
        return this.CreatureId = t.GetCreatureDataId(), !0
    }
    OnStart()
    {
        return this.ActorComp = this.Entity.CheckGetComponent(3);
        this.AiComp = this.Entity.CheckGetComponent(53);
        this.PatrolComp = this.Entity.GetComponent(54);
        this.PerformComp = this.Entity.GetComponent(52);
        this.AddEvents(), !0
    }
    OnActivate()
    {
        var e = ControllerHolder_1.ControllerHolder.NpcTimetableController.GetTimeScheduleByCreatureId(this.CreatureId);
        e?.IsMatchTime(ModelManager_1.ModelManager.TimeOfDayModel.GameTime) && this.SwitchTimetable(e, "Activate")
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
        var e, t;
        return !!this.CurTimetableData && (this.LastSavedPatrolData = this.PatrolComp?.SavePatrolData(), !!this.AiComp?.TsAiController.BrainComponent?.IsValid()) && this.CurTimetableData.BehaviorTreePath === this.AiComp.CurrentAiBehaviorTree && !(!(t = this.AiComp.TsAiController.BrainComponent) || !t.IsA(UE.BehaviorTreeComponent.StaticClass()) || (e = (0, puerts_1.$ref)(new UE.BtSaveLoadRecord); t = UE.KuroAILibrary.SaveBehaviorTreeNodeInfoWithSubtree(t, e); e = (0, puerts_1.$unref)(e), t && ((t = new NpcTimetableController_1.TimetableSavedData(this.CurTimetableData)).BehaviorTreeData.Path = this.AiComp.CurrentAiBehaviorTree; t.BehaviorTreeData.BtRecord = e; t.PatrolData = this.LastSavedPatrolData?.DeepCopy(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 暂存日程存档", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["BTPath", t.BehaviorTreeData.Path], ["NodeInfo", t.BehaviorTreeData.BtRecord.Items], ["PatrolInfo", t.PatrolData]); this.LastSavedData = t), 0))
    }
    CanLoadTimetableSavedData()
    {
        var e;
        return !!this.CurTimetableData && !!this.AiComp?.TsAiController.BrainComponent?.IsValid() && !(!(e = this.AiComp.TsAiController.BrainComponent) || !e.IsA(UE.BehaviorTreeComponent.StaticClass()) || !(e = ControllerHolder_1.ControllerHolder.NpcTimetableController.GetTimetableSavedData(this.CreatureId))?.IsValid() || e.BehaviorTreeData.Path !== this.AiComp.CurrentAiBehaviorTree)
    }
    TryLoadTimetableSavedData()
    {
        var e;
        return this.CanLoadTimetableSavedData() ? (e = ControllerHolder_1.ControllerHolder.NpcTimetableController.GetTimetableSavedData(this.CreatureId); this.LoadBehaviorSavedData(e.BehaviorTreeData); this.PatrolComp?.LoadPatrolData(e.PatrolData), !0) : (ControllerHolder_1.ControllerHolder.NpcTimetableController.ClearTimetableSavedData(this.CreatureId, "NoNeedLoad"), !1)
    }
    LoadBehaviorSavedData(e)
    {
        var t, i;
        e.IsValid() && (t = this.AiComp.TsAiController.BrainComponent; i = e.ConsumeRecord(), UE.KuroAILibrary.LoadBehaviorTreeNodeInfoFromRecordItem(t, i), e.IsValid() || ControllerHolder_1.ControllerHolder.NpcTimetableController.ClearTimetableSavedData(this.CreatureId, "NoNextRecord"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 读取日程存档", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["BTPath", e.Path], ["ParentNodeId", i.RunBehaviorNodeId], ["NodeInfo", i.SavedNodeMap])
    }
    SendTimetableSavedDataToExternal()
    {
        var e, t;
        this.CurTimetableData && (this.LastSavedData && this.LastSavedData.TimetableConfig === this.CurTimetableData && this.LastSavedData.TimetableConfig.IsMatchTime(ModelManager_1.ModelManager.TimeOfDayModel.GameTime) && ControllerHolder_1.ControllerHolder.NpcTimetableController.SaveTimetableSavedData(this.CreatureId; this.LastSavedData); this.LastSavedPatrolData?.SplineId) && 1 === this.LastSavedPatrolData.State && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 请求样条模拟", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["InstanceId", ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id], ["PatrolData";
this.LastSavedPatrolData]); e = this.ActorComp.CreatureData.GetCreatureDataId(), (t = Protocol_1.Aki.Protocol.DhC.create()).r6n = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id; t.OhC = this.LastSavedPatrolData.SplineId; t.GhC = this.LastSavedPatrolData.PointId; t.V4n = this.LastSavedPatrolData.Direction; t.F4n = MathUtils_1.MathUtils.NumberToLong(e), Net_1.Net.Call(16083, t, () =>
        {}))
    }
    SwitchTimetable(e; t = ""; i = !1)
    {
        this.DelaySwitchHandle?.Remove();
        this.DelaySwitchHandle = void 0;
        i = i ? ControllerHolder_1.ControllerHolder.NpcTimetableController.GetMaxDelaySwitchTime() : 0;
        i = MathUtils_1.MathUtils.GetRandomFloatNumber(0, i);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 切换日程", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["StartTime", e.StartTime], ["EndTime", e.EndTime], ["BTPath", e.BehaviorTreePath], ["SplineId", e.SplineId], ["Reason", t], ["Delay", i]), i < TimerSystem_1.MIN_TIME ? this.SwitchTimetableInternal(e) : this.DelaySwitchHandle = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.DelaySwitchHandle = void 0;
            this.SwitchTimetableInternal(e)
        }, i)
    }
    SwitchTimetableInternal(t)
    {
        this.CurTimetableData = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 执行日程表切换，当前时间信息", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Hour", ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Hour], ["Minute", ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Minute % 60], ["Second", ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second % 60]), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnNpcSwitchTimetable);
        var e = ControllerHolder_1.ControllerHolder.NpcTimetableController.GetTimetableSavedData(this.CreatureId);
        t.SplineId && e?.BehaviorTreeData.Path !== t.BehaviorTreePath ? (this.AiComp?.DisableAi("NpcTimetableComp.SwitchTimetable"); e = {
            SplineId: t.SplineId,
            Context: "SwitchTimetable",
            DebugMode: !1,
            StartMode: 1,
            ReturnFalseWhenNavigationFailed: !1,
            OnPatrolEndHandle: e =>
            {
                this.AiComp?.EnableAi("NpcTimetableComp.SwitchTimetable");
                1 === e && (this.AiComp?.ChangeAiBehaviorTree(t.BehaviorTreePath); this.AiComp?.TrySetLevelAiController())
            }
        }; this.PerformComp?.PerformStartMove(3, e)) : (this.AiComp?.ChangeAiBehaviorTree(t.BehaviorTreePath); this.AiComp?.TrySetLevelAiController())
    }
    StopTimetable(e = ""; t = !1)
    {
        this.CurTimetableData && (this.DelaySwitchHandle?.Remove(); this.DelaySwitchHandle = void 0; t = t ? ControllerHolder_1.ControllerHolder.NpcTimetableController.GetMaxDelaySwitchTime() : 0; t = MathUtils_1.MathUtils.GetRandomFloatNumber(0, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 停止日程", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["StartTime";
this.CurTimetableData?.StartTime], ["EndTime";
this.CurTimetableData?.EndTime], ["BTPath";
this.CurTimetableData?.BehaviorTreePath], ["SplineId";
this.CurTimetableData?.SplineId], ["Reason", e], ["Delay", t]), t < TimerSystem_1.MIN_TIME ? this.KU0() : this.DelaySwitchHandle = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.DelaySwitchHandle = void 0;
            this.KU0()
        }, t))
    }
    KU0()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 执行日程表停止，当前时间信息", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Hour", ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Hour], ["Minute", ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Minute % 60], ["Second", ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second % 60]), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnNpcStopTimetable);
        var e = this.CurTimetableData?.SplineId ?? 0;
        this.CurTimetableData = void 0;
        this.PerformComp?.PerformStopMove(3,
        {
            SplineId: e,
            Context: "StopTimetable"
        });
        this.AiComp?.EnableAi("NpcTimetableComp.SwitchTimetable"), BehaviorTreeDefines_1.BehaviorTreeDefines.CanUseLevelAiBehaviorTree(this.Entity) && (e = BehaviorTreeDefines_1.BehaviorTreeDefines.GetLevelAiBehaviorTreeAssetPath(this.Entity)) && (this.AiComp?.ChangeAiBehaviorTree(e); this.AiComp?.TrySetLevelAiController())
    }
    TryInitCommonBehaviorTree()
    {
        var e = this.Entity.GetComponent(0)?.GetPbEntityInitData();
        return !!e && !!(e = (0, IComponent_1.getComponent)(e.ComponentsData, "LevelAiComponent"))?.CommonBtOverride && (CommonBtRuntimeHelper_1.CommonBtRuntimeHelper.TryInitCommonBehaviorTree(this.Entity, e.CommonBtOverride), !0)
    }
};
NpcTimetableComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(202)], NpcTimetableComponent);
exports.NpcTimetableComponent = NpcTimetableComponent;
//# sourceMappingURL=NpcTimetableComponent.js.map
