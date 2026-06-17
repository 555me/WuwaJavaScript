"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevWeaponSubRecommendItemDataBase = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    RoleDevUtils_1 = require("../../RoleDevUtils");
class RoleDevWeaponSubRecommendItemDataBase {
    constructor() {
        this.RoleIdInternal = 0, this.WeaponIdInternal = 0
    }
    InitByWeaponId(e, t) {
        this.RoleIdInternal = t, this.WeaponIdInternal = e
    }
    get RoleId() {
        return this.RoleIdInternal
    }
    get WeaponId() {
        return this.WeaponIdInternal
    }
    get HasRole() {
        return void 0 !== ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.RoleId)
    }
    get WeaponName() {
        return ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(this.WeaponIdInternal)
            .WeaponName
    }
    get WeaponQuality() {
        return ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(this.WeaponIdInternal)
            .QualityId
    }
    get WeaponJumpGroupConfig() {
        return ConfigManager_1.ConfigManager.RoleDevConfig?.GetWeaponJumpGroupConfigByWeaponId(this
            .WeaponIdInternal)
    }
    get IsCall() {
        var e = this.WeaponJumpGroupConfig;
        return (1 === e?.JumpType || 2 === e?.JumpType) && 0 < RoleDevUtils_1.RoleDevUtils.GetRoleGachaIds(this
                .WeaponIdInternal)
            .length
    }
    get GachaId() {
        var e = this.WeaponJumpGroupConfig;
        if (1 === e?.JumpType || 2 === e?.JumpType) {
            e = RoleDevUtils_1.RoleDevUtils.GetRoleGachaIds(this.WeaponIdInternal);
            if (0 < e.length) return e[0]
        }
        return 0
    }
    get IsEquipped() {
        return !!this.HasRole && ModelManager_1.ModelManager.WeaponModel?.GetWeaponIdByRoleDataId(this.RoleId) ===
            this.WeaponId
    }
    get IsObtained() {
        return 0 < ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.WeaponId)
    }
}
exports.RoleDevWeaponSubRecommendItemDataBase = RoleDevWeaponSubRecommendItemDataBase;
//# sourceMappingURL=RoleDevWeaponSubRecommendItemDataBase.js.map
