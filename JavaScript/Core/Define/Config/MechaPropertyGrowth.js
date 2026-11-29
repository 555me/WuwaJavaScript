"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaPropertyGrowth = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
ConfigPropValue_1 = require("./SubType/ConfigPropValue");
class MechaPropertyGrowth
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
    get Lv()
    {
        return this.lv()
    }
    get LifeMaxRatio()
    {
        return this.lifemaxratio()
    }
    get AtkRatio()
    {
        return this.atkratio()
    }
    get DefRatio()
    {
        return this.defratio()
    }
    get GrowthProp()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.growthpropLength(); this.growthprop, this)
    }
    __init(t, r)
    {
        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsMechaPropertyGrowth(t, r)
    {
        return (r || new MechaPropertyGrowth).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lv()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lifemaxratio()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    atkratio()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    defratio()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetGrowthpropAt(t, r)
    {
        return this.growthprop(t)
    }
    growthprop(t, r)
    {
        var i = this.J7.__offset(this.z7, 14);
        return i ? (r || new ConfigPropValue_1.ConfigPropValue).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    growthpropLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.MechaPropertyGrowth = MechaPropertyGrowth;
//# sourceMappingURL=MechaPropertyGrowth.js.map
