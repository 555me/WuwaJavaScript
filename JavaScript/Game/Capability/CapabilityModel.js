"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CapabilityModel = void 0;
const Info_1 = require("../../Core/Common/Info");
ModelBase_1 = require("../../Core/Framework/ModelBase");
CapabilityDebugger_1 = require("./CapabilityDebugger");
CapabilityTimelineDebugger_1 = require("./Editor/CapabilityTimelineDebugger");
class CapabilityModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.GameObjects = new Set;
        this.Debugger = new CapabilityDebugger_1.CapabilityDebugger;
        this.TimelineDebugger = void 0;
        this.RegisteredTickGroups = new Map;
        this.ScheduleGeneration = 0;
        this.GroupScheduleCache = new Map;
        this.GroupScheduleCacheGeneration = -1;
        this.HostDefaultScheduleCache = new WeakMap
    }
    BumpScheduleGeneration()
    {
        this.ScheduleGeneration++
    }
    D$0()
    {
        this.Debugger.Clear(), Info_1.Info.IsBuildShipping || (this.TimelineDebugger?.Hide(); this.TimelineDebugger = void 0)
    }
    OnInit()
    {
        return Info_1.Info.IsBuildShipping || (this.TimelineDebugger = new CapabilityTimelineDebugger_1.CapabilityTimelineDebugger(this.Debugger); this.TimelineDebugger.SetWindowSeconds(20)), !0
    }
    OnLeaveLevel()
    {
        return this.D$0(), !0
    }
    OnChangeMode()
    {
        return this.D$0(), !0
    }
    OnClear()
    {
        return this.D$0(), !0
    }
}
exports.CapabilityModel = CapabilityModel;
//# sourceMappingURL=CapabilityModel.js.map
