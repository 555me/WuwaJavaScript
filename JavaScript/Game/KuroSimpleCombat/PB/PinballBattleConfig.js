"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballBattleConfig = void 0;
const PinballAttrAll_1 = require("../../../Core/Define/ConfigQuery/PinballAttrAll");
PinballAttrById_1 = require("../../../Core/Define/ConfigQuery/PinballAttrById");
PinballCommonItemById_1 = require("../../../Core/Define/ConfigQuery/PinballCommonItemById");
PinballCreatureAll_1 = require("../../../Core/Define/ConfigQuery/PinballCreatureAll");
PinballCreatureById_1 = require("../../../Core/Define/ConfigQuery/PinballCreatureById");
PinballDamageAll_1 = require("../../../Core/Define/ConfigQuery/PinballDamageAll");
PinballDeathrattleById_1 = require("../../../Core/Define/ConfigQuery/PinballDeathrattleById");
PinballEffectById_1 = require("../../../Core/Define/ConfigQuery/PinballEffectById");
PinballEntityTestById_1 = require("../../../Core/Define/ConfigQuery/PinballEntityTestById");
PinballEntityTestByMapId_1 = require("../../../Core/Define/ConfigQuery/PinballEntityTestByMapId");
PinballMonsterAttrAll_1 = require("../../../Core/Define/ConfigQuery/PinballMonsterAttrAll");
PinballRoleConfigById_1 = require("../../../Core/Define/ConfigQuery/PinballRoleConfigById");
PinballRoleLevelConfigByGroupIdAndLevel_1 = require("../../../Core/Define/ConfigQuery/PinballRoleLevelConfigByGroupIdAndLevel");
PinballRoleLevelConfigById_1 = require("../../../Core/Define/ConfigQuery/PinballRoleLevelConfigById");
PinballWeaponAttrById_1 = require("../../../Core/Define/ConfigQuery/PinballWeaponAttrById");
PinballWeaponConfigById_1 = require("../../../Core/Define/ConfigQuery/PinballWeaponConfigById");
PinballWeaponMainEntryById_1 = require("../../../Core/Define/ConfigQuery/PinballWeaponMainEntryById");
PinballWeaponSubEntryById_1 = require("../../../Core/Define/ConfigQuery/PinballWeaponSubEntryById");
PinballWorldConfigById_1 = require("../../../Core/Define/ConfigQuery/PinballWorldConfigById");
PinballWorldConfigByMapId_1 = require("../../../Core/Define/ConfigQuery/PinballWorldConfigByMapId");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class PinballBattleConfig extends ConfigBase_1.ConfigBase
{

    OnInit()
    {

        return !0
    }
    OnClear()
    {

        return !0
    }
    GetWorldConfig(e)
    {

        return PinballWorldConfigById_1.configPinballWorldConfigById.GetConfig(e)
    }
    GetWorldConfigByMapId(e)
    {

        e = PinballWorldConfigByMapId_1.configPinballWorldConfigByMapId.GetConfigList(e);
        if (e) return e[0]
    }
    GetWorldEntities(e)
    {

        return PinballEntityTestByMapId_1.configPinballEntityTestByMapId.GetConfigList(e)
    }
    GetWorldEntityById(e)
    {

        return PinballEntityTestById_1.configPinballEntityTestById.GetConfig(e)
    }
    GetCreatureConfigById(e)
    {

        return PinballCreatureById_1.configPinballCreatureById.GetConfig(e)
    }
    GetAllCreatureConfigs()
    {

        return PinballCreatureAll_1.configPinballCreatureAll.GetConfigList()
    }
    GetAllDamageConfigs()
    {

        return PinballDamageAll_1.configPinballDamageAll.GetConfigList()
    }
    GetAttrConfig(e)
    {

        return PinballAttrById_1.configPinballAttrById.GetConfig(e)
    }
    GetAllAttrConfigs()
    {

        return PinballAttrAll_1.configPinballAttrAll.GetConfigList()
    }
    GetAllMonsterAttrConfigs()
    {

        return PinballMonsterAttrAll_1.configPinballMonsterAttrAll.GetConfigList()
    }
    GetRoleConfig(e)
    {

        return PinballRoleConfigById_1.configPinballRoleConfigById.GetConfig(e)
    }
    GetLevelConfig(e, n)
    {

        return PinballRoleLevelConfigByGroupIdAndLevel_1.configPinballRoleLevelConfigByGroupIdAndLevel.GetConfig(e, n)
    }
    GetRoleLevelConfig(e)
    {

        return PinballRoleLevelConfigById_1.configPinballRoleLevelConfigById.GetConfig(e)
    }
    GetWeaponConfig(e)
    {

        return PinballWeaponConfigById_1.configPinballWeaponConfigById.GetConfig(e)
    }
    GetWeaponMainEntryConfig(e)
    {

        return PinballWeaponMainEntryById_1.configPinballWeaponMainEntryById.GetConfig(e)
    }
    GetWeaponSubEntryConfig(e)
    {

        return PinballWeaponSubEntryById_1.configPinballWeaponSubEntryById.GetConfig(e)
    }
    GetWeaponAttrConfig(e)
    {

        return PinballWeaponAttrById_1.configPinballWeaponAttrById.GetConfig(e)
    }
    GetCommonItemConfigByConfigId(e)
    {

        return PinballCommonItemById_1.configPinballCommonItemById.GetConfig(e)
    }
    GetDeathrattleConfig(e)
    {

        return PinballDeathrattleById_1.configPinballDeathrattleById.GetConfig(e)
    }
    GetEffectConfig(e)
    {

        return PinballEffectById_1.configPinballEffectById.GetConfig(e)
    }
}
exports.PinballBattleConfig = PinballBattleConfig;
//# sourceMappingURL=PinballBattleConfig.js.map
