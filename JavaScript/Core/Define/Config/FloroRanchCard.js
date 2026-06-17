"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchCard = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FloroRanchCard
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
    get Race()
    {

        return this.race()
    }
    get RarityId()
    {

        return this.rarityid()
    }
    get Salary()
    {

        return this.salary()
    }
    get Price()
    {

        return this.price()
    }
    get Tag()
    {

        return this.tag()
    }
    get EnableEvolve()
    {

        return this.enableevolve()
    }
    get EvolveExp()
    {

        return this.evolveexp()
    }
    get MaxEvolveLv()
    {

        return this.maxevolvelv()
    }
    get Label()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.labelLength(); this.label, this)
    }
    get BornBuffList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.bornbufflistLength(); this.bornbufflist, this)
    }
    get EvolveItemOffsetY()
    {

        return this.evolveitemoffsety()
    }
    get Spine()
    {

        return this.spine()
    }
    get SpineSkeletonData()
    {

        return this.spineskeletondata()
    }
    get Icon()
    {

        return this.icon()
    }
    get Cost()
    {

        return this.cost()
    }
    get EnableGacha()
    {

        return this.enablegacha()
    }
    get Illustration()
    {

        return this.illustration()
    }
    get Video()
    {

        return this.video()
    }
    get Towards()
    {

        return this.towards()
    }
    get IsSpecial()
    {

        return this.isspecial()
    }
    get SpeicalEffectshow()
    {

        return this.speicaleffectshow()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsFloroRanchCard(t, s)
    {

        return (s || new FloroRanchCard).__init(t.readInt32(t.position()) + t.position(), t)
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
    race()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rarityid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    salary()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    price()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tag()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    enableevolve()
    {

        var t = this.J7.__offset(this.z7, 18);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    evolveexp()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxevolvelv()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 999
    }
    GetLabelAt(t)
    {

        return this.label(t)
    }
    label(t)
    {

        var s = this.J7.__offset(this.z7, 24);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    labelLength()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    labelArray()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetBornbufflistAt(t)
    {

        return this.bornbufflist(t)
    }
    bornbufflist(t)
    {

        var s = this.J7.__offset(this.z7, 26);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    bornbufflistLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bornbufflistArray()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    evolveitemoffsety()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 200
    }
    spine(t)
    {

        var s = this.J7.__offset(this.z7, 30);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    spineskeletondata(t)
    {

        var s = this.J7.__offset(this.z7, 32);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    icon(t)
    {

        var s = this.J7.__offset(this.z7, 34);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    cost()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    enablegacha()
    {

        var t = this.J7.__offset(this.z7, 38);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    illustration()
    {

        var t = this.J7.__offset(this.z7, 40);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    video(t)
    {

        var s = this.J7.__offset(this.z7, 42);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    towards()
    {

        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isspecial()
    {

        var t = this.J7.__offset(this.z7, 46);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    speicaleffectshow()
    {

        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.FloroRanchCard = FloroRanchCard;
//# sourceMappingURL=FloroRanchCard.js.map
