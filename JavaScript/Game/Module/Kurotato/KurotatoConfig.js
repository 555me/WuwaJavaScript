"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoConfig = void 0;
const CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
KSCBasePropertyById_1 = require("../../../Core/Define/ConfigQuery/KSCBasePropertyById");
KurotatoActivityConfigByActivityId_1 = require("../../../Core/Define/ConfigQuery/KurotatoActivityConfigByActivityId");
KurotatoCharacterAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoCharacterAll");
KurotatoCharacterByActivityId_1 = require("../../../Core/Define/ConfigQuery/KurotatoCharacterByActivityId");
KurotatoCharacterById_1 = require("../../../Core/Define/ConfigQuery/KurotatoCharacterById");
KurotatoEffectById_1 = require("../../../Core/Define/ConfigQuery/KurotatoEffectById");
KurotatoExpAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoExpAll");
KurotatoExpByLevelAndActivityId_1 = require("../../../Core/Define/ConfigQuery/KurotatoExpByLevelAndActivityId");
KurotatoFormulaById_1 = require("../../../Core/Define/ConfigQuery/KurotatoFormulaById");
KurotatoHandbookByActivityIdAndType_1 = require("../../../Core/Define/ConfigQuery/KurotatoHandbookByActivityIdAndType");
KurotatoItemAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoItemAll");
KurotatoItemById_1 = require("../../../Core/Define/ConfigQuery/KurotatoItemById");
KurotatoLevelAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoLevelAll");
KurotatoLevelByDifficulty_1 = require("../../../Core/Define/ConfigQuery/KurotatoLevelByDifficulty");
KurotatoLevelById_1 = require("../../../Core/Define/ConfigQuery/KurotatoLevelById");
KurotatoLevelBySecondGroup_1 = require("../../../Core/Define/ConfigQuery/KurotatoLevelBySecondGroup");
KurotatoLevelCharacterByCharacterIdAndLevelId_1 = require("../../../Core/Define/ConfigQuery/KurotatoLevelCharacterByCharacterIdAndLevelId");
KurotatoLevelGroupAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoLevelGroupAll");
KurotatoLevelGroupByGroupId_1 = require("../../../Core/Define/ConfigQuery/KurotatoLevelGroupByGroupId");
KurotatoLevelSecondGroupById_1 = require("../../../Core/Define/ConfigQuery/KurotatoLevelSecondGroupById");
KurotatoLimitAwardAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoLimitAwardAll");
KurotatoLimitAwardById_1 = require("../../../Core/Define/ConfigQuery/KurotatoLimitAwardById");
KurotatoMonsterAttributeById_1 = require("../../../Core/Define/ConfigQuery/KurotatoMonsterAttributeById");
KurotatoMonsterBodyById_1 = require("../../../Core/Define/ConfigQuery/KurotatoMonsterBodyById");
KurotatoMonsterById_1 = require("../../../Core/Define/ConfigQuery/KurotatoMonsterById");
KurotatoMonsterRiskById_1 = require("../../../Core/Define/ConfigQuery/KurotatoMonsterRiskById");
KurotatoMonsterTagAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoMonsterTagAll");
KurotatoMonsterTagById_1 = require("../../../Core/Define/ConfigQuery/KurotatoMonsterTagById");
KurotatoMonsterTypeById_1 = require("../../../Core/Define/ConfigQuery/KurotatoMonsterTypeById");
KurotatoPropertyAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoPropertyAll");
KurotatoPropertyById_1 = require("../../../Core/Define/ConfigQuery/KurotatoPropertyById");
KurotatoPropertyByName_1 = require("../../../Core/Define/ConfigQuery/KurotatoPropertyByName");
KurotatoPropertyByPropertyVarName_1 = require("../../../Core/Define/ConfigQuery/KurotatoPropertyByPropertyVarName");
KurotatoQualityAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoQualityAll");
KurotatoQualityById_1 = require("../../../Core/Define/ConfigQuery/KurotatoQualityById");
KurotatoResAwardAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoResAwardAll");
KurotatoResAwardById_1 = require("../../../Core/Define/ConfigQuery/KurotatoResAwardById");
KurotatoRewardTabAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoRewardTabAll");
KurotatoRewardTabById_1 = require("../../../Core/Define/ConfigQuery/KurotatoRewardTabById");
KurotatoScoreAwardAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoScoreAwardAll");
KurotatoScoreAwardById_1 = require("../../../Core/Define/ConfigQuery/KurotatoScoreAwardById");
KurotatoSpawnById_1 = require("../../../Core/Define/ConfigQuery/KurotatoSpawnById");
KurotatoStructureById_1 = require("../../../Core/Define/ConfigQuery/KurotatoStructureById");
KurotatoWaveAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoWaveAll");
KurotatoWaveLevelAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoWaveLevelAll");
KurotatoWaypointsById_1 = require("../../../Core/Define/ConfigQuery/KurotatoWaypointsById");
KurotatoWeaponAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoWeaponAll");
KurotatoWeaponBuildById_1 = require("../../../Core/Define/ConfigQuery/KurotatoWeaponBuildById");
KurotatoWeaponByGroupId_1 = require("../../../Core/Define/ConfigQuery/KurotatoWeaponByGroupId");
KurotatoWeaponById_1 = require("../../../Core/Define/ConfigQuery/KurotatoWeaponById");
KurotatoWeaponGroupById_1 = require("../../../Core/Define/ConfigQuery/KurotatoWeaponGroupById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class KurotatoConfig extends ConfigBase_1.ConfigBase
{
    OnInit()
    {
        return !0
    }
    OnClear()
    {
        return !0
    }
    IsServerCtrlProperty(e)
    {
        return CommonParamById_1.configCommonParamById.GetIntArrayConfig("KurotatoServerCtrlProperty")?.includes(e) ?? !1
    }
    GetItemConfigByItemId(e)
    {
        return KurotatoItemById_1.configKurotatoItemById.GetConfig(e)
    }
    GetItemConfigList()
    {
        return KurotatoItemAll_1.configKurotatoItemAll.GetConfigList()
    }
    GetQualityByQuality(e)
    {
        return KurotatoQualityById_1.configKurotatoQualityById.GetConfig(e)
    }
    GetQualityList()
    {
        return KurotatoQualityAll_1.configKurotatoQualityAll.GetConfigList()
    }
    GetMaxQualityByGroupId(e)
    {
        return (KurotatoWeaponByGroupId_1.configKurotatoWeaponByGroupId.GetConfigList(e) ?? []).reduce((e, r) => Math.max(e, r.Quality), 0)
    }
    GetHelpIdRoleInfo()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("KurotatoRoleInfoHelpId") ?? 0
    }
    GetHelpIdAttrInfo()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("KurotatoAttrInfoHelpId") ?? 0
    }
    GetHelpIdAttrSelect()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("KurotatoAttrSelectHelpId") ?? 0
    }
    GetHelpIdShop()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("KurotatoShopHelpId") ?? 0
    }
    GetFormulaById(e)
    {
        return KurotatoFormulaById_1.configKurotatoFormulaById.GetConfig(e)
    }
    GetExpList()
    {
        return KurotatoExpAll_1.configKurotatoExpAll.GetConfigList().map(e => e).sort((e, r) => e.LevelExp - r.LevelExp)
    }
    GetExpByLevel(e, r)
    {
        return KurotatoExpByLevelAndActivityId_1.configKurotatoExpByLevelAndActivityId.GetConfig(e, r)?.LevelExp ?? 0
    }
    GetMaxLevel(r)
    {
        return KurotatoExpAll_1.configKurotatoExpAll.GetConfigList().filter(e => e.ActivityId === r).reduce((e, r) => Math.max(e, r.RoleLevel), 1)
    }
    GetLevelConfig(e)
    {
        return KurotatoLevelById_1.configKurotatoLevelById.GetConfig(e)
    }
    GetLevelListByDifficulty(e)
    {
        return KurotatoLevelByDifficulty_1.configKurotatoLevelByDifficulty.GetConfigList(e)
    }
    GetLevelList()
    {
        return KurotatoLevelAll_1.configKurotatoLevelAll.GetConfigList()
    }
    GetLevelGroupConfig(e)
    {
        return KurotatoLevelGroupByGroupId_1.configKurotatoLevelGroupByGroupId.GetConfig(e)
    }
    GetWeaponBuildById(e)
    {
        return KurotatoWeaponBuildById_1.configKurotatoWeaponBuildById.GetConfig(e)
    }
    GetWeaponGroupById(e)
    {
        return KurotatoWeaponGroupById_1.configKurotatoWeaponGroupById.GetConfig(e)
    }
    GetWeaponConfigByWeaponId(e)
    {
        return KurotatoWeaponById_1.configKurotatoWeaponById.GetConfig(e)
    }
    GetWeaponConfigList()
    {
        return KurotatoWeaponAll_1.configKurotatoWeaponAll.GetConfigList()
    }
    GetWeaponGroupConfigByWeaponId(e)
    {
        e = this.GetWeaponConfigByWeaponId(e);
        if (e) return this.GetWeaponGroupById(e.GroupId)
    }
    GetEffectById(e)
    {
        return KurotatoEffectById_1.configKurotatoEffectById.GetConfig(e)
    }
    GetPropertyById(e)
    {
        return KurotatoPropertyById_1.configKurotatoPropertyById.GetConfig(e)
    }
    GetPropertyByName(e)
    {
        return KurotatoPropertyByName_1.configKurotatoPropertyByName.GetConfig(e)
    }
    GetPropertyByPropertyVarName(e)
    {
        return KurotatoPropertyByPropertyVarName_1.configKurotatoPropertyByPropertyVarName.GetConfig(e)
    }
    GetAllProperty()
    {
        return KurotatoPropertyAll_1.configKurotatoPropertyAll.GetConfigList() ?? []
    }
    GetCharacterById(e)
    {
        return KurotatoCharacterById_1.configKurotatoCharacterById.GetConfig(e)
    }
    GetCharacterList()
    {
        return KurotatoCharacterAll_1.configKurotatoCharacterAll.GetConfigList()
    }
    GetCharacterListByActivityId(e)
    {
        return KurotatoCharacterByActivityId_1.configKurotatoCharacterByActivityId.GetConfigList(e)
    }
    GetLevelCharacterByRoleIdAndLevelId(e, r)
    {
        return KurotatoLevelCharacterByCharacterIdAndLevelId_1.configKurotatoLevelCharacterByCharacterIdAndLevelId.GetConfigList(e, r)?.[0]
    }
    GetWaveLevelConfigList()
    {
        return KurotatoWaveLevelAll_1.configKurotatoWaveLevelAll.GetConfigList()
    }
    GetActivityConfig(e)
    {
        return KurotatoActivityConfigByActivityId_1.configKurotatoActivityConfigByActivityId.GetConfig(e)
    }
    GetAllKurotatoLevelConfig()
    {
        return KurotatoLevelAll_1.configKurotatoLevelAll.GetConfigList() ?? []
    }
    GetKurotatoLevelConfig(e)
    {
        return KurotatoLevelById_1.configKurotatoLevelById.GetConfig(e)
    }
    GetAllKurotatoLevelGroupConfig()
    {
        return KurotatoLevelGroupAll_1.configKurotatoLevelGroupAll.GetConfigList() ?? []
    }
    GetKurotatoLevelGroupConfig(e)
    {
        return KurotatoLevelGroupByGroupId_1.configKurotatoLevelGroupByGroupId.GetConfig(e)
    }
    GetLevelSecondGroupConfig(e)
    {
        return KurotatoLevelSecondGroupById_1.configKurotatoLevelSecondGroupById.GetConfig(e)
    }
    GetLevelListBySecondGroup(e)
    {
        return KurotatoLevelBySecondGroup_1.configKurotatoLevelBySecondGroup.GetConfigList(e)
    }
    GetAllWaveConfig()
    {
        return KurotatoWaveAll_1.configKurotatoWaveAll.GetConfigList() ?? []
    }
    GetWaveByLevelId(r)
    {
        return KurotatoWaveAll_1.configKurotatoWaveAll.GetConfigList()?.filter(e => e.Level === r) ?? []
    }
    GetMonsterByLevelIdAndWaveId(r, t)
    {
        return KurotatoWaveAll_1.configKurotatoWaveAll.GetConfigList()?.find(e => e.Level === r && e.Wave === t)
    }
    GetSpawnById(e)
    {
        return KurotatoSpawnById_1.configKurotatoSpawnById.GetConfig(e)
    }
    GetWaypointsById(e)
    {
        return KurotatoWaypointsById_1.configKurotatoWaypointsById.GetConfig(e)
    }
    GetStructureConfigById(e)
    {
        return KurotatoStructureById_1.configKurotatoStructureById.GetConfig(e)
    }
    GetMonsterConfigById(e)
    {
        return KurotatoMonsterById_1.configKurotatoMonsterById.GetConfig(e)
    }
    GetMonsterTypeById(e)
    {
        return KurotatoMonsterTypeById_1.configKurotatoMonsterTypeById.GetConfig(e)
    }
    WaveHasRiskType(e, r)
    {
        for (const u of e.MonsterSpawnGroup)
        {
            var t = this.GetSpawnById(u);
            if (t)
                for (const a of t.MonsterIds)
                {
                    var o = this.GetMonsterConfigById(a);
                    if (o)
                    {
                        o = this.GetMonsterTypeById(o.MonsterType);
                        if (o && o.RiskType === r) return !0
                    }
                }
        }
        return !1
    }
    GetAllMonsterTagList()
    {
        return KurotatoMonsterTagAll_1.configKurotatoMonsterTagAll.GetConfigList() ?? []
    }
    GetMonsterTagById(e)
    {
        return KurotatoMonsterTagById_1.configKurotatoMonsterTagById.GetConfig(e)
    }
    GetMonsterRiskConfig(e)
    {
        return KurotatoMonsterRiskById_1.configKurotatoMonsterRiskById.GetConfig(e)
    }
    GetBodyTypeConfig(e)
    {
        return KurotatoMonsterBodyById_1.configKurotatoMonsterBodyById.GetConfig(e)
    }
    GetBaseProperty(e)
    {
        return KSCBasePropertyById_1.configKSCBasePropertyById.GetConfig(e)
    }
    GetMonsterAttribute(e)
    {
        return KurotatoMonsterAttributeById_1.configKurotatoMonsterAttributeById.GetConfig(e)
    }
    GetAllNormalRewardConfig()
    {
        return KurotatoResAwardAll_1.configKurotatoResAwardAll.GetConfigList() ?? []
    }
    GetNormalRewardConfigById(e)
    {
        return KurotatoResAwardById_1.configKurotatoResAwardById.GetConfig(e)
    }
    GetAllLimitRewardConfig()
    {
        return KurotatoLimitAwardAll_1.configKurotatoLimitAwardAll.GetConfigList() ?? []
    }
    GetLimitRewardConfigById(e)
    {
        return KurotatoLimitAwardById_1.configKurotatoLimitAwardById.GetConfig(e)
    }
    GetAllRewardTabConfig()
    {
        return KurotatoRewardTabAll_1.configKurotatoRewardTabAll.GetConfigList() ?? []
    }
    GetRewardTabConfigById(e)
    {
        return KurotatoRewardTabById_1.configKurotatoRewardTabById.GetConfig(e)
    }
    GetAllKurotatoScoreAwardConfig()
    {
        return KurotatoScoreAwardAll_1.configKurotatoScoreAwardAll.GetConfigList() ?? []
    }
    GetKurotatoScoreAwardConfigById(e)
    {
        return KurotatoScoreAwardById_1.configKurotatoScoreAwardById.GetConfig(e)
    }
    GetKurotatoHandBookListByActivityIdAndType(e, r)
    {
        return KurotatoHandbookByActivityIdAndType_1.configKurotatoHandbookByActivityIdAndType.GetConfigList(e, r)
    }
    GetMonsterRiskType(e)
    {
        var e = KurotatoMonsterById_1.configKurotatoMonsterById.GetConfig(e);
        return (e = e && KurotatoMonsterTypeById_1.configKurotatoMonsterTypeById.GetConfig(e.MonsterType)) ? e.RiskType : 0
    }
}
exports.KurotatoConfig = KurotatoConfig;
//# sourceMappingURL=KurotatoConfig.js.map
