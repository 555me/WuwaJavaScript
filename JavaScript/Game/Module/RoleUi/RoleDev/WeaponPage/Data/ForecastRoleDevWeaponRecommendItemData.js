"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ForecastRoleDevWeaponRecommendItemData = void 0;
const RoleDevUtils_1 = require("../../RoleDevUtils"),
    RoleDevWeaponRecommendItemDataBase_1 = require("./RoleDevWeaponRecommendItemDataBase");
class ForecastRoleDevWeaponRecommendItemData extends RoleDevWeaponRecommendItemDataBase_1
    .RoleDevWeaponRecommendItemDataBase {
        InitByRoleType(e) {
            this.SubRecommendItemsInternal.length = 0
        }
        GetWeaponConfigId() {
            return 0
        }
        GetWeaponName() {
            return ""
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
            return !1
        }
        GetIsObtained() {
            return !1
        }
        GetIsForecast() {
            return !0
        }
    }
exports.ForecastRoleDevWeaponRecommendItemData = ForecastRoleDevWeaponRecommendItemData;
//# sourceMappingURL=ForecastRoleDevWeaponRecommendItemData.js.map
