"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeConfig = void 0;
const RoverRogueActivityById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueActivityById");
RoverRogueBlessAll_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueBlessAll");
RoverRogueBlessById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueBlessById");
RoverRogueBlessGroupById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueBlessGroupById");
RoverRogueBlessRoleAll_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueBlessRoleAll");
RoverRogueBlessRoleById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueBlessRoleById");
RoverRogueBlessRoleByUnlockInsId_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueBlessRoleByUnlockInsId");
RoverRogueCurrencyById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueCurrencyById");
RoverRogueEffectById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueEffectById");
RoverRogueEventChoiceById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueEventChoiceById");
RoverRogueInsAll_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueInsAll");
RoverRogueInsByInstId_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueInsByInstId");
RoverRogueItemAll_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueItemAll");
RoverRogueItemById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueItemById");
RoverRogueLootByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueLootByActivityId");
RoverRogueLootById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueLootById");
RoverRogueQualityAll_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueQualityAll");
RoverRogueQualityById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueQualityById");
RoverRogueRewardById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueRewardById");
RoverRogueRoadByRoadType_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueRoadByRoadType");
RoverRogueRoleById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueRoleById");
RoverRogueRoleEnhanceAll_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueRoleEnhanceAll");
RoverRogueRoleEnhanceById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueRoleEnhanceById");
RoverRogueRoleTypeAll_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueRoleTypeAll");
RoverRogueRoomById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueRoomById");
RoverRogueRoomTypeById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueRoomTypeById");
RoverRogueTalentTreeAll_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueTalentTreeAll");
RoverRogueTalentTreeById_1 = require("../../../../../Core/Define/ConfigQuery/RoverRogueTalentTreeById");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class RoverlikeConfig extends ConfigBase_1.ConfigBase
{
    GetActivityParamConfig(e)
    {
        return RoverRogueActivityById_1.configRoverRogueActivityById.GetConfig(e)
    }
    GetRoleConfig(e)
    {
        return RoverRogueRoleById_1.configRoverRogueRoleById.GetConfig(e)
    }
    GetInsConfig(e)
    {
        return RoverRogueInsByInstId_1.configRoverRogueInsByInstId.GetConfig(e)
    }
    GetInsConfigList()
    {
        return RoverRogueInsAll_1.configRoverRogueInsAll.GetConfigList() ?? []
    }
    GetBlessConfig(e)
    {
        return RoverRogueBlessById_1.configRoverRogueBlessById.GetConfig(e)
    }
    GetBlessConfigList()
    {
        return RoverRogueBlessAll_1.configRoverRogueBlessAll.GetConfigList() ?? []
    }
    GetBlessGroupConfig(e)
    {
        return RoverRogueBlessGroupById_1.configRoverRogueBlessGroupById.GetConfig(e)
    }
    GetBlessRoleConfig(e)
    {
        return RoverRogueBlessRoleById_1.configRoverRogueBlessRoleById.GetConfig(e)
    }
    GetBlessRoleConfigListByUnlockInsId(e)
    {
        return RoverRogueBlessRoleByUnlockInsId_1.configRoverRogueBlessRoleByUnlockInsId.GetConfigList(e) ?? []
    }
    GetBlessRoleConfigList()
    {
        return RoverRogueBlessRoleAll_1.configRoverRogueBlessRoleAll.GetConfigList() ?? []
    }
    GetRoleEnhanceConfig(e)
    {
        return RoverRogueRoleEnhanceById_1.configRoverRogueRoleEnhanceById.GetConfig(e)
    }
    GetRoleEnhanceConfigList()
    {
        return RoverRogueRoleEnhanceAll_1.configRoverRogueRoleEnhanceAll.GetConfigList() ?? []
    }
    GetRoleTypeConfigList()
    {
        return (RoverRogueRoleTypeAll_1.configRoverRogueRoleTypeAll.GetConfigList() ?? []).slice().sort((e, o) => e.Id - o.Id)
    }
    GetRoleTypeConfig(o)
    {
        return this.GetRoleTypeConfigList().find(e => e.Id === o)
    }
    GetTalentTreeConfig(e)
    {
        return RoverRogueTalentTreeById_1.configRoverRogueTalentTreeById.GetConfig(e)
    }
    GetItemConfig(e)
    {
        return RoverRogueItemById_1.configRoverRogueItemById.GetConfig(e)
    }
    GetItemConfigList()
    {
        return RoverRogueItemAll_1.configRoverRogueItemAll.GetConfigList() ?? []
    }
    GetLootConfig(e)
    {
        return RoverRogueLootById_1.configRoverRogueLootById.GetConfig(e)
    }
    GetLootConfigListByActivityId(e)
    {
        return RoverRogueLootByActivityId_1.configRoverRogueLootByActivityId.GetConfigList(e) ?? []
    }
    GetEffectConfig(e)
    {
        return RoverRogueEffectById_1.configRoverRogueEffectById.GetConfig(e)
    }
    GetQualityConfig(e)
    {
        return RoverRogueQualityById_1.configRoverRogueQualityById.GetConfig(e)
    }
    GetQualityConfigList()
    {
        return (RoverRogueQualityAll_1.configRoverRogueQualityAll.GetConfigList() ?? []).slice().sort((e, o) => e.Id - o.Id)
    }
    GetRewardConfig(e)
    {
        return RoverRogueRewardById_1.configRoverRogueRewardById.GetConfig(e)
    }
    GetEventChoiceConfig(e)
    {
        return RoverRogueEventChoiceById_1.configRoverRogueEventChoiceById.GetConfig(e)
    }
    GetRoomConfig(e)
    {
        return RoverRogueRoomById_1.configRoverRogueRoomById.GetConfig(e)
    }
    GetRoomTypeConfig(e)
    {
        return RoverRogueRoomTypeById_1.configRoverRogueRoomTypeById.GetConfig(e)
    }
    GetTalentTreeConfigList()
    {
        return RoverRogueTalentTreeAll_1.configRoverRogueTalentTreeAll.GetConfigList() ?? []
    }
    GetAllLevelById(e)
    {
        var o = [];
        r = 0 < e;
        for (const R of this.GetInsConfigList() ?? []) r && R.ActivityId !== e || o.push(R);
        return o
    }
    GetRoadByRoadType(e)
    {
        return RoverRogueRoadByRoadType_1.configRoverRogueRoadByRoadType.GetConfigList(e) ?? []
    }
    GetCurrencyConfig(e)
    {
        return RoverRogueCurrencyById_1.configRoverRogueCurrencyById.GetConfig(e)
    }
}
exports.RoverlikeConfig = RoverlikeConfig;
//# sourceMappingURL=RoverlikeConfig.js.map
