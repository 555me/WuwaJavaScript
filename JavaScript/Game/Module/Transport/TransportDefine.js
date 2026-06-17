"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.getRoadwayAutopilotSprintConfig = exports.getRoadZoneData = void 0;
const Log_1 = require("../../../Core/Common/Log");
RoadZoneConfigByMapId_1 = require("../../../Core/Define/ConfigQuery/RoadZoneConfigByMapId");

function getRoadZoneData(o)
{

    var e = [];
    t = RoadZoneConfigByMapId_1.configRoadZoneConfigByMapId.GetConfig(o);
    if (t)
        for (const r of t.PbDataId) e.push(Number(r));
    return 0 === e.length && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 61, "读取RoadZone文件为空", ["MapId", o]), e
}

function getRoadwayAutopilotSprintConfig(o)
{

    if (o && o.bEnable) switch (o.PavedRoadConfig)
    {

        case 0:
            return 0;
        case 1:
            return 1;
        case 2:
            return 2
    }
    return 0
}
exports.getRoadZoneData = getRoadZoneData;
exports.getRoadwayAutopilotSprintConfig = getRoadwayAutopilotSprintConfig;
//# sourceMappingURL=TransportDefine.js.map
