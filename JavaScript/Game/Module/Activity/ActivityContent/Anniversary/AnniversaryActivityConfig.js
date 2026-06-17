"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AnniversaryActivityConfig = void 0;
const AnniversaryEntranceAll_1 = require("../../../../../Core/Define/ConfigQuery/AnniversaryEntranceAll");
AnniversaryEntranceByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/AnniversaryEntranceByActivityId");
AnniversaryEntranceById_1 = require("../../../../../Core/Define/ConfigQuery/AnniversaryEntranceById");
PersonProgressCurveAll_1 = require("../../../../../Core/Define/ConfigQuery/PersonProgressCurveAll");
PersonProgressCurveById_1 = require("../../../../../Core/Define/ConfigQuery/PersonProgressCurveById");
WorldProgressCurveAll_1 = require("../../../../../Core/Define/ConfigQuery/WorldProgressCurveAll");
WorldProgressCurveById_1 = require("../../../../../Core/Define/ConfigQuery/WorldProgressCurveById");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class AnniversaryActivityConfig extends ConfigBase_1.ConfigBase
{

    GetAnniversaryEntranceAll()
    {

        return AnniversaryEntranceAll_1.configAnniversaryEntranceAll.GetConfigList()
    }
    GetPersonProgressCurveAll()
    {

        return PersonProgressCurveAll_1.configPersonProgressCurveAll.GetConfigList()
    }
    GetWorldProgressCurveAll()
    {

        return WorldProgressCurveAll_1.configWorldProgressCurveAll.GetConfigList()
    }
    GetAnniversaryEntranceById(r)
    {

        return AnniversaryEntranceById_1.configAnniversaryEntranceById.GetConfig(r)
    }
    GetAnniversaryEntranceByActivityId(r)
    {

        return AnniversaryEntranceByActivityId_1.configAnniversaryEntranceByActivityId.GetConfig(r)
    }
    GetPersonProgressCurveById(r)
    {

        return PersonProgressCurveById_1.configPersonProgressCurveById.GetConfig(r)
    }
    GetWorldProgressCurveById(r)
    {

        return WorldProgressCurveById_1.configWorldProgressCurveById.GetConfig(r)
    }
    GetWorldProgressCurveHadReward()
    {

        var r = WorldProgressCurveAll_1.configWorldProgressCurveAll.GetConfigList();
        if (r)
        {

            var e = [];
            for (const n of r) 0 < n.DropId && e.push(n);
            return e
        }
    }
}
exports.AnniversaryActivityConfig = AnniversaryActivityConfig;
//# sourceMappingURL=AnniversaryActivityConfig.js.map
