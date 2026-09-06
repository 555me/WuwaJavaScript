"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlItem = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
IntArray_1 = require("./SubType/IntArray");
ProAddEntry_1 = require("./SubType/ProAddEntry");
StringArray_1 = require("./SubType/StringArray");
class DangoBrawlItem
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
    get ShapeTemplateId()
    {
        return this.shapetemplateid()
    }
    get Type()
    {
        return this.type()
    }
    get IsSpeItem()
    {
        return this.isspeitem()
    }
    get SubType()
    {
        return this.subtype()
    }
    get ActiveSkill()
    {
        return this.activeskill()
    }
    get AddAttr()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.addattrLength(); this.addattr, this)
    }
    get Price()
    {
        return this.price()
    }
    get Damage()
    {
        return this.damage()
    }
    get Cd()
    {
        return this.cd()
    }
    get Cost()
    {
        return this.cost()
    }
    get Quality()
    {
        return this.quality()
    }
    get OccupationId()
    {
        return this.occupationid()
    }
    get ItemTags()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.itemtagsLength(); this.itemtags, this)
    }
    get EffectItemTag()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.effectitemtagLength(); this.effectitemtag, this)
    }
    get EffectNoSameItem()
    {
        return this.effectnosameitem()
    }
    get Icon()
    {
        return this.icon()
    }
    get IconHandBook()
    {
        return this.iconhandbook()
    }
    get IconRaycast()
    {
        return this.iconraycast()
    }
    get IconBackpackScale()
    {
        return this.iconbackpackscale()
    }
    get IconShopScale()
    {
        return this.iconshopscale()
    }
    get IconCombineScale()
    {
        return this.iconcombinescale()
    }
    get IconHandBookScale()
    {
        return this.iconhandbookscale()
    }
    get IconHandBookScale2()
    {
        return this.iconhandbookscale2()
    }
    get IconOccupationScale()
    {
        return this.iconoccupationscale()
    }
    get IconOccupationScale2()
    {
        return this.iconoccupationscale2()
    }
    get IconRoleScale()
    {
        return this.iconrolescale()
    }
    get IconBattleScale()
    {
        return this.iconbattlescale()
    }
    get IconRoleDetailScale()
    {
        return this.iconroledetailscale()
    }
    get Name()
    {
        return this.name()
    }
    get SpeEffectDesc()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.speeffectdescLength(); this.speeffectdesc, this)
    }
    get SpeEffectDescParam()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.speeffectdescparamLength(); this.speeffectdescparam, this)
    }
    get StarDesc()
    {
        return this.stardesc()
    }
    get StarDescParam()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.stardescparamLength(); this.stardescparam, this)
    }
    get IsShowInHandBook()
    {
        return this.isshowinhandbook()
    }
    get UIAnimShowType()
    {
        return this.uianimshowtype()
    }
    get UIAnimSeqName()
    {
        return this.uianimseqname()
    }
    get UINiagaraType()
    {
        return this.uiniagaratype()
    }
    get UINiagaraPath()
    {
        return this.uiniagarapath()
    }
    get RecommendOccupation()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.recommendoccupationLength(); this.recommendoccupation, this)
    }
    get IsBlockSell()
    {
        return this.isblocksell()
    }
    get CDMaskRange()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.cdmaskrangeLength(); this.cdmaskrange, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDangoBrawlItem(t, i)
    {
        return (i || new DangoBrawlItem).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shapetemplateid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isspeitem()
    {
        var t = this.J7.__offset(this.z7, 10);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    subtype()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activeskill()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAddattrAt(t, i)
    {
        return this.addattr(t)
    }
    addattr(t, i)
    {
        var s = this.J7.__offset(this.z7, 16);
        return s ? (i || new ProAddEntry_1.ProAddEntry).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    addattrLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    price()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damage()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    cd()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    cost()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    quality()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    occupationid()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetItemtagsAt(t)
    {
        return this.itemtags(t)
    }
    itemtags(t)
    {
        var i = this.J7.__offset(this.z7, 30);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    itemtagsLength()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    itemtagsArray()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetEffectitemtagAt(t)
    {
        return this.effectitemtag(t)
    }
    effectitemtag(t)
    {
        var i = this.J7.__offset(this.z7, 32);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    effectitemtagLength()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    effectitemtagArray()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    effectnosameitem()
    {
        var t = this.J7.__offset(this.z7, 34);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconhandbook(t)
    {
        var i = this.J7.__offset(this.z7, 38);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconraycast(t)
    {
        var i = this.J7.__offset(this.z7, 40);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconbackpackscale()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    iconshopscale()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    iconcombinescale()
    {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    iconhandbookscale()
    {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    iconhandbookscale2()
    {
        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    iconoccupationscale()
    {
        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    iconoccupationscale2()
    {
        var t = this.J7.__offset(this.z7, 54);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    iconrolescale()
    {
        var t = this.J7.__offset(this.z7, 56);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    iconbattlescale()
    {
        var t = this.J7.__offset(this.z7, 58);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    iconroledetailscale()
    {
        var t = this.J7.__offset(this.z7, 60);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 62);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetSpeeffectdescAt(t)
    {
        return this.speeffectdesc(t)
    }
    speeffectdesc(t, i)
    {
        var s = this.J7.__offset(this.z7, 64);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    speeffectdescLength()
    {
        var t = this.J7.__offset(this.z7, 64);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetSpeeffectdescparamAt(t, i)
    {
        return this.speeffectdescparam(t)
    }
    speeffectdescparam(t, i)
    {
        var s = this.J7.__offset(this.z7, 66);
        return s ? (i || new StringArray_1.StringArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    speeffectdescparamLength()
    {
        var t = this.J7.__offset(this.z7, 66);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    stardesc(t)
    {
        var i = this.J7.__offset(this.z7, 68);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetStardescparamAt(t)
    {
        return this.stardescparam(t)
    }
    stardescparam(t, i)
    {
        var s = this.J7.__offset(this.z7, 70);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    stardescparamLength()
    {
        var t = this.J7.__offset(this.z7, 70);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    isshowinhandbook()
    {
        var t = this.J7.__offset(this.z7, 72);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    uianimshowtype()
    {
        var t = this.J7.__offset(this.z7, 74);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    uianimseqname(t)
    {
        var i = this.J7.__offset(this.z7, 76);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    uiniagaratype()
    {
        var t = this.J7.__offset(this.z7, 78);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    uiniagarapath(t)
    {
        var i = this.J7.__offset(this.z7, 80);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetRecommendoccupationAt(t)
    {
        return this.recommendoccupation(t)
    }
    recommendoccupation(t)
    {
        var i = this.J7.__offset(this.z7, 82);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    recommendoccupationLength()
    {
        var t = this.J7.__offset(this.z7, 82);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendoccupationArray()
    {
        var t = this.J7.__offset(this.z7, 82);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    isblocksell()
    {
        var t = this.J7.__offset(this.z7, 84);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    GetCdmaskrangeAt(t, i)
    {
        return this.cdmaskrange(t)
    }
    cdmaskrange(t, i)
    {
        var s = this.J7.__offset(this.z7, 86);
        return s ? (i || new IntArray_1.IntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    cdmaskrangeLength()
    {
        var t = this.J7.__offset(this.z7, 86);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.DangoBrawlItem = DangoBrawlItem;
//# sourceMappingURL=DangoBrawlItem.js.map
