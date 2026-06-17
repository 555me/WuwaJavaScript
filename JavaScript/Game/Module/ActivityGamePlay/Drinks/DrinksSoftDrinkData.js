"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DrinksSoftDrinkData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
class DrinksSoftDrinkData
{

    constructor(t)
    {

        this.Id = t;
        this.CountMap = new Map;
        this.FlavorRange = new Map
    }
    UpdateConfig(t, r)
    {

        this.CountMap.set(t, r)
    }
    GetFlavorRange()
    {

        if (!(0 < this.FlavorRange.size))
            for (var [, t] of this.CountMap)
            {

                var r, s, e, i;
                for ([r, s] of ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkBase(t).Flavor) this.FlavorRange.has(r) ? ([e, i] = this.FlavorRange.get(r), s < e ? this.FlavorRange.set(r, [s, i]) : s > i && this.FlavorRange.set(r, [e, s])) : this.FlavorRange.set(r, [s, s])
            }
        return this.FlavorRange
    }
    GetMenuBaseId()
    {

        return this.CountMap.get(1)
    }
    GetAllBaseId()
    {

        var t, r;
        s = 2 === this.CountMap.size ? [0, 0] : [0, 0, 0];
        for ([t, r] of this.CountMap) s[t - 1] = r;
        return s
    }
}
exports.DrinksSoftDrinkData = DrinksSoftDrinkData;
//# sourceMappingURL=DrinksSoftDrinkData.js.map
