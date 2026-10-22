"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolItemEffect = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class SolarSchoolItemEffect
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
    get EffectType()
    {
        return this.effecttype()
    }
    get Value1()
    {
        return this.value1()
    }
    get Value2()
    {
        return this.value2()
    }
    get Value3()
    {
        return this.value3()
    }
    get Value4()
    {
        return this.value4()
    }
    get Value5()
    {
        return this.value5()
    }
    get Popularity()
    {
        return this.popularity()
    }
    get Fatigue()
    {
        return this.fatigue()
    }
    get Buff()
    {
        return this.buff()
    }
    get FavorList()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.favorlistLength(); this.favorlistKey; this.favorlistValue, this)
    }
    favorlistKey(t)
    {
        return this.favorlist(t)?.key()
    }
    favorlistValue(t)
    {
        return this.favorlist(t)?.value()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolItemEffect(t, i)
    {
        return (i || new SolarSchoolItemEffect).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    effecttype()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    value1()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    value2()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    value3()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    value4()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    value5()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    popularity()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    fatigue()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    buff()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetFavorlistAt(t, i)
    {
        return this.favorlist(t)
    }
    favorlist(t, i)
    {
        var s = this.J7.__offset(this.z7, 24);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    favorlistLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.SolarSchoolItemEffect = SolarSchoolItemEffect;
//# sourceMappingURL=SolarSchoolItemEffect.js.map
