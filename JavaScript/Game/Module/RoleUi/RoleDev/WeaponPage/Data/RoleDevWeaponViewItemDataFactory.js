"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevWeaponViewItemDataFactory = void 0;
const RoleDevUtils_1 = require("../../RoleDevUtils");
ForecastRoleDevWeaponViewItemData_1 = require("./ForecastRoleDevWeaponViewItemData");
NotObtainedRoleDevWeaponViewItemData_1 = require("./NotObtainedRoleDevWeaponViewItemData");
ObtainedRoleDevWeaponViewItemData_1 = require("./ObtainedRoleDevWeaponViewItemData");
class RoleDevWeaponViewItemDataFactory
{

    static Create(e, a)
    {

        var t = RoleDevUtils_1.RoleDevUtils.GetRoleDevDataTypeByRoleId(e);
        let o = void 0;
        switch (t)
        {

            case 0:
                o = new ObtainedRoleDevWeaponViewItemData_1.ObtainedRoleDevWeaponViewItemData;
                break;
            case 1:
                o = new NotObtainedRoleDevWeaponViewItemData_1.NotObtainedRoleDevWeaponViewItemData;
                break;
            case 2:
                o = new ForecastRoleDevWeaponViewItemData_1.ForecastRoleDevWeaponViewItemData;
                break;
            default:
                o = new NotObtainedRoleDevWeaponViewItemData_1.NotObtainedRoleDevWeaponViewItemData
        }
        return o.InitByRoleId(e, t, a), o
    }
}
exports.RoleDevWeaponViewItemDataFactory = RoleDevWeaponViewItemDataFactory;
//# sourceMappingURL=RoleDevWeaponViewItemDataFactory.js.map
