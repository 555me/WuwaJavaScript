"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckGameplayClosedSegment = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckGameplayClosedSegment extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, r)
    {
        var o = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        return (ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(o))?.InstType === Protocol_1.Aki.Protocol.i4s.Proto_NormalInstance || (o = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), !!ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(o)?.GetComponent(248)?.IsOnVehicle) || !(!(o = ModelManager_1.ModelManager.InstanceDungeonModel.GetInstanceDungeonInfo()?.Tree) || !o.HasRunningTimers(void 0, ["WaitTime"]))
    }
}
exports.LevelConditionCheckGameplayClosedSegment = LevelConditionCheckGameplayClosedSegment;
//# sourceMappingURL=LevelConditionCheckGameplayClosedSegment.js.map
