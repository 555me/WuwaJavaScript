"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopRoleProspectData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    RoleDevelopRoleBaseData_1 = require("./RoleDevelopRoleBaseData");
class RoleDevelopRoleProspectData extends RoleDevelopRoleBaseData_1.RoleDevelopRoleBaseData {
    GetRoleType() {
        return 1
    }
    tVp() {
        return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(this.Id)
    }
    GetName() {
        return this.tVp()
            .RoleName
    }
    GetElementId() {
        return this.tVp()
            .ElementId
    }
    GetRoleIllustrationPath() {
        return this.tVp()
            .FormationRoleCard
    }
    GetRoleIconPath() {
        return this.tVp()
            .RoleHeadIcon
    }
    GetRoleSmallIconPath() {
        return this.tVp()
            .RoleHeadIconSmall
    }
    GetRoleCircleIconPath() {
        return this.tVp()
            .RoleHeadIconSmall
    }
    GetKeyProperty() {
        return 0
    }
    GetRoleLevel() {
        return 1
    }
    GetRoleBreachLevel() {
        return 0
    }
    GetRoleExp() {
        return 0
    }
    IsRoleMaxLevel() {
        return !1
    }
    IsRoleNeedBreakUp() {
        return !0
    }
    GetRoleTargetLevel() {
        return this.tVp()
            .RoleGoalLevel
    }
    GetRoleTargetBreachLevel() {
        return 0
    }
    GetWeaponType() {
        return this.tVp()
            .WeaponType
    }
    GetWeaponInstance() {}
    GetWeaponName() {
        return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevWeaponItemConfig(this.GetWeaponType())
            .WeaponTypeDescribe
    }
    GetWeaponLevel() {
        return 1
    }
    GetWeaponBreachLevel() {
        return 0
    }
    GetWeaponExp() {
        return 0
    }
    GetWeaponTargetLevel() {
        return this.tVp()
            .WeaponGoalLevel
    }
    GetWeaponTargetBreachLevel() {
        return 0
    }
    IsWeaponMaxLevel() {
        return !1
    }
    IsWeaponNeedBreakUp() {
        return !1
    }
    GetPhantomIdList() {
        return []
    }
    CanDevelopPhantom() {
        return !1
    }
    GetRecommendPhantomSuits(e) {
        return []
    }
    GetRecommendFetterGroupId() {
        return 0
    }
}
exports.RoleDevelopRoleProspectData = RoleDevelopRoleProspectData;
//# sourceMappingURL=RoleDevelopRoleProspectData.js.map
