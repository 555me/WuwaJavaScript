"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ForecastRoleDevWeaponViewItemData = void 0;
const RoleDevWeaponDevItemDataFactory_1 = require("./RoleDevWeaponDevItemDataFactory");
RoleDevWeaponViewItemDataBase_1 = require("./RoleDevWeaponViewItemDataBase");
class ForecastRoleDevWeaponViewItemData extends RoleDevWeaponViewItemDataBase_1.RoleDevWeaponViewItemDataBase
{

    constructor()
    {

        super(...arguments);
        this.tSd = void 0;
        this.iSd = void 0;
        this.jPd = !1
    }
    InitByRoleType(e)
    {

        this.pie(e);
        this.lSd(e);
        this.RoleDevViewModelInternal?.SetRoleWeaponTabType(e, 1)
    }
    pie(e)
    {

        this.jPd = !0
    }
    lSd(e)
    {

        this.tSd = RoleDevWeaponDevItemDataFactory_1.RoleDevWeaponDevItemDataFactory.Create(e)
    }
    GetIsRoleObtained()
    {

        return !1
    }
    GetDevItemData()
    {

        return this.tSd
    }
    GetRecommendItemData()
    {

        return this.iSd
    }
    GetIsWeaponHighQuality()
    {

        return this.jPd
    }
}
exports.ForecastRoleDevWeaponViewItemData = ForecastRoleDevWeaponViewItemData;
//# sourceMappingURL=ForecastRoleDevWeaponViewItemData.js.map
