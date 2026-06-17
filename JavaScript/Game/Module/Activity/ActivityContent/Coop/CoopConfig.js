"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CoopConfig = void 0;
const CoopRoleByRoleId_1 = require("../../../../../Core/Define/ConfigQuery/CoopRoleByRoleId");
CoopRoleLevelAllLevelData_1 = require("../../../../../Core/Define/ConfigQuery/CoopRoleLevelAllLevelData");
CoopRoleLevelByID_1 = require("../../../../../Core/Define/ConfigQuery/CoopRoleLevelByID");
CoopSpRewardById_1 = require("../../../../../Core/Define/ConfigQuery/CoopSpRewardById");
CoopSpRewardListByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/CoopSpRewardListByActivityId");
CoopTaskConfigByID_1 = require("../../../../../Core/Define/ConfigQuery/CoopTaskConfigByID");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class CoopConfig extends ConfigBase_1.ConfigBase
{

    GetCoopConfigById(e)
    {

        return CoopRoleLevelByID_1.configCoopRoleLevelByID.GetConfig(e)
    }
    GetCoopConfigAllLevel(e, o)
    {

        return CoopRoleLevelAllLevelData_1.configCoopRoleLevelAllLevelData.GetConfigList(e, o)
    }
    GetCoopRoleConfigByRoleId(e)
    {

        return CoopRoleByRoleId_1.configCoopRoleByRoleId.GetConfig(e)
    }
    GetCoopSpRewardConfigById(e)
    {

        return CoopSpRewardById_1.configCoopSpRewardById.GetConfig(e)
    }
    GetCoopSpRewardConfigByActivityId(e)
    {

        return CoopSpRewardListByActivityId_1.configCoopSpRewardListByActivityId.GetConfigList(e)
    }
    GetCoopTaskConfigById(e)
    {

        return CoopTaskConfigByID_1.configCoopTaskConfigByID.GetConfig(e)
    }
}
exports.CoopConfig = CoopConfig;
//# sourceMappingURL=CoopConfig.js.map
