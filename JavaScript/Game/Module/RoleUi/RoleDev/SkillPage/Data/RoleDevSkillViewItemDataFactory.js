"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevSkillViewItemDataFactory = void 0;
const RoleDevUtils_1 = require("../../RoleDevUtils");
ForecastRoleDevSkillData_1 = require("./ForecastRoleDevSkillData");
NotObtainedRoleDevSkillData_1 = require("./NotObtainedRoleDevSkillData");
ObtainedRoleDevSkillData_1 = require("./ObtainedRoleDevSkillData");
class RoleDevSkillViewItemDataFactory
{

    static Create(e, a)
    {

        var l = RoleDevUtils_1.RoleDevUtils.GetRoleDevDataTypeByRoleId(e);
        let t = void 0;
        switch (l)
        {

            case 0:
                t = new ObtainedRoleDevSkillData_1.ObtainedRoleDevSkillData;
                break;
            case 1:
                t = new NotObtainedRoleDevSkillData_1.NotObtainedRoleDevSkillData;
                break;
            case 2:
                t = new ForecastRoleDevSkillData_1.ForecastRoleDevSkillData;
                break;
            default:
                t = new NotObtainedRoleDevSkillData_1.NotObtainedRoleDevSkillData
        }
        return t.InitByRoleId(e, l, a), t
    }
}
exports.RoleDevSkillViewItemDataFactory = RoleDevSkillViewItemDataFactory;
//# sourceMappingURL=RoleDevSkillViewItemDataFactory.js.map
