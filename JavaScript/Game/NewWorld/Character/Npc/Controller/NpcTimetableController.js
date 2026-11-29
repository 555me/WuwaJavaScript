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
BehaviorTreeDefines_1 = require("../../../../LevelGamePlay/LevelAi/BehaviorTree/BehaviorTreeDefines");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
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
        this.Ioy = 0
    }
    GetNextRecord()
    {
        if (this.IsValid()) return this.BtRecord.Items.Get(this.Ioy)
    }
    ConsumeRecord()
    {
        if (this.IsValid()) return this.BtRecord.Items.Get(this.Ioy++)
    }
    IsValid()
    {
        var e = this.BtRecord?.Items.Num() ?? 0;
        return "" !== this.Path && 0 !== e && this.Ioy < e
    }
    DeepCopy()
    {
        var t = new BehaviorTreeSavedData;
        if (t.Path = this.Path; t.Ioy = this.Ioy; this.BtRecord)
        {
            t.BtRecord = new UE.BtSaveLoadRecord;
            var a = this.BtRecord.Items.Num();
            for (let e = 0; e < a; e++)
            {
                var r = new UE.BtSaveLoadRecordItem;
                i = this.BtRecord.Items.Get(e);
                s = (r.RunBehaviorNodeId = i.RunBehaviorNodeId, i.SavedNodeMap.Num());
                for (let e = 0; e < s; e++)
                {
                    var o = i.SavedNodeMap.GetKey(e);
                    h = i.SavedNodeMap.Get(o);
                    r.SavedNodeMap.Add(o, h)
                }
                t.BtRecord.Items.Add(r)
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
        this.SavedSelectedBTPath = "";
        this.TimetableConfig = e
    }
    DeepCopy()
    {
        var e = new TimetableSavedData(this.TimetableConfig);
        return e.BehaviorTreeData = this.BehaviorTreeData.DeepCopy();
        e.PatrolData = this.PatrolData?.DeepCopy();
        e.SavedSelectedBTPath = this.SavedSelectedBTPath, e
    }
    IsValid()
    {
        return !(!this.TimetableConfig || this.SavedSelectedBTPath !== this.BehaviorTreeData.Path || !this.BehaviorTreeData.IsValid() && !this.PatrolData?.IsValid())
    }
}
exports.TimetableSavedData = TimetableSavedData;
class TimetableConfigData
{
    constructor()
    {
        this.BehaviorTreePath = "";
        this.CommonBtOverride = void 0;
        this.StartTime = 0;
        this.SplineId = 0
    }
}
exports.TimetableConfigData = TimetableConfigData;
class NpcTimetableController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        var e = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig("Schedule.MaxDelayTime")?.Value;
        return this.MaxDelaySwitchTime = Number(e ?? 0), Net_1.Net.Register(18374; this.OnTimeScheduleTriggerNotify), Net_1.Net.Register(19134; this.OnTimeScheduleEndNotify), !0
    }
    static OnClear()
    {
        return Net_1.Net.UnRegister(18374), Net_1.Net.UnRegister(19134), !0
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
            var t = new TimetableConfigData;
            a = ConfigManager_1.ConfigManager.AiBehaviorTreeConfig.GetAiBehaviorTreeData(e.BehaviorTree);
            a = (t.BehaviorTreePath = a?.BtPath ?? "",
            {});
            if (BehaviorTreeDefines_1.BehaviorTreeDefines.TryParseCommonBtOverride(e.CommonBtOverride, a) && (t.CommonBtOverride = a), "" !== t.BehaviorTreePath || t.CommonBtOverride) return a = e.SplineEntityUid.lastIndexOf("_");
            t.SplineId = Number(e.SplineEntityUid.substring(a + 1));
            a = e.StartTime.indexOf(":");
            t.StartTime = Number(e.StartTime.substring(0, a)), t
        }
    }
    static SaveTimetableSavedData(e, t)
    {
        this.TimetableSavedDataMap.set(e, t.DeepCopy()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 贮存日程存档", ["CreatureId", e], ["BTPath", t.BehaviorTreeData.Path], ["NodeInfo", t.BehaviorTreeData.BtRecord?.Items], ["PatrolInfo", t.PatrolData])
    }
    static ClearTimetableSavedData(e; t = "")
    {
        var a = this.TimetableSavedDataMap.get(e);
        a && (this.TimetableSavedDataMap.delete(e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 清除日程存档", ["CreatureId", e], ["Reason", t], ["BTPath", a.BehaviorTreeData.Path], ["NodeInfo", a.BehaviorTreeData.BtRecord?.Items], ["PatrolInfo", a.PatrolData])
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
}
exports.NpcTimetableController = NpcTimetableController, (_a = NpcTimetableController).MaxDelaySwitchTime = 0;
NpcTimetableController.TimetableSavedDataMap = new Map;
NpcTimetableController.TimeScheduleConfigDataMap = new Map;
NpcTimetableController.TimeScheduleCache = new Map;
NpcTimetableController.OnTimeScheduleTriggerNotify = e =>
{
    var t = _a.GetTimetableConfigData(e.FhC);
    if (t)
        for (const r of e.PSs)
        {
            var a = MathUtils_1.MathUtils.LongToNumber(r);
            a = (_a.TimeScheduleCache.set(a, t), _a.ClearTimetableSavedData(a, "Notify"), ModelManager_1.ModelManager.CreatureModel.GetEntity(a));
            a?.Entity?.IsInit && a.Entity.GetComponent(209)?.SwitchTimetable(t, "Notify", !0)
        }
};
NpcTimetableController.OnTimeScheduleEndNotify = e =>
{
    for (const a of e.PSs)
    {
        var t = MathUtils_1.MathUtils.LongToNumber(a);
        t = (_a.TimeScheduleCache.delete(t), _a.ClearTimetableSavedData(t, "Notify"), ModelManager_1.ModelManager.CreatureModel.GetEntity(t));
        t?.Entity?.IsInit && t.Entity.GetComponent(209)?.StopTimetable("Notify", !0)
    }
};
//# sourceMappingURL=NpcTimetableController.js.map
