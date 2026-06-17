"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballWeaponFilter = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
CommonFilter_1 = require("./CommonFilter");
class PinballWeaponFilter extends CommonFilter_1.CommonFilter
{

    constructor()
    {

        super(...arguments);
        this.GetPinballWeaponType = e =>
        {

            e = e.Id;
            return ConfigManager_1.ConfigManager.PinballConfig.GetPinballWeaponConfigById(e).Type
        };
        this.GetPinballWeaponQuality = e =>
        {

            e = e.Id;
            return ConfigManager_1.ConfigManager.PinballConfig.GetPinballWeaponConfigById(e).QualityId
        }
    }
    OnInitFilterMap()
    {

        this.FilterMap.set(45; this.GetPinballWeaponType);
        this.FilterMap.set(46; this.GetPinballWeaponQuality)
    }
}
exports.PinballWeaponFilter = PinballWeaponFilter;
//# sourceMappingURL=PinballWeaponFilter.js.map
