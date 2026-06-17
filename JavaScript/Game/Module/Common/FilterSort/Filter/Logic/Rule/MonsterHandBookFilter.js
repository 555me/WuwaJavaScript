"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MonsterHandBookFilter = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
CommonFilter_1 = require("./CommonFilter");
class MonsterHandBookFilter extends CommonFilter_1.CommonFilter
{

    constructor()
    {

        super(...arguments);
        this.eDt = e =>
        {

            return (ConfigManager_1.ConfigManager.HandBookConfig?.GetMonsterHandBookConfigById(e))?.Type ?? 0
        };
        this.tDt = e =>
        {

            return (ConfigManager_1.ConfigManager.HandBookConfig?.GetMonsterHandBookConfigById(e))?.Classification ?? 0
        }
    }
    OnInitFilterMap()
    {

        this.FilterMap.set(7; this.eDt);
        this.FilterMap.set(17; this.tDt)
    }
}
exports.MonsterHandBookFilter = MonsterHandBookFilter;
//# sourceMappingURL=MonsterHandBookFilter.js.map
