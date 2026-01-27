"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.instanceDungeonEntranceViewGetterDataMap = exports.instanceDetectItemGetterDataMap = void 0;
const ActivityMowingRiskController_1 = require("../../Activity/ActivityContent/MowingRisk/Controller/ActivityMowingRiskController"),
    ActivitySolarSpeedController_1 = require("../../Activity/ActivityContent/SolarisSpeed/Controller/ActivitySolarSpeedController");
exports.instanceDetectItemGetterDataMap = {
    [22]: {
        SubtitleTextIdGetter: ActivityMowingRiskController_1.ActivityMowingRiskController.GetInstanceSubtitleTextIdByInstanceId,
        SubtitleArgsGetter: ActivityMowingRiskController_1.ActivityMowingRiskController.GetInstanceSubtitleArgsByInstanceId,
        CheckFinishedGetter: ActivityMowingRiskController_1.ActivityMowingRiskController.CheckInstanceFinishedByInstanceId
    },
    28: {
        SubtitleTextIdGetter: ActivitySolarSpeedController_1.ActivitySolarSpeedController.GetInstanceSubtitleTextIdByInstanceId,
        SubtitleArgsGetter: ActivitySolarSpeedController_1.ActivitySolarSpeedController.GetInstanceSubtitleArgsByInstanceId
    }
}, exports.instanceDungeonEntranceViewGetterDataMap = {
    [12]: {
        DefaultSelectDataGetter: ActivityMowingRiskController_1.ActivityMowingRiskController.GetEntranceViewDefaultSelectData
    }
};
//# sourceMappingURL=InstanceDungeonMapDefine.js.map