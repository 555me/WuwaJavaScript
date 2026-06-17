"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevPhantomViewItemDataFactory = void 0;
const RoleDevUtils_1 = require("../../RoleDevUtils");
ForecastRoleDevPhantomData_1 = require("./ForecastRoleDevPhantomData");
NotObtainedRoleDevPhantomData_1 = require("./NotObtainedRoleDevPhantomData");
ObtainedRoleDevPhantomData_1 = require("./ObtainedRoleDevPhantomData");
class RoleDevPhantomViewItemDataFactory
{

    static Create(e, a)
    {

        var t = RoleDevUtils_1.RoleDevUtils.GetRoleDevDataTypeByRoleId(e);
        let o = void 0;
        switch (t)
        {

            case 0:
                o = new ObtainedRoleDevPhantomData_1.ObtainedRoleDevPhantomData;
                break;
            case 1:
                o = new NotObtainedRoleDevPhantomData_1.NotObtainedRoleDevPhantomData;
                break;
            case 2:
                o = new ForecastRoleDevPhantomData_1.ForecastRoleDevPhantomData;
                break;
            default:
                o = new NotObtainedRoleDevPhantomData_1.NotObtainedRoleDevPhantomData
        }
        return o.InitByRoleId(e, t, a), o
    }
}
exports.RoleDevPhantomViewItemDataFactory = RoleDevPhantomViewItemDataFactory;
//# sourceMappingURL=RoleDevPhantomViewItemDataFactory.js.map
