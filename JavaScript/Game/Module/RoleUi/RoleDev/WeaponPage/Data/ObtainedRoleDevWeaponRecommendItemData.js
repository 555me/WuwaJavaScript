"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ObtainedRoleDevWeaponRecommendItemData = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager"),
    RoleDevUtils_1 = require("../../RoleDevUtils"),
    RoleDevWeaponRecommendItemDataBase_1 = require("./RoleDevWeaponRecommendItemDataBase");
class ObtainedRoleDevWeaponRecommendItemData extends RoleDevWeaponRecommendItemDataBase_1
    .RoleDevWeaponRecommendItemDataBase {
        InitByRoleType(e) {
            this.InitSubRecommendItems(e)
        }
        GetWeaponConfigId() {
            return ModelManager_1.ModelManager.WeaponModel.GetWeaponIdByRoleDataId(this.RoleId) ?? 0
        }
        GetWeaponName() {
            return (ModelManager_1.ModelManager.WeaponModel.GetWeaponInstanceByRoleId(this.RoleId)
                    ?.GetWeaponConfig())
                ?.WeaponName ?? ""
        }
        GetWeaponLevel() {
            return ModelManager_1.ModelManager.WeaponModel.GetWeaponInstanceByRoleId(this.RoleId)
                ?.GetLevel() ?? 0
        }
        GetWeaponGoalUpgradeLevel() {
            return RoleDevUtils_1.RoleDevUtils.GetCultivateProject(this.RoleId)
                ?.WeaponLevel ?? 0
        }
        GetIsCall() {
            return 0 < RoleDevUtils_1.RoleDevUtils.GetRoleGachaIds(this.WeaponConfigId)
                .length
        }
        GetGachaId() {
            var e = RoleDevUtils_1.RoleDevUtils.GetRoleGachaIds(this.WeaponConfigId);
            return 0 < e.length ? e[0] : 0
        }
        GetIsWeaponHighQuality() {
            var e = ModelManager_1.ModelManager.WeaponModel.GetWeaponInstanceByRoleId(this.RoleId);
            return !e || ModelManager_1.ModelManager.WeaponModel.IsWeaponHighQuality(e)
        }
        GetIsObtained() {
            return 0 < this.GetWeaponConfigId()
        }
        GetIsForecast() {
            return !1
        }
    }
exports.ObtainedRoleDevWeaponRecommendItemData = ObtainedRoleDevWeaponRecommendItemData;
//# sourceMappingURL=ObtainedRoleDevWeaponRecommendItemData.js.map
