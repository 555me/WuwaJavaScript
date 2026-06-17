"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoWeaponBuild = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoWeaponBuild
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
    get Name()
    {

        return this.name()
    }
    get Desc()
    {

        return this.desc()
    }
    get Icon()
    {

        return this.icon()
    }
    get OneEffects()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.oneeffectsLength(); this.oneeffects, this)
    }
    get TwoEffects()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.twoeffectsLength(); this.twoeffects, this)
    }
    get ThreeEffect()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.threeeffectLength(); this.threeeffect, this)
    }
    get FourEffect()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.foureffectLength(); this.foureffect, this)
    }
    get FiveEffect()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.fiveeffectLength(); this.fiveeffect, this)
    }
    get SixEffect()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.sixeffectLength(); this.sixeffect, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsKurotatoWeaponBuild(t, s)
    {

        return (s || new KurotatoWeaponBuild).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    icon(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetOneeffectsAt(t)
    {

        return this.oneeffects(t)
    }
    oneeffects(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    oneeffectsLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    oneeffectsArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetTwoeffectsAt(t)
    {

        return this.twoeffects(t)
    }
    twoeffects(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    twoeffectsLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    twoeffectsArray()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetThreeeffectAt(t)
    {

        return this.threeeffect(t)
    }
    threeeffect(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    threeeffectLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    threeeffectArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetFoureffectAt(t)
    {

        return this.foureffect(t)
    }
    foureffect(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    foureffectLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    foureffectArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetFiveeffectAt(t)
    {

        return this.fiveeffect(t)
    }
    fiveeffect(t)
    {

        var s = this.J7.__offset(this.z7, 20);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    fiveeffectLength()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    fiveeffectArray()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetSixeffectAt(t)
    {

        return this.sixeffect(t)
    }
    sixeffect(t)
    {

        var s = this.J7.__offset(this.z7, 22);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    sixeffectLength()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    sixeffectArray()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.KurotatoWeaponBuild = KurotatoWeaponBuild;
//# sourceMappingURL=KurotatoWeaponBuild.js.map
