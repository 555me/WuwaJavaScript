"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckGameplayClosedSegment = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckGameplayClosedSegment extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, o)
    {
        var a = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        return (ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(a))?.InstType === Protocol_1.Aki.Protocol.i4s.Proto_NormalInstance ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 88, "[CheckGameplayClosedSegment]条件满足: 处于普通副本", ["条件Id", e.Id], ["副本Id", a]), !0) : !(!(a = ModelManager_1.ModelManager.InstanceDungeonModel.GetInstanceDungeonInfo()?.Tree) || !a.HasRunningTimers(void 0, ["WaitTime"]) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 88, "[CheckGameplayClosedSegment]条件满足: 行为树计时器运行中", ["条件Id", e.Id]), 0))
    }
}
exports.LevelConditionCheckGameplayClosedSegment = LevelConditionCheckGameplayClosedSegment;
//# sourceMappingURL=LevelConditionCheckGameplayClosedSegment.js.map
