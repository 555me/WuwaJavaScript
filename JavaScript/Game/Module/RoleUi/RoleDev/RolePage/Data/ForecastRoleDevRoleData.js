"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ForecastRoleDevRoleData = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    RoleDevUtils_1 = require("../../RoleDevUtils"),
    ForecastRoleDevRoleDetailItemData_1 = require("./ForecastRoleDevRoleDetailItemData"),
    RoleDevRoleViewItemDataBase_1 = require("./RoleDevRoleViewItemDataBase");
class ForecastRoleDevRoleData extends RoleDevRoleViewItemDataBase_1.RoleDevRoleViewItemDataBase {
    constructor() {
        super(...arguments), this.F7d = new ForecastRoleDevRoleDetailItemData_1
            .ForecastRoleDevRoleDetailItemData
    }
    InitByRoleType(e) {
        this.N7d()
    }
    N7d() {
        this.F7d.InitByRoleId(this.RoleId)
    }
    GetRoleLevel() {
        return 1
    }
    GetRoleBreachLevel() {
        return 0
    }
    GetRoleGoalUpgradeLevel() {
        return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(this.RoleId)
            .RoleGoalLevel
    }
    GetRoleGoalBreakLevel() {
        return 0
    }
    GetMaxLevel() {
        return 0
    }
    GetDetailItems() {
        return this.F7d.DetailItems
    }
    GetRoleName() {
        return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(this.RoleId)
            .RoleName
    }
    GetIsCanUpgrade() {
        return !1
    }
    GetIsCanBreach() {
        return !1
    }
    GetIsCall() {
        return !!RoleDevUtils_1.RoleDevUtils.IsHotRole(this.RoleId) && 0 < RoleDevUtils_1.RoleDevUtils
            .GetRoleGachaIds(this.RoleId)
            .length
    }
    GetGachaId() {
        var e;
        return RoleDevUtils_1.RoleDevUtils.IsHotRole(this.RoleId) && 0 < (e = RoleDevUtils_1.RoleDevUtils
                .GetRoleGachaIds(this.RoleId))
            .length ? e[0] : 0
    }
    GetIsForecast() {
        return !0
    }
    get DetailItemData() {
        return this.F7d
    }
}
exports.ForecastRoleDevRoleData = ForecastRoleDevRoleData;
//# sourceMappingURL=ForecastRoleDevRoleData.js.map
