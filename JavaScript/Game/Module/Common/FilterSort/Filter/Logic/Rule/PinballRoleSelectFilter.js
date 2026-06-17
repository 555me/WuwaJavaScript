"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballRoleSelectFilter = void 0;
const CommonFilter_1 = require("./CommonFilter");
class PinballRoleSelectFilter extends CommonFilter_1.CommonFilter
{

    constructor()
    {

        super(...arguments);
        this.GetPinballRoleBd = e =>
        {

            return e.ItemData.BdId ?? 0
        };
        this.GetPinballRoleClass = e =>
        {

            return e.ClassIdList
        }
    }
    OnInitFilterMap()
    {

        this.FilterMap.set(43; this.GetPinballRoleBd);
        this.FilterMap.set(44; this.GetPinballRoleClass)
    }
}
exports.PinballRoleSelectFilter = PinballRoleSelectFilter;
//# sourceMappingURL=PinballRoleSelectFilter.js.map
