"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballConfig = void 0;
const PinballActivityByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/PinballActivityByActivityId");
PinballAttrById_1 = require("../../../../../Core/Define/ConfigQuery/PinballAttrById");
PinballAvgStyleConfigById_1 = require("../../../../../Core/Define/ConfigQuery/PinballAvgStyleConfigById");
PinballBdConfigById_1 = require("../../../../../Core/Define/ConfigQuery/PinballBdConfigById");
PinballBuffConfigAll_1 = require("../../../../../Core/Define/ConfigQuery/PinballBuffConfigAll");
PinballBuffConfigById_1 = require("../../../../../Core/Define/ConfigQuery/PinballBuffConfigById");
PinballChapterConfigById_1 = require("../../../../../Core/Define/ConfigQuery/PinballChapterConfigById");
PinballClassConfigById_1 = require("../../../../../Core/Define/ConfigQuery/PinballClassConfigById");
PinballDailyConfigAll_1 = require("../../../../../Core/Define/ConfigQuery/PinballDailyConfigAll");
PinballLevelConfigById_1 = require("../../../../../Core/Define/ConfigQuery/PinballLevelConfigById");
PinballLevelConfigByShowRoleId_1 = require("../../../../../Core/Define/ConfigQuery/PinballLevelConfigByShowRoleId");
PinballLevelTargetById_1 = require("../../../../../Core/Define/ConfigQuery/PinballLevelTargetById");
PinballMonsterById_1 = require("../../../../../Core/Define/ConfigQuery/PinballMonsterById");
PinballMonsterRiskTypeById_1 = require("../../../../../Core/Define/ConfigQuery/PinballMonsterRiskTypeById");
PinballMonsterSkillDisplayById_1 = require("../../../../../Core/Define/ConfigQuery/PinballMonsterSkillDisplayById");
PinballMonsterTypeById_1 = require("../../../../../Core/Define/ConfigQuery/PinballMonsterTypeById");
PinballPropertyIndexById_1 = require("../../../../../Core/Define/ConfigQuery/PinballPropertyIndexById");
PinballRankAll_1 = require("../../../../../Core/Define/ConfigQuery/PinballRankAll");
PinballRankById_1 = require("../../../../../Core/Define/ConfigQuery/PinballRankById");
PinballRankByTower_1 = require("../../../../../Core/Define/ConfigQuery/PinballRankByTower");
PinballRoleConfigAll_1 = require("../../../../../Core/Define/ConfigQuery/PinballRoleConfigAll");
PinballRoleConfigByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/PinballRoleConfigByActivityId");
PinballRoleConfigById_1 = require("../../../../../Core/Define/ConfigQuery/PinballRoleConfigById");
PinballRoleLevelConfigByGroupId_1 = require("../../../../../Core/Define/ConfigQuery/PinballRoleLevelConfigByGroupId");
PinballRoleLevelConfigByGroupIdAndLevel_1 = require("../../../../../Core/Define/ConfigQuery/PinballRoleLevelConfigByGroupIdAndLevel");
PinballSkillDisplayConfigById_1 = require("../../../../../Core/Define/ConfigQuery/PinballSkillDisplayConfigById");
PinballSpawnConfigById_1 = require("../../../../../Core/Define/ConfigQuery/PinballSpawnConfigById");
PinballTaskById_1 = require("../../../../../Core/Define/ConfigQuery/PinballTaskById");
PinballWaveConfigById_1 = require("../../../../../Core/Define/ConfigQuery/PinballWaveConfigById");
PinballWaveConfigByLevel_1 = require("../../../../../Core/Define/ConfigQuery/PinballWaveConfigByLevel");
PinballWeaponAttrById_1 = require("../../../../../Core/Define/ConfigQuery/PinballWeaponAttrById");
PinballWeaponConfigById_1 = require("../../../../../Core/Define/ConfigQuery/PinballWeaponConfigById");
PinballWeaponMainEntryById_1 = require("../../../../../Core/Define/ConfigQuery/PinballWeaponMainEntryById");
PinballWeaponQualityById_1 = require("../../../../../Core/Define/ConfigQuery/PinballWeaponQualityById");
PinballWeaponSubEntryById_1 = require("../../../../../Core/Define/ConfigQuery/PinballWeaponSubEntryById");
PinballWeaponTypeById_1 = require("../../../../../Core/Define/ConfigQuery/PinballWeaponTypeById");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class PinballConfig extends ConfigBase_1.ConfigBase
{

    GetPinballActivityConfigByActivityId(e)
    {

        return PinballActivityByActivityId_1.configPinballActivityByActivityId.GetConfig(e)
    }
    GetPinballRoleConfigById(e)
    {

        return PinballRoleConfigById_1.configPinballRoleConfigById.GetConfig(e)
    }
    GetPinballRoleIdList()
    {

        var e = [];
        for (const n of PinballRoleConfigAll_1.configPinballRoleConfigAll.GetConfigList() ?? []) e.push(n.Id);
        return e
    }
    GetPinballChapterConfigById(e)
    {

        return PinballChapterConfigById_1.configPinballChapterConfigById.GetConfig(e)
    }
    GetPinballLevelConfigById(e)
    {

        return PinballLevelConfigById_1.configPinballLevelConfigById.GetConfig(e)
    }
    GetAllPinballDailyConfigList()
    {

        return PinballDailyConfigAll_1.configPinballDailyConfigAll.GetConfigList() ?? []
    }
    GetPinballLevelTargetConfigById(e)
    {

        return PinballLevelTargetById_1.configPinballLevelTargetById.GetConfig(e)
    }
    GetPinballLevelConfigByRoleId(e)
    {

        return PinballLevelConfigByShowRoleId_1.configPinballLevelConfigByShowRoleId.GetConfig(e)
    }
    CovertOptionIndexToText(e)
    {

        switch (e)
        {

            case 0:
                return "A.";
            case 1:
                return "B.";
            case 2:
                return "C.";
            default:
                return ""
        }
    }
    GetPinballBuffConfigById(e)
    {

        return PinballBuffConfigById_1.configPinballBuffConfigById.GetConfig(e)
    }
    GetPinballBroadcastBuffIdAll()
    {

        var e = PinballBuffConfigAll_1.configPinballBuffConfigAll.GetConfigList();
        if (e) return e.map(e => e.BuffId)
    }
    GetPinballWeaponConfigById(e)
    {

        return PinballWeaponConfigById_1.configPinballWeaponConfigById.GetConfig(e)
    }
    GetPinballMonsterConfigById(e)
    {

        return PinballMonsterById_1.configPinballMonsterById.GetConfig(e)
    }
    GetPinballMonsterTypeConfigById(e)
    {

        return PinballMonsterTypeById_1.configPinballMonsterTypeById.GetConfig(e)
    }
    GetPinballWeaponMainEntryConfigById(e)
    {

        return PinballWeaponMainEntryById_1.configPinballWeaponMainEntryById.GetConfig(e)
    }
    GetPinballWeaponSubEntryConfigById(e)
    {

        return PinballWeaponSubEntryById_1.configPinballWeaponSubEntryById.GetConfig(e)
    }
    GetPinballWeaponAttrConfigById(e)
    {

        return PinballWeaponAttrById_1.configPinballWeaponAttrById.GetConfig(e)
    }
    GetPinballWeaponQualityConfigById(e)
    {

        return PinballWeaponQualityById_1.configPinballWeaponQualityById.GetConfig(e)
    }
    GetPinballWeaponTypeConfigById(e)
    {

        e = PinballWeaponTypeById_1.configPinballWeaponTypeById.GetConfig(e);
        if (e) return e
    }
    GetPinballWeaponTypeName(e)
    {

        e = PinballWeaponTypeById_1.configPinballWeaponTypeById.GetConfig(e);
        if (e) return e.Name
    }
    GetPinballRoleBdConfigById(e)
    {

        return PinballBdConfigById_1.configPinballBdConfigById.GetConfig(e)
    }
    GetPinballRoleConfigListByActivityId(e)
    {

        return PinballRoleConfigByActivityId_1.configPinballRoleConfigByActivityId.GetConfigList(e)
    }
    GetPinballRoleLevelConfigByGroupIdAndLevel(e, n)
    {

        return PinballRoleLevelConfigByGroupIdAndLevel_1.configPinballRoleLevelConfigByGroupIdAndLevel.GetConfig(e, n)
    }
    GetPinballRoleLevelConfigListByGroupId(e)
    {

        return PinballRoleLevelConfigByGroupId_1.configPinballRoleLevelConfigByGroupId.GetConfigList(e)
    }
    GetPinballRoleAttrConfigById(e)
    {

        return PinballAttrById_1.configPinballAttrById.GetConfig(e)
    }
    GetPinballPropertyIndexConfigById(e)
    {

        return PinballPropertyIndexById_1.configPinballPropertyIndexById.GetConfig(e)
    }
    GetPinballClassConfigById(e)
    {

        return PinballClassConfigById_1.configPinballClassConfigById.GetConfig(e)
    }
    GetPinballSkillDisplayConfigById(e)
    {

        return PinballSkillDisplayConfigById_1.configPinballSkillDisplayConfigById.GetConfig(e)
    }
    GetPinballTaskConfigById(e)
    {

        return PinballTaskById_1.configPinballTaskById.GetConfig(e)
    }
    GetPinballRankConfigByTower(e)
    {

        return PinballRankByTower_1.configPinballRankByTower.GetConfig(e)
    }
    GetPinballRankConfigById(e)
    {

        return PinballRankById_1.configPinballRankById.GetConfig(e)
    }
    GetAllPinballRankConfigList()
    {

        return PinballRankAll_1.configPinballRankAll.GetConfigList()
    }
    GetPinballBdConfigById(e)
    {

        return PinballBdConfigById_1.configPinballBdConfigById.GetConfig(e)
    }
    GetPinballWaveConfigListByLevel(e)
    {

        return PinballWaveConfigByLevel_1.configPinballWaveConfigByLevel.GetConfigList(e)
    }
    GetPinballWaveConfigById(e)
    {

        return PinballWaveConfigById_1.configPinballWaveConfigById.GetConfig(e)
    }
    GetPinballSpawnConfigById(e)
    {

        return PinballSpawnConfigById_1.configPinballSpawnConfigById.GetConfig(e)
    }
    GetPinballMonsterSkillDisplayConfigById(e)
    {

        return PinballMonsterSkillDisplayById_1.configPinballMonsterSkillDisplayById.GetConfig(e)
    }
    GetPinballMonsterRiskTypeConfigById(e)
    {

        return PinballMonsterRiskTypeById_1.configPinballMonsterRiskTypeById.GetConfig(e)
    }
    GetPinballAvgStyleConfigById(e)
    {

        return PinballAvgStyleConfigById_1.configPinballAvgStyleConfigById.GetConfig(e)
    }
}
exports.PinballConfig = PinballConfig;
//# sourceMappingURL=PinballConfig.js.map
