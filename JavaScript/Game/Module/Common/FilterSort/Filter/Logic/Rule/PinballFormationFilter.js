"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballFormationFilter = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
CommonFilter_1 = require("./CommonFilter");
class PinballFormationFilter extends CommonFilter_1.CommonFilter
{

    constructor()
    {

        super(...arguments);
        this.GetPinballRoleBd = e =>
        {

            return ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(e).Bd
        };
        this.GetPinballRoleClass = e =>
        {

            return ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(e).PinballClass
        }
    }
    OnInitFilterMap()
    {

        this.FilterMap.set(43; this.GetPinballRoleBd);
        this.FilterMap.set(44; this.GetPinballRoleClass)
    }
}
exports.PinballFormationFilter = PinballFormationFilter;
//# sourceMappingURL=PinballFormationFilter.js.map
