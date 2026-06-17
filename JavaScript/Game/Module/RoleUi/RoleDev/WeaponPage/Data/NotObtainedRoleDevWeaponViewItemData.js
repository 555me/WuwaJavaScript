"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NotObtainedRoleDevWeaponViewItemData = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
RoleDevWeaponDevItemDataFactory_1 = require("./RoleDevWeaponDevItemDataFactory");
RoleDevWeaponRecommendItemDataFactory_1 = require("./RoleDevWeaponRecommendItemDataFactory");
RoleDevWeaponViewItemDataBase_1 = require("./RoleDevWeaponViewItemDataBase");
class NotObtainedRoleDevWeaponViewItemData extends RoleDevWeaponViewItemDataBase_1.RoleDevWeaponViewItemDataBase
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
        this.RoleDevViewModelInternal?.CheckRoleIdIsCreated(e) || this.RoleDevViewModelInternal?.SetRoleWeaponTabType(e, 1)
    }
    pie(e)
    {

        ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(e) && (this.jPd = !0)
    }
    lSd(e)
    {

        this.tSd = RoleDevWeaponDevItemDataFactory_1.RoleDevWeaponDevItemDataFactory.Create(e);
        this.iSd = RoleDevWeaponRecommendItemDataFactory_1.RoleDevWeaponRecommendItemDataFactory.Create(e)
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
exports.NotObtainedRoleDevWeaponViewItemData = NotObtainedRoleDevWeaponViewItemData;
//# sourceMappingURL=NotObtainedRoleDevWeaponViewItemData.js.map
