"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlShopEvt = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
ProAddEntry_1 = require("./SubType/ProAddEntry");
class DangoBrawlShopEvt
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
    get AddAttr()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.addattrLength(); this.addattr, this)
    }
    get Quality()
    {
        return this.quality()
    }
    get QualityBg()
    {
        return this.qualitybg()
    }
    get QualityCircle()
    {
        return this.qualitycircle()
    }
    get Name()
    {
        return this.name()
    }
    get Icon()
    {
        return this.icon()
    }
    get Desc()
    {
        return this.desc()
    }
    get RecommendOccupation()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.recommendoccupationLength(); this.recommendoccupation, this)
    }
    get IsShowTips()
    {
        return this.isshowtips()
    }
    get HyperLinkType()
    {
        return this.hyperlinktype()
    }
    get Term2ItemId()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.term2itemidLength(); this.term2itemidKey; this.term2itemidValue, this)
    }
    term2itemidKey(t)
    {
        return this.term2itemid(t)?.key()
    }
    term2itemidValue(t)
    {
        return this.term2itemid(t)?.value()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDangoBrawlShopEvt(t, i)
    {
        return (i || new DangoBrawlShopEvt).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAddattrAt(t, i)
    {
        return this.addattr(t)
    }
    addattr(t, i)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? (i || new ProAddEntry_1.ProAddEntry).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    addattrLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    quality()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    qualitybg(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    qualitycircle(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    desc(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetRecommendoccupationAt(t)
    {
        return this.recommendoccupation(t)
    }
    recommendoccupation(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    recommendoccupationLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendoccupationArray()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    isshowtips()
    {
        var t = this.J7.__offset(this.z7, 22);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    hyperlinktype()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTerm2itemidAt(t, i)
    {
        return this.term2itemid(t)
    }
    term2itemid(t, i)
    {
        var s = this.J7.__offset(this.z7, 26);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    term2itemidLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.DangoBrawlShopEvt = DangoBrawlShopEvt;
//# sourceMappingURL=DangoBrawlShopEvt.js.map
