"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopRoleData = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil"),
    RoleDevelopRoleBaseData_1 = require("./RoleDevelopRoleBaseData");
class RoleDevelopRoleData extends RoleDevelopRoleBaseData_1.RoleDevelopRoleBaseData {
    GetRoleType() {
        return 0
    }
    h9d() {
        return ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.Id)
    }
    aGp() {
        return ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id)
    }
    FUu() {
        return ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.Id)
    }
    GetCultivateProject() {
        return RoleDevelopUtil_1.RoleDevelopUtil.GetCultivateProject(this.Id)
    }
    GetName() {
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.FUu().Name)
    }
    GetElementId() {
        return this.FUu().ElementId
    }
    GetRoleIconPath() {
        if (RoleDevelopUtil_1.RoleDevelopUtil.IsHotRole(this.Id) && (2 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(this.Id).TypeId && RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(this.Id))) return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(this.Id).RoleHeadIcon;
        return this.FUu().RoleHeadIconLarge
    }
    GetRoleIllustrationPath() {
        if (RoleDevelopUtil_1.RoleDevelopUtil.IsHotRole(this.Id) && (2 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(this.Id).TypeId && RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(this.Id))) return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(this.Id).FormationRoleCard;
        return this.FUu().FormationRoleCard
    }
    GetRoleCircleIconPath() {
        if (RoleDevelopUtil_1.RoleDevelopUtil.IsHotRole(this.Id) && (2 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(this.Id).TypeId && RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(this.Id))) return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(this.Id).RoleHeadIconSmall;
        return this.FUu().RoleHeadIconCircle
    }
    GetKeyProperty() {
        return 0
    }
    GetRoleLevel() {
        return this.aGp() ? this.h9d().GetLevelData().GetLevel() : 1
    }
    GetRoleBreachLevel() {
        return this.aGp() ? this.h9d().GetLevelData().GetBreachLevel() : 0
    }
    GetRoleExp() {
        return this.aGp() ? this.h9d().GetLevelData().GetExp() : 0
    }
    IsRoleMaxLevel() {
        return !!this.aGp() && this.h9d().GetLevelData().GetRoleIsMaxLevel()
    }
    IsRoleNeedBreakUp() {
        return !this.aGp() || this.h9d().GetLevelData().GetRoleNeedBreakUp()
    }
    GetRoleTargetLevel() {
        return this.GetCultivateProject().RoleLevel
    }
    GetRoleTargetBreachLevel() {
        return this.GetCultivateProject().RoleBreachLevel
    }
    GetWeaponType() {
        return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(this.Id).WeaponType
    }
    GetWeaponInstance() {
        if (this.aGp()) return ModelManager_1.ModelManager.WeaponModel.GetWeaponInstanceByRoleId(this.Id)
    }
    GetWeaponName() {
        var e = this.GetWeaponInstance();
        return e ? ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(e.GetItemId()).WeaponName : ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevWeaponItemConfig(this.GetWeaponType()).WeaponTypeDescribe
    }
    GetWeaponLevel() {
        var e = this.GetWeaponInstance();
        return e ? e.GetLevel() : 0
    }
    GetWeaponExp() {
        var e = this.GetWeaponInstance();
        return e ? e.GetExp() : 0
    }
    GetWeaponTargetLevel() {
        return this.GetCultivateProject().WeaponLevel
    }
    GetWeaponTargetBreachLevel() {
        return this.GetCultivateProject().WeaponBreachLevel
    }
    IsWeaponMaxLevel() {
        var e = this.GetWeaponInstance();
        return !!e && e.GetLevel() >= e.GetMaxLevel()
    }
    IsWeaponNeedBreakUp() {
        var e = this.GetWeaponInstance();
        return !!e && e.GetBreachLevel() < this.GetWeaponTargetBreachLevel()
    }
    GetPhantomIdList() {
        return ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id) ? ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(this.Id).GetIncrIdList() : []
    }
    CanDevelopPhantom() {
        return ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id)
    }
    GetRecommendPhantomSuits(e) {
        var t = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleFetterRecommendInfo(this.Id);
        if (!t) return [];
        RoleDevelopUtil_1.RoleDevelopUtil.SortVisionFetterRecommendInfo(t);
        e = e ?? RoleDevelopUtil_1.RoleDevelopUtil.GetDefaultRecommendFetterGroupId(this.Id);
        return RoleDevelopUtil_1.RoleDevelopUtil.CreatePhantomSuitDataList(this.Id, t, e)
    }
    GetRecommendFetterGroupId() {
        return RoleDevelopUtil_1.RoleDevelopUtil.GetDefaultRecommendFetterGroupId(this.Id)
    }
}
exports.RoleDevelopRoleData = RoleDevelopRoleData;
//# sourceMappingURL=RoleDevelopRoleData.js.map