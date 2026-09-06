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
        var r;
        return !!this.fIS(e) || !!(r = this.CIS()) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 88, "[CheckGameplayClosedSegment]条件满足: 行为树计时器运行中", ["条件Id", e.Id], ["行为树配置Id", r.TreeConfigId], ["行为树Id", r.TreeIncId]), !0)
    }
    fIS(e)
    {
        var o = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        return (ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(o))?.InstType === Protocol_1.Aki.Protocol.i4s.Proto_NormalInstance && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 88, "[CheckGameplayClosedSegment]条件满足: 处于普通副本", ["条件Id", e.Id], ["副本Id", o]), !0)
    }
    CIS()
    {
        var e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetAllBehaviorTrees();
        if (e)
            for (var [, o] of e)
                if (o.HasRunningTimers(void 0, ["WaitTime"])) return o
    }
}
exports.LevelConditionCheckGameplayClosedSegment = LevelConditionCheckGameplayClosedSegment;
//# sourceMappingURL=LevelConditionCheckGameplayClosedSegment.js.map
