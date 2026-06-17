"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ObtainedRoleDevRoleData = void 0;
const MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    RoleDevUtils_1 = require("../../RoleDevUtils"),
    ObtainedRoleDevRoleDetailItemData_1 = require("./ObtainedRoleDevRoleDetailItemData"),
    RoleDevRoleViewItemDataBase_1 = require("./RoleDevRoleViewItemDataBase");
class ObtainedRoleDevRoleData extends RoleDevRoleViewItemDataBase_1.RoleDevRoleViewItemDataBase {
    constructor() {
        super(...arguments), this.ovd = void 0, this.a9d = void 0, this.F7d =
            new ObtainedRoleDevRoleDetailItemData_1.ObtainedRoleDevRoleDetailItemData
    }
    InitByRoleType(e) {
        this.ovd = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e), this.a9d = this.ovd
        ?.GetLevelData(), this.N7d()
    }
    N7d() {
        this.F7d.InitByRoleId(this.RoleId)
    }
    GetRoleLevel() {
        return this.a9d?.GetLevel() ?? 1
    }
    GetRoleBreachLevel() {
        return this.a9d?.GetBreachLevel() ?? 0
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
        return this.a9d?.GetRoleMaxLevel() ?? 90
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
        return !this.a9d?.GetRoleNeedBreakUp()
    }
    GetIsCanBreach() {
        return (!this.RoleLevelIsMax && this.a9d?.GetRoleNeedBreakUp()) ?? !1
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
exports.ObtainedRoleDevRoleData = ObtainedRoleDevRoleData;
//# sourceMappingURL=ObtainedRoleDevRoleData.js.map
