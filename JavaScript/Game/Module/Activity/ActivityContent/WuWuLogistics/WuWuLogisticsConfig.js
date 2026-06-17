"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WuWuLogisticsConfig = void 0;
const WuWuLogisticsDescByGroupId_1 = require("../../../../../Core/Define/ConfigQuery/WuWuLogisticsDescByGroupId");
WuWuLogisticsDescById_1 = require("../../../../../Core/Define/ConfigQuery/WuWuLogisticsDescById");
WuWuTaskPackageAll_1 = require("../../../../../Core/Define/ConfigQuery/WuWuTaskPackageAll");
WuWuTaskPackageById_1 = require("../../../../../Core/Define/ConfigQuery/WuWuTaskPackageById");
WuWuWeekTaskById_1 = require("../../../../../Core/Define/ConfigQuery/WuWuWeekTaskById");
WuWuWeekTaskByWrapId_1 = require("../../../../../Core/Define/ConfigQuery/WuWuWeekTaskByWrapId");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class WuWuLogisticsConfig extends ConfigBase_1.ConfigBase
{

    GetDescListByGroupId(e)
    {

        return WuWuLogisticsDescByGroupId_1.configWuWuLogisticsDescByGroupId.GetConfigList(e)
    }
    GetDescById(e)
    {

        return WuWuLogisticsDescById_1.configWuWuLogisticsDescById.GetConfig(e)
    }
    GetTaskPackageById(e)
    {

        return WuWuTaskPackageById_1.configWuWuTaskPackageById.GetConfig(e)
    }
    GetAllTaskPackage()
    {

        return WuWuTaskPackageAll_1.configWuWuTaskPackageAll.GetConfigList()
    }
    GetWeekTaskById(e)
    {

        return WuWuWeekTaskById_1.configWuWuWeekTaskById.GetConfig(e)
    }
    GetWeekTaskByWrapId(e)
    {

        return WuWuWeekTaskByWrapId_1.configWuWuWeekTaskByWrapId.GetConfigList(e)
    }
}
exports.WuWuLogisticsConfig = WuWuLogisticsConfig;
//# sourceMappingURL=WuWuLogisticsConfig.js.map
