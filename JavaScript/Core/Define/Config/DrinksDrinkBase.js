"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DrinksDrinkBase = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class DrinksDrinkBase
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {

        return this.id()
    }
    get DrinkId()
    {

        return this.drinkid()
    }
    get DrinkIcon()
    {

        return this.drinkicon()
    }
    get DrinkName()
    {

        return this.drinkname()
    }
    get QTENum()
    {

        return this.qtenum()
    }
    get Flavor()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.flavorLength(); this.flavorKey; this.flavorValue, this)
    }
    flavorKey(t)
    {

        return this.flavor(t)?.key()
    }
    flavorValue(t)
    {

        return this.flavor(t)?.value()
    }
    get EffectId()
    {

        return this.effectid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDrinksDrinkBase(t, i)
    {

        return (i || new DrinksDrinkBase).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    drinkid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    drinkicon(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    drinkname(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    qtenum()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetFlavorAt(t, i)
    {

        return this.flavor(t)
    }
    flavor(t, i)
    {

        var s = this.J7.__offset(this.z7, 14);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    flavorLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    effectid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DrinksDrinkBase = DrinksDrinkBase;
//# sourceMappingURL=DrinksDrinkBase.js.map
