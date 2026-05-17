"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoConfig = void 0;
const CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    KSCBasePropertyById_1 = require("../../../Core/Define/ConfigQuery/KSCBasePropertyById"),
    KurotatoActivityConfigByActivityId_1 = require("../../../Core/Define/ConfigQuery/KurotatoActivityConfigByActivityId"),
    KurotatoCharacterById_1 = require("../../../Core/Define/ConfigQuery/KurotatoCharacterById"),
    KurotatoEffectById_1 = require("../../../Core/Define/ConfigQuery/KurotatoEffectById"),
    KurotatoExpAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoExpAll"),
    KurotatoExpByLevelAndActivityId_1 = require("../../../Core/Define/ConfigQuery/KurotatoExpByLevelAndActivityId"),
    KurotatoItemById_1 = require("../../../Core/Define/ConfigQuery/KurotatoItemById"),
    KurotatoLevelAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoLevelAll"),
    KurotatoLevelById_1 = require("../../../Core/Define/ConfigQuery/KurotatoLevelById"),
    KurotatoLevelGroupAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoLevelGroupAll"),
    KurotatoLevelGroupByGroupId_1 = require("../../../Core/Define/ConfigQuery/KurotatoLevelGroupByGroupId"),
    KurotatoLimitAwardAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoLimitAwardAll"),
    KurotatoLimitAwardById_1 = require("../../../Core/Define/ConfigQuery/KurotatoLimitAwardById"),
    KurotatoMonsterAttributeById_1 = require("../../../Core/Define/ConfigQuery/KurotatoMonsterAttributeById"),
    KurotatoMonsterBodyById_1 = require("../../../Core/Define/ConfigQuery/KurotatoMonsterBodyById"),
    KurotatoMonsterById_1 = require("../../../Core/Define/ConfigQuery/KurotatoMonsterById"),
    KurotatoMonsterRiskById_1 = require("../../../Core/Define/ConfigQuery/KurotatoMonsterRiskById"),
    KurotatoMonsterTagAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoMonsterTagAll"),
    KurotatoMonsterTagById_1 = require("../../../Core/Define/ConfigQuery/KurotatoMonsterTagById"),
    KurotatoMonsterTypeById_1 = require("../../../Core/Define/ConfigQuery/KurotatoMonsterTypeById"),
    KurotatoPropertyAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoPropertyAll"),
    KurotatoPropertyById_1 = require("../../../Core/Define/ConfigQuery/KurotatoPropertyById"),
    KurotatoPropertyByName_1 = require("../../../Core/Define/ConfigQuery/KurotatoPropertyByName"),
    KurotatoQualityById_1 = require("../../../Core/Define/ConfigQuery/KurotatoQualityById"),
    KurotatoResAwardAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoResAwardAll"),
    KurotatoResAwardById_1 = require("../../../Core/Define/ConfigQuery/KurotatoResAwardById"),
    KurotatoSpawnById_1 = require("../../../Core/Define/ConfigQuery/KurotatoSpawnById"),
    KurotatoWaveAll_1 = require("../../../Core/Define/ConfigQuery/KurotatoWaveAll"),
    KurotatoWeaponBuildById_1 = require("../../../Core/Define/ConfigQuery/KurotatoWeaponBuildById"),
    KurotatoWeaponById_1 = require("../../../Core/Define/ConfigQuery/KurotatoWeaponById"),
    KurotatoWeaponGroupById_1 = require("../../../Core/Define/ConfigQuery/KurotatoWeaponGroupById"),
    ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class KurotatoConfig extends ConfigBase_1.ConfigBase {
    OnInit() {
        return !0
    }
    OnClear() {
        return !0
    }
    GetItemConfigByItemId(e) {
        return KurotatoItemById_1.configKurotatoItemById.GetConfig(e)
    }
    GetQualityByQuality(e) {
        return KurotatoQualityById_1.configKurotatoQualityById.GetConfig(e)
    }
    GetHelpIdRoleInfo() {
        return CommonParamById_1.configCommonParamById.GetIntConfig("KurotatoRoleInfoHelpId") ?? 0
    }
    GetHelpIdWeaponInfo() {
        return CommonParamById_1.configCommonParamById.GetIntConfig("KurotatoWeaponInfoHelpId") ?? 0
    }
    GetHelpIdAttrInfo() {
        return CommonParamById_1.configCommonParamById.GetIntConfig("KurotatoAttrInfoHelpId") ?? 0
    }
    GetHelpIdAttrSelect() {
        return CommonParamById_1.configCommonParamById.GetIntConfig("KurotatoAttrSelectHelpId") ?? 0
    }
    GetExpList() {
        return KurotatoExpAll_1.configKurotatoExpAll.GetConfigList().map(e => e).sort((e, r) => e.LevelExp - r.LevelExp)
    }
    GetExpByLevel(e, r) {
        return KurotatoExpByLevelAndActivityId_1.configKurotatoExpByLevelAndActivityId.GetConfig(e, r)?.LevelExp ?? 0
    }
    GetMaxLevel(r) {
        return KurotatoExpAll_1.configKurotatoExpAll.GetConfigList().filter(e => e.ActivityId === r).reduce((e, r) => Math.max(e, r.RoleLevel), 1)
    }
    GetLevelConfig(e) {
        return KurotatoLevelById_1.configKurotatoLevelById.GetConfig(e)
    }
    GetWeaponBuildById(e) {
        return KurotatoWeaponBuildById_1.configKurotatoWeaponBuildById.GetConfig(e)
    }
    GetWeaponGroupById(e) {
        return KurotatoWeaponGroupById_1.configKurotatoWeaponGroupById.GetConfig(e)
    }
    GetWeaponConfigByWeaponId(e) {
        return KurotatoWeaponById_1.configKurotatoWeaponById.GetConfig(e)
    }
    GetWeaponGroupConfigByWeaponId(e) {
        e = this.GetWeaponConfigByWeaponId(e);
        if (e) return this.GetWeaponGroupById(e.GroupId)
    }
    GetEffectById(e) {
        return KurotatoEffectById_1.configKurotatoEffectById.GetConfig(e)
    }
    GetPropertyById(e) {
        return KurotatoPropertyById_1.configKurotatoPropertyById.GetConfig(e)
    }
    GetPropertyByName(e) {
        return KurotatoPropertyByName_1.configKurotatoPropertyByName.GetConfig(e)
    }
    GetAllProperty() {
        return KurotatoPropertyAll_1.configKurotatoPropertyAll.GetConfigList() ?? []
    }
    GetCharacterById(e) {
        return KurotatoCharacterById_1.configKurotatoCharacterById.GetConfig(e)
    }
    GetActivityConfig(e) {
        return KurotatoActivityConfigByActivityId_1.configKurotatoActivityConfigByActivityId.GetConfig(e)
    }
    GetAllKurotatoLevelConfig() {
        return KurotatoLevelAll_1.configKurotatoLevelAll.GetConfigList() ?? []
    }
    GetKurotatoLevelConfig(e) {
        return KurotatoLevelById_1.configKurotatoLevelById.GetConfig(e)
    }
    GetAllKurotatoLevelGroupConfig() {
        return KurotatoLevelGroupAll_1.configKurotatoLevelGroupAll.GetConfigList() ?? []
    }
    GetKurotatoLevelGroupConfig(e) {
        return KurotatoLevelGroupByGroupId_1.configKurotatoLevelGroupByGroupId.GetConfig(e)
    }
    GetAllWaveConfig() {
        return KurotatoWaveAll_1.configKurotatoWaveAll.GetConfigList() ?? []
    }
    GetWaveByLevelId(r) {
        return KurotatoWaveAll_1.configKurotatoWaveAll.GetConfigList()?.filter(e => e.Level === r) ?? []
    }
    GetMonsterByLevelIdAndWaveId(r, t) {
        return KurotatoWaveAll_1.configKurotatoWaveAll.GetConfigList()?.find(e => e.Level === r && e.Wave === t)
    }
    GetSpawnById(e) {
        return KurotatoSpawnById_1.configKurotatoSpawnById.GetConfig(e)
    }
    GetMonsterConfigById(e) {
        return KurotatoMonsterById_1.configKurotatoMonsterById.GetConfig(e)
    }
    GetMonsterTypeById(e) {
        return KurotatoMonsterTypeById_1.configKurotatoMonsterTypeById.GetConfig(e)
    }
    GetAllMonsterTagList() {
        return KurotatoMonsterTagAll_1.configKurotatoMonsterTagAll.GetConfigList() ?? []
    }
    GetMonsterTagById(e) {
        return KurotatoMonsterTagById_1.configKurotatoMonsterTagById.GetConfig(e)
    }
    GetMonsterRiskConfig(e) {
        return KurotatoMonsterRiskById_1.configKurotatoMonsterRiskById.GetConfig(e)
    }
    GetBodyTypeConfig(e) {
        return KurotatoMonsterBodyById_1.configKurotatoMonsterBodyById.GetConfig(e)
    }
    GetBaseProperty(e) {
        return KSCBasePropertyById_1.configKSCBasePropertyById.GetConfig(e)
    }
    GetMonsterAttribute(e) {
        return KurotatoMonsterAttributeById_1.configKurotatoMonsterAttributeById.GetConfig(e)
    }
    GetAllNormalRewardConfig() {
        return KurotatoResAwardAll_1.configKurotatoResAwardAll.GetConfigList() ?? []
    }
    GetNormalRewardConfigById(e) {
        return KurotatoResAwardById_1.configKurotatoResAwardById.GetConfig(e)
    }
    GetAllLimitRewardConfig() {
        return KurotatoLimitAwardAll_1.configKurotatoLimitAwardAll.GetConfigList() ?? []
    }
    GetLimitRewardConfigById(e) {
        return KurotatoLimitAwardById_1.configKurotatoLimitAwardById.GetConfig(e)
    }
}
exports.KurotatoConfig = KurotatoConfig;
//# sourceMappingURL=KurotatoConfig.js.map