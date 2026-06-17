"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WeeklyRoguePreviewRoleData = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager");
RoleDataBase_1 = require("../RoleUi/RoleData/RoleDataBase");
class WeeklyRoguePreviewRoleData extends RoleDataBase_1.RoleDataBase
{

    constructor(e)
    {

        super(e)
    }
    IsTrialRole()
    {

        return !0
    }
    GetName(e)
    {

        return ConfigManager_1.ConfigManager.RoleConfig.GetRoleName(this.GetRoleConfig().Name)
    }
    GetRoleId()
    {

        return this.Id
    }
    IsOnlineRole()
    {

        return !1
    }
    CanChangeName()
    {

        return !1
    }
    GetRoleCreateTime()
    {

        return 0
    }
    GetIsNew()
    {

        return !1
    }
}
exports.WeeklyRoguePreviewRoleData = WeeklyRoguePreviewRoleData;
//# sourceMappingURL=WeeklyRoguePreviewRoleData.js.map
