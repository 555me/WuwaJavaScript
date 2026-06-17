"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.getInstanceDungeonEntranceViewGetterDataMap = exports.getInstanceDetectItemGetterDataMap = void 0;
const ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
let instanceDetectItemGetterDataMap = void 0,
    instanceDungeonEntranceViewGetterDataMap = void 0;
const getInstanceDetectItemGetterDataMap = () => instanceDetectItemGetterDataMap = instanceDetectItemGetterDataMap || {
        [22]: {
            SubtitleTextIdGetter: ActivityControllerHolder_1.ActivityControllerHolder.ActivityMowingRiskController
                .GetInstanceSubtitleTextIdByInstanceId,
            SubtitleArgsGetter: ActivityControllerHolder_1.ActivityControllerHolder.ActivityMowingRiskController
                .GetInstanceSubtitleArgsByInstanceId,
            CheckFinishedGetter: ActivityControllerHolder_1.ActivityControllerHolder.ActivityMowingRiskController
                .CheckInstanceFinishedByInstanceId
        },
        28: {
            SubtitleTextIdGetter: ActivityControllerHolder_1.ActivityControllerHolder.ActivitySolarSpeedController
                .GetInstanceSubtitleTextIdByInstanceId,
            SubtitleArgsGetter: ActivityControllerHolder_1.ActivityControllerHolder.ActivitySolarSpeedController
                .GetInstanceSubtitleArgsByInstanceId
        }
    },
    getInstanceDungeonEntranceViewGetterDataMap = (exports.getInstanceDetectItemGetterDataMap =
        getInstanceDetectItemGetterDataMap, () => instanceDungeonEntranceViewGetterDataMap =
        instanceDungeonEntranceViewGetterDataMap || {
            [12]: {
                DefaultSelectDataGetter: ActivityControllerHolder_1.ActivityControllerHolder
                    .ActivityMowingRiskController.GetEntranceViewDefaultSelectData
            }
        });
exports.getInstanceDungeonEntranceViewGetterDataMap = getInstanceDungeonEntranceViewGetterDataMap;
//# sourceMappingURL=InstanceDungeonMapDefine.js.map
