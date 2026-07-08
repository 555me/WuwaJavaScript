"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ManipulateSkillConfig = exports.MECHASCOUT_BASE_ROLE_ID = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
defaultConfig = {
    SkillId: 210003,
    CastSkillId: 210005,
    CancelSkillId: 210006,
    HoldingSkillId: 210007
};
roleSkillConfigMap = (exports.MECHASCOUT_BASE_ROLE_ID = 5045, new Map([[exports.MECHASCOUT_BASE_ROLE_ID,
{
    SkillId: 5045006,
    CastSkillId: 5045007,
    CancelSkillId: 5045016,
    HoldingSkillId: 5045017
}]]));
class ManipulateSkillConfig
{
    static IsMechascoutRole(l)
    {
        return ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(l) === exports.MECHASCOUT_BASE_ROLE_ID
    }
    static GetSkillConfig(l)
    {
        l = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(l);
        return roleSkillConfigMap.get(l) ?? defaultConfig
    }
    static GetDefaultConfig()
    {
        return defaultConfig
    }
}
exports.ManipulateSkillConfig = ManipulateSkillConfig;
//# sourceMappingURL=ManipulateSkillConfig.js.map
