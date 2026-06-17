"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ObtainedRoleDevWeaponDevData = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
RoleDevUtils_1 = require("../../RoleDevUtils");
ObtainedRoleDevWeaponDetailItemData_1 = require("./ObtainedRoleDevWeaponDetailItemData");
RoleDevWeaponDevItemDataBase_1 = require("./RoleDevWeaponDevItemDataBase");
class ObtainedRoleDevWeaponDevData extends RoleDevWeaponDevItemDataBase_1.RoleDevWeaponDevItemDataBase
{

    constructor()
    {

        super(...arguments);
        this.T9d = void 0;
        this.F7d = new ObtainedRoleDevWeaponDetailItemData_1.ObtainedRoleDevWeaponDetailItemData
    }
    InitByRoleType(e)
    {

        this.T9d = ModelManager_1.ModelManager.WeaponModel.GetWeaponInstanceByRoleId(e);
        this.N7d()
    }
    N7d()
    {

        this.F7d.InitByWeaponInstance(this.RoleId; this.T9d)
    }
    GetWeaponLevel()
    {

        return this.T9d.GetLevel()
    }
    GetWeaponBreachLevel()
    {

        return this.T9d.GetBreachLevel()
    }
    GetWeaponGoalUpgradeLevel()
    {

        return RoleDevUtils_1.RoleDevUtils.GetCultivateProject(this.RoleId).WeaponLevel
    }
    GetWeaponGoalBreakLevel()
    {

        return RoleDevUtils_1.RoleDevUtils.GetCultivateProject(this.RoleId).WeaponBreachLevel
    }
    GetMaxLevel()
    {

        return this.T9d.GetMaxLevel()
    }
    GetDetailItems()
    {

        return this.F7d.DetailItems
    }
    GetWeaponName()
    {

        return ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(this.T9d.GetItemId()).WeaponName
    }
    GetIsCanUpgrade()
    {

        return this.IsCanShowUpgradeItem && this.T9d.GetLevel() < this.T9d.GetCurrentMaxLevel()
    }
    GetIsCanBreach()
    {

        var e = ModelManager_1.ModelManager.WeaponModel.GetWeaponBreachState(this.T9d.GetIncId());
        return this.IsCanShowBreachItem && 2 === e
    }
    GetIsCall()
    {

        var e = ModelManager_1.ModelManager.WeaponModel.GetWeaponIdByRoleDataId(this.RoleId) ?? 0;
        return 0 < RoleDevUtils_1.RoleDevUtils.GetRoleGachaIds(e).length
    }
    GetGachaId()
    {

        var e = ModelManager_1.ModelManager.WeaponModel.GetWeaponIdByRoleDataId(this.RoleId) ?? 0;
        e = RoleDevUtils_1.RoleDevUtils.GetRoleGachaIds(e);
        return 0 < e.length ? e[0] : 0
    }
    GetWeaponConfigId()
    {

        return ModelManager_1.ModelManager.WeaponModel.GetWeaponIdByRoleDataId(this.RoleId) ?? 0
    }
    GetIsHighQuality()
    {

        return ModelManager_1.ModelManager.WeaponModel.IsWeaponHighQuality(this.T9d)
    }
    get DetailItemData()
    {

        return this.F7d
    }
}
exports.ObtainedRoleDevWeaponDevData = ObtainedRoleDevWeaponDevData;
//# sourceMappingURL=ObtainedRoleDevWeaponDevData.js.map
