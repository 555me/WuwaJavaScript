"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NotObtainedRoleDevWeaponRecommendItemData = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    RoleDevUtils_1 = require("../../RoleDevUtils"),
    RoleDevWeaponRecommendItemDataBase_1 = require("./RoleDevWeaponRecommendItemDataBase");
class NotObtainedRoleDevWeaponRecommendItemData extends RoleDevWeaponRecommendItemDataBase_1
    .RoleDevWeaponRecommendItemDataBase {
        InitByRoleType(e) {
            this.InitSubRecommendItems(e)
        }
        GetWeaponConfigId() {
            return 0
        }
        GetWeaponName() {
            var e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(this.RoleId);
            return e ? ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevWeaponItemConfig(e.WeaponType)
                ?.WeaponTypeDescribe ?? "" : ""
        }
        GetWeaponLevel() {
            return 1
        }
        GetWeaponGoalUpgradeLevel() {
            return RoleDevUtils_1.RoleDevUtils.GetCultivateProject(this.RoleId)
                ?.WeaponLevel ?? 0
        }
        GetIsCall() {
            return !1
        }
        GetGachaId() {
            return 0
        }
        GetIsWeaponHighQuality() {
            return !0
        }
        GetIsObtained() {
            return !1
        }
        GetIsForecast() {
            return !1
        }
    }
exports.NotObtainedRoleDevWeaponRecommendItemData = NotObtainedRoleDevWeaponRecommendItemData;
//# sourceMappingURL=NotObtainedRoleDevWeaponRecommendItemData.js.map
