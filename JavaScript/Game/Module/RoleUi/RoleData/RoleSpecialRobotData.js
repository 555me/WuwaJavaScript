"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleSpecialRobotData = void 0;
const RoleRobotData_1 = require("./RoleRobotData");
class RoleSpecialRobotData extends RoleRobotData_1.RoleRobotData
{

    constructor()
    {

        super(...arguments);
        this.IsUnlockInternal = !1;
        this.IsVisibleInFormationInternal = !1;
        this.IsVisibleInRoleSystemInternal = !1
    }
    IsUnlock()
    {

        return this.IsUnlockInternal
    }
    SetIsUnlock(t)
    {

        this.IsUnlockInternal = t
    }
    CanEditInFormation()
    {

        return !0
    }
    IsVisibleInFormation()
    {

        return this.IsVisibleInFormationInternal
    }
    SetIsVisibleInFormation(t)
    {

        this.IsVisibleInFormationInternal = t
    }
    IsVisibleInRoleSystem()
    {

        return this.IsVisibleInRoleSystemInternal
    }
    SetIsVisibleInRoleSystem(t)
    {

        this.IsVisibleInRoleSystemInternal = t
    }
}
exports.RoleSpecialRobotData = RoleSpecialRobotData;
//# sourceMappingURL=RoleSpecialRobotData.js.map
