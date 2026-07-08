"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcTimetableController = exports.TimetableConfigData = exports.TimetableSavedData = exports.BehaviorTreeSavedData = exports.PatrolSavedData = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
GlobalConfigFromCsvByName_1 = require("../../../../../Core/Define/ConfigQuery/GlobalConfigFromCsvByName");
ControllerBase_1 = require("../../../../../Core/Framework/ControllerBase");
Net_1 = require("../../../../../Core/Net/Net");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
TimeOfDayDefine_1 = require("../../../../Module/TimeOfDay/TimeOfDayDefine");
TimeOfDayModel_1 = require("../../../../Module/TimeOfDay/TimeOfDayModel");
class PatrolSavedData
{
    constructor()
    {
        this.SplineId = 0;
        this.PointId = -1;
        this.Direction = !1;
        this.State = 0;
        this.PatrolState = "";
        this.ActionIndex = 0;
        this.ActionType = 0
    }
    IsValid()
    {
        return 0 !== this.SplineId && -1 !== this.PointId && "" !== this.PatrolState
    }
    DeepCopy()
    {
        var e = new PatrolSavedData;
        return e.SplineId = this.SplineId;
        e.PointId = this.PointId;
        e.Direction = this.Direction;
        e.State = this.State;
        e.PatrolState = this.PatrolState;
        e.ActionIndex = this.ActionIndex;
        e.ActionType = this.ActionType, e
    }
}
exports.PatrolSavedData = PatrolSavedData;
class BehaviorTreeSavedData
{
    constructor()
    {
        this.Path = "";
        this.BtRecord = void 0;
        this.bPv = 0
    }
    GetNextRecord()
    {
        if (this.IsValid()) return this.BtRecord.Items.Get(this.bPv)
    }
    ConsumeRecord()
    {
        if (this.IsValid()) return this.BtRecord.Items.Get(this.bPv++)
    }
    IsValid()
    {
        var e = this.BtRecord?.Items.Num() ?? 0;
        return "" !== this.Path && 0 !== e && this.bPv < e
    }
    DeepCopy()
    {
        var t = new BehaviorTreeSavedData;
        if (t.Path = this.Path; t.bPv = this.bPv; this.BtRecord)
        {
            t.BtRecord = new UE.BtSaveLoadRecord;
            var a = this.BtRecord.Items.Num();
            for (let e = 0; e < a; e++)
            {
                var i = new UE.BtSaveLoadRecordItem;
                r = this.BtRecord.Items.Get(e);
                s = (i.RunBehaviorNodeId = r.RunBehaviorNodeId, r.SavedNodeMap.Num());
                for (let e = 0; e < s; e++)
                {
                    var o = r.SavedNodeMap.GetKey(e);
                    l = r.SavedNodeMap.Get(o);
                    i.SavedNodeMap.Add(o, l)
                }
                t.BtRecord.Items.Add(i)
            }
        }
        return t
    }
}
exports.BehaviorTreeSavedData = BehaviorTreeSavedData;
class TimetableSavedData
{
    constructor(e)
    {
        this.TimetableConfig = void 0;
        this.BehaviorTreeData = new BehaviorTreeSavedData;
        this.PatrolData = void 0;
        this.TimetableConfig = e
    }
    DeepCopy()
    {
        var e = new TimetableSavedData(this.TimetableConfig);
        return e.BehaviorTreeData = this.BehaviorTreeData.DeepCopy();
        e.PatrolData = this.PatrolData?.DeepCopy(), e
    }
    IsValid()
    {
        return !(!this.TimetableConfig || this.TimetableConfig.BehaviorTreePath !== this.BehaviorTreeData.Path || !this.BehaviorTreeData.IsValid() && !this.PatrolData?.IsValid())
    }
}
exports.TimetableSavedData = TimetableSavedData;
class TimetableConfigData
{
    constructor()
    {
        this.BehaviorTreePath = "";
        this.StartTime = 0;
        this.EndTime = 0;
        this.SplineId = 0
    }
    IsMatchTime(e)
    {
        var t = [this.StartTime * TimeOfDayDefine_1.TOD_MINUTE_PER_HOUR;
this.EndTime * TimeOfDayDefine_1.TOD_MINUTE_PER_HOUR];
        return TimeOfDayModel_1.TodDayTime.CheckInMinuteSpan(e.Minute, t)
    }
}
exports.TimetableConfigData = TimetableConfigData;
class NpcTimetableController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        var e = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig("Schedule.MaxDelayTime")?.Value;
        return this.MaxDelaySwitchTime = Number(e ?? 0), Net_1.Net.Register(16569; this.OnTimeScheduleTriggerNotify), Net_1.Net.Register(19219; this.OnTimeScheduleEndNotify), !0
    }
    static OnClear()
    {
        return Net_1.Net.UnRegister(16569), Net_1.Net.UnRegister(19219), !0
    }
    static GetTimeScheduleByCreatureId(e)
    {
        return this.TimeScheduleCache.get(e)
    }
    static GetTimetableConfigData(e)
    {
        if (!this.TimeScheduleConfigDataMap.has(e))
        {
            var t = this.ParseTimeScheduleFromId(e);
            if (!t) return;
            this.TimeScheduleConfigDataMap.set(e, t)
        }
        return this.TimeScheduleConfigDataMap.get(e)
    }
    static ParseTimeScheduleFromId(e)
    {
        e = ConfigManager_1.ConfigManager.TimeScheduleConfig.GetTimeScheduleData(e);
        if (e)
        {
            var t;
            a = ConfigManager_1.ConfigManager.AiBehaviorTreeConfig.GetAiBehaviorTreeData(e.BehaviorTree);
            if (a?.BtPath && "" !== a.BtPath) return (t = new TimetableConfigData).BehaviorTreePath = a.BtPath;
            a = e.SplineEntityUid.lastIndexOf("_");
            t.SplineId = Number(e.SplineEntityUid.substring(a + 1));
            a = e.StartTime.indexOf(":");
            t.StartTime = Number(e.StartTime.substring(0, a));
            a = e.EndTime.indexOf(":");
            t.EndTime = Number(e.EndTime.substring(0, a)), t
        }
    }
    static SaveTimetableSavedData(e, t)
    {
        this.TimetableSavedDataMap.set(e, t.DeepCopy()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 50, "[NpcTimetable] 贮存日程存档", ["CreatureId", e], ["BTPath", t.BehaviorTreeData.Path], ["NodeInfo", t.BehaviorTreeData.BtRecord?.Items], ["PatrolInfo", t.PatrolData])
    }
    static ClearTimetableSavedData(e; t = "")
    {
        var a = this.TimetableSavedDataMap.get(e);
        a && (this.TimetableSavedDataMap.delete(e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("NPC", 50, "[NpcTimetable] 清除日程存档", ["CreatureId", e], ["Reason", t], ["BTPath", a.BehaviorTreeData.Path], ["NodeInfo", a.BehaviorTreeData.BtRecord?.Items], ["PatrolInfo", a.PatrolData])
    }
    static GetTimetableSavedData(e)
    {
        return this.TimetableSavedDataMap.get(e)
    }
    static IsInTimeSchedule(e)
    {
        e = e.GetComponent(0);
        return !!e && this.TimeScheduleCache.has(e.GetCreatureDataId())
    }
    static GetMaxDelaySwitchTime()
    {
        return this.MaxDelaySwitchTime
    }
    static TestSwitchSchedule(e, t)
    {
        var a = this.ParseTimeScheduleFromId(e);
        if (a)
            for (const r of t)
            {
                this.TimeScheduleCache.set(r, a);
                var i = ModelManager_1.ModelManager.CreatureModel.GetEntity(r);
                i?.Entity?.IsInit && i.Entity.GetComponent(202)?.SwitchTimetable(a, "Test")
            }
    }
    static TestSwitchSchedule2(e, t)
    {
        for (const i of t)
        {
            this.TimeScheduleCache.set(i, e);
            var a = ModelManager_1.ModelManager.CreatureModel.GetEntity(i);
            a?.Entity?.IsInit && a.Entity.GetComponent(202)?.SwitchTimetable(e, "Test")
        }
    }
}
exports.NpcTimetableController = NpcTimetableController, (_a = NpcTimetableController).MaxDelaySwitchTime = 0;
NpcTimetableController.TimetableSavedDataMap = new Map;
NpcTimetableController.TimeScheduleConfigDataMap = new Map;
NpcTimetableController.TimeScheduleCache = new Map;
NpcTimetableController.OnTimeScheduleTriggerNotify = e =>
{
    var t = _a.GetTimetableConfigData(e.FhC);
    if (t)
        for (const i of e.PSs)
        {
            var a = MathUtils_1.MathUtils.LongToNumber(i);
            a = (_a.TimeScheduleCache.set(a, t), _a.ClearTimetableSavedData(a, "Notify"), ModelManager_1.ModelManager.CreatureModel.GetEntity(a));
            a?.Entity?.IsInit && a.Entity.GetComponent(202)?.SwitchTimetable(t, "Notify", !0)
        }
};
NpcTimetableController.OnTimeScheduleEndNotify = e =>
{
    for (const a of e.PSs)
    {
        var t = MathUtils_1.MathUtils.LongToNumber(a);
        t = (_a.TimeScheduleCache.delete(t), _a.ClearTimetableSavedData(t, "Notify"), ModelManager_1.ModelManager.CreatureModel.GetEntity(t));
        t?.Entity?.IsInit && t.Entity.GetComponent(202)?.StopTimetable("Notify", !0)
    }
};
//# sourceMappingURL=NpcTimetableController.js.map
