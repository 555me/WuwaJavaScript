"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{

    var n;
    r = arguments.length;
    o = r < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, s);
    else
        for (var h = t.length - 1; 0 <= h; h--)(n = t[h]) && (o = (r < 3 ? n(o) : 3 < r ? n(e, i, o) : n(e, i)) || o);
    return 3 < r && o && Object.defineProperty(e, i, o), o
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
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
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
        this.IsEventAdded = !1;
        this.CreatureId = 0;
        this.IsBehaviorTreeRunning = !1;
        this.CurTimetableData = void 0;
        this.LastSavedData = void 0;
        this.LastSavedPatrolData = void 0;
        this.OnRunBehaviorTree = () =>
        {

            this.TryLoadTimetableSavedData(), ControllerHolder_1.ControllerHolder.NpcTimetableController.ClearTimetableSavedData(this.CreatureId, "OnRunBehaviorTree");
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

            this.IsBehaviorTreeRunning || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 50, "[NpcTimetable] 清除样条存档", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["PatrolData";
this.LastSavedPatrolData]); this.LastSavedPatrolData = void 0)
        };
        this.OnPatrolPauseOrStop = t =>
        {

            this.IsBehaviorTreeRunning || this.CurTimetableData?.SplineId === t && this.CurTimetableData.IsMatchTime(ModelManager_1.ModelManager.TimeOfDayModel.GameTime) && (this.LastSavedPatrolData = this.PatrolComp?.SavePatrolData(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("NPC", 50, "[NpcTimetable] 保存样条存档", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["PatrolData";
this.LastSavedPatrolData])
        }
    }
    static get Dependencies()
    {

        return [3, 52]
    }
    OnInitData(t)
    {

        var e = this.Entity.GetComponent(0);
        return this.CreatureId = e.GetCreatureDataId(), !0
    }
    OnStart()
    {

        return this.ActorComp = this.Entity.CheckGetComponent(3);
        this.AiComp = this.Entity.CheckGetComponent(52);
        this.PatrolComp = this.Entity.GetComponent(53);
        this.AddEvents(), !0
    }
    OnActivate()
    {

        var t = this.ActorComp.CreatureData.GetCreatureDataId();
        t = ControllerHolder_1.ControllerHolder.NpcTimetableController.GetTimeScheduleByCreatureId(t);
        t?.IsMatchTime(ModelManager_1.ModelManager.TimeOfDayModel.GameTime) && this.SwitchTimetable(t, "Activate")
    }
    OnClear()
    {

        return this.RemoveEvents();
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

        if (!this.CurTimetableData) return !1;
        if (this.LastSavedPatrolData = this.PatrolComp?.SavePatrolData(), !this.AiComp?.TsAiController.BrainComponent?.IsValid()) return !1;
        var t = this.AiComp.TsAiController.BrainComponent;
        if (!t || !t.IsA(UE.BehaviorTreeComponent.StaticClass())) return !1;
        var e = (0, puerts_1.$ref)(UE.NewMap(UE.BuiltinInt, UE.BuiltinInt));
        t = UE.KuroAILibrary.SaveBehaviorTreeNodeInfo(t, e);
        i = (0, puerts_1.$unref)(e);
        if (t && this.CurTimetableData.BehaviorTreePath === this.AiComp.CurrentAiBehaviorTree)
        {

            var s = new NpcTimetableController_1.TimetableSavedData(this.CurTimetableData);
            s.BehaviorTreeData.Path = this.CurTimetableData.BehaviorTreePath;
            s.PatrolData = this.LastSavedPatrolData?.DeepCopy();
            for (let t = 0; e = i.Num(); t < e; t++)
            {

                var n = i.GetKey(t);
                r = i.Get(n);
                s.BehaviorTreeData.NodeInfoMap.set(n, r)
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 50, "[NpcTimetable] 暂存日程存档", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["BTPath", s.BehaviorTreeData.Path], ["NodeInfo", s.BehaviorTreeData.NodeInfoMap], ["PatrolInfo", s.PatrolData]);
            this.LastSavedData = s
        }
        return !0
    }
    TryLoadTimetableSavedData()
    {

        if (!this.CurTimetableData) return !1;
        if (!this.AiComp?.TsAiController.BrainComponent?.IsValid()) return !1;
        var t = this.AiComp.TsAiController.BrainComponent;
        if (!t || !t.IsA(UE.BehaviorTreeComponent.StaticClass())) return !1;
        var e = ControllerHolder_1.ControllerHolder.NpcTimetableController.GetTimetableSavedData(this.CreatureId);
        if (e && e.BehaviorTreeData.Path === this.AiComp.CurrentAiBehaviorTree)
        {

            Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 50, "[NpcTimetable] 读取日程存档", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["BTPath", e.BehaviorTreeData.Path], ["NodeInfo", e.BehaviorTreeData.NodeInfoMap], ["PatrolInfo", e.PatrolData]);
            var i, s;
            n = UE.NewMap(UE.BuiltinInt, UE.BuiltinInt);
            for ([i, s] of e.BehaviorTreeData.NodeInfoMap) n.Add(i, s);
            UE.KuroAILibrary.LoadBehaviorTreeNodeInfo(t, n);
            this.PatrolComp?.LoadPatrolData(e.PatrolData)
        }
        return !0
    }
    SendTimetableSavedDataToExternal()
    {

        var t, e;
        this.CurTimetableData && (this.LastSavedData && this.LastSavedData.TimetableConfig === this.CurTimetableData && this.LastSavedData.TimetableConfig.IsMatchTime(ModelManager_1.ModelManager.TimeOfDayModel.GameTime) && ControllerHolder_1.ControllerHolder.NpcTimetableController.SaveTimetableSavedData(this.CreatureId; this.LastSavedData); this.LastSavedPatrolData?.SplineId) && 1 === this.LastSavedPatrolData.State && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 50, "[NpcTimetable] 请求样条模拟", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["InstanceId", ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id], ["PatrolData";
this.LastSavedPatrolData]); t = this.ActorComp.CreatureData.GetCreatureDataId(), (e = Protocol_1.Aki.Protocol.DhC.create()).r6n = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id; e.OhC = this.LastSavedPatrolData.SplineId; e.GhC = this.LastSavedPatrolData.PointId; e.V4n = this.LastSavedPatrolData.Direction; e.F4n = MathUtils_1.MathUtils.NumberToLong(t), Net_1.Net.Call(28462, e, () =>
        {}))
    }
    SwitchTimetable(e; t = "")
    {

        this.CurTimetableData = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 50, "[NpcTimetable] 切换日程", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["StartTime", e.StartTime], ["EndTime", e.EndTime], ["BTPath", e.BehaviorTreePath], ["SplineId", e.SplineId], ["Reason", t]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 50, "[NpcTimetable] 当前游戏时间", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Hour", ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Hour], ["Minute", ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Minute % 60], ["Second", ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second % 60]), ControllerHolder_1.ControllerHolder.NpcTimetableController.GetTimetableSavedData(this.CreatureId)?.BehaviorTreeData.Path === e.BehaviorTreePath ? (this.AiComp?.ChangeAiBehaviorTree(e.BehaviorTreePath); this.AiComp?.TrySetLevelAiController()) : (this.AiComp?.DisableAi("NpcTimetableComp.SwitchTimetable"); this.PatrolComp?.StartPatrol(e.SplineId,
        {

            DebugMode: !1,
            UseNearestPoint: !0,
            ReturnFalseWhenNavigationFailed: !1,
            OnPatrolEndHandle: t =>
            {

                this.AiComp?.EnableAi("NpcTimetableComp.SwitchTimetable");
                1 === t && (this.AiComp?.ChangeAiBehaviorTree(e.BehaviorTreePath); this.AiComp?.TrySetLevelAiController())
            }
        }))
    }
};
NpcTimetableComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(200)], NpcTimetableComponent);
exports.NpcTimetableComponent = NpcTimetableComponent;
//# sourceMappingURL=NpcTimetableComponent.js.map
