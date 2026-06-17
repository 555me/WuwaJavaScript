"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialDamageParam = void 0;
class SpecialDamageParam
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get Level()
    {

        return this.level()
    }
    get Resonance()
    {

        return this.resonance()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsSpecialDamageParam(t, e)
    {

        return (e || new SpecialDamageParam).__init(t.readInt32(t.position()) + t.position(), t)
    }
    level()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    resonance()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SpecialDamageParam = SpecialDamageParam;
//# sourceMappingURL=SpecialDamageParam.js.map
