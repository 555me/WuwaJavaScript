"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LifeMaxCustomization = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class LifeMaxCustomization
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
    get LifeCustomType()
    {
        return this.lifecustomtype()
    }
    get SingleTubeLife()
    {
        return this.singletubelife()
    }
    get LifeCount()
    {
        return this.lifecount()
    }
    get RageMaxCustom()
    {
        return this.ragemaxcustom()
    }
    get InitLifeCount()
    {
        return this.initlifecount()
    }
    get SingleTubeLifeArr()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.singletubelifearrLength(); this.singletubelifearr, this)
    }
    get LifeCountAttr()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.lifecountattrLength(); this.lifecountattr, this)
    }
    get RageMaxCustomArr()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.ragemaxcustomarrLength(); this.ragemaxcustomarr, this)
    }
    get InitLifeCountAttr()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.initlifecountattrLength(); this.initlifecountattr, this)
    }
    get CustomColorSet()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.customcolorsetLength(); this.customcolorset, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsLifeMaxCustomization(t, i)
    {
        return (i || new LifeMaxCustomization).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lifecustomtype()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    singletubelife()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lifecount()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ragemaxcustom()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    initlifecount()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSingletubelifearrAt(t)
    {
        return this.singletubelifearr(t)
    }
    singletubelifearr(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    singletubelifearrLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    singletubelifearrArray()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetLifecountattrAt(t)
    {
        return this.lifecountattr(t)
    }
    lifecountattr(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    lifecountattrLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    lifecountattrArray()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRagemaxcustomarrAt(t)
    {
        return this.ragemaxcustomarr(t)
    }
    ragemaxcustomarr(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    ragemaxcustomarrLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    ragemaxcustomarrArray()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetInitlifecountattrAt(t)
    {
        return this.initlifecountattr(t)
    }
    initlifecountattr(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    initlifecountattrLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    initlifecountattrArray()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetCustomcolorsetAt(t)
    {
        return this.customcolorset(t)
    }
    customcolorset(t, i)
    {
        var s = this.J7.__offset(this.z7, 24);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    customcolorsetLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.LifeMaxCustomization = LifeMaxCustomization;
//# sourceMappingURL=LifeMaxCustomization.js.map
