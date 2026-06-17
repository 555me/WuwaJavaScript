"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NotObtainedRoleDevRoleData = void 0;
const MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    RoleDevUtils_1 = require("../../RoleDevUtils"),
    NotObtainedRoleDevRoleDetailItemData_1 = require("./NotObtainedRoleDevRoleDetailItemData"),
    RoleDevRoleViewItemDataBase_1 = require("./RoleDevRoleViewItemDataBase");
class NotObtainedRoleDevRoleData extends RoleDevRoleViewItemDataBase_1.RoleDevRoleViewItemDataBase {
    constructor() {
        super(...arguments), this.F7d = new NotObtainedRoleDevRoleDetailItemData_1
            .NotObtainedRoleDevRoleDetailItemData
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
        return RoleDevUtils_1.RoleDevUtils.GetCultivateProject(this.RoleId)
            .RoleLevel
    }
    GetRoleGoalBreakLevel() {
        return RoleDevUtils_1.RoleDevUtils.GetCultivateProject(this.RoleId)
            .RoleBreachLevel
    }
    GetMaxLevel() {
        return 0
    }
    GetDetailItems() {
        return this.F7d.DetailItems
    }
    GetRoleName() {
        var e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.RoleId)
            .Name;
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? ""
    }
    GetIsCanUpgrade() {
        return !0
    }
    GetIsCanBreach() {
        return !0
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
        return !1
    }
    get DetailItemData() {
        return this.F7d
    }
}
exports.NotObtainedRoleDevRoleData = NotObtainedRoleDevRoleData;
//# sourceMappingURL=NotObtainedRoleDevRoleData.js.map
