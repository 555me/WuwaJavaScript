"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Ornament = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntString_1 = require("./SubType/DicIntString");
class Ornament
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
    get QualityId()
    {
        return this.qualityid()
    }
    get RoleSkinIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.roleskinidsLength(); this.roleskinids, this)
    }
    get DefaultOrnament()
    {
        return this.defaultornament()
    }
    get OrGroupId()
    {
        return this.orgroupid()
    }
    get Name()
    {
        return this.name()
    }
    get BgDescription()
    {
        return this.bgdescription()
    }
    get ObtainedShowDescription()
    {
        return this.obtainedshowdescription()
    }
    get AttributesDescription()
    {
        return this.attributesdescription()
    }
    get ShopPreviewSubTitle()
    {
        return this.shoppreviewsubtitle()
    }
    get TypeDescription()
    {
        return this.typedescription()
    }
    get ItemAccess()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.itemaccessLength(); this.itemaccess, this)
    }
    get SortIndex()
    {
        return this.sortindex()
    }
    get RedDotDisableRule()
    {
        return this.reddotdisablerule()
    }
    get ShowInBag()
    {
        return this.showinbag()
    }
    get Icon()
    {
        return this.icon()
    }
    get IconMiddle()
    {
        return this.iconmiddle()
    }
    get IconSmall()
    {
        return this.iconsmall()
    }
    get PreviewTextureInBuyView()
    {
        return this.previewtextureinbuyview()
    }
    get ModelId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.modelidLength(); this.modelid, this)
    }
    get UiCamera()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.uicameraLength(); this.uicamera, this)
    }
    get UiCameraBlend()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.uicamerablendLength(); this.uicamerablendKey; this.uicamerablendValue, this)
    }
    uicamerablendKey(t)
    {
        return this.uicamerablend(t)?.key()
    }
    uicamerablendValue(t)
    {
        return this.uicamerablend(t)?.value()
    }
    get AllowUiCameraRotate()
    {
        return this.allowuicamerarotate()
    }
    get UiCameraConfig()
    {
        return this.uicameraconfig()
    }
    get UiCameraOffsetConfig()
    {
        return this.uicameraoffsetconfig()
    }
    get HideUiCamera()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.hideuicameraLength(); this.hideuicamera, this)
    }
    get AllowHideUiCameraRotate()
    {
        return this.allowhideuicamerarotate()
    }
    get HideUiCameraConfig()
    {
        return this.hideuicameraconfig()
    }
    get HideUiCameraOffsetConfig()
    {
        return this.hideuicameraoffsetconfig()
    }
    get OrnamentBuff()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.ornamentbuffLength(); this.ornamentbuff, this)
    }
    get OrnamentUiBuff()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.ornamentuibuffLength(); this.ornamentuibuff, this)
    }
    get HideInUi()
    {
        return this.hideinui()
    }
    get UiRoleState()
    {
        return this.uirolestate()
    }
    get IsNewTag()
    {
        return this.isnewtag()
    }
    get ShowUseButton()
    {
        return this.showusebutton()
    }
    get PreviewTextureInPayShop()
    {
        return this.previewtextureinpayshop()
    }
    get PopPreviewTexture()
    {
        return this.poppreviewtexture()
    }
    get TitleName()
    {
        return this.titlename()
    }
    get SubDecName()
    {
        return this.subdecname()
    }
    get UiModelEquipTags()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.uimodelequiptagsLength(); this.uimodelequiptags, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsOrnament(t, i)
    {
        return (i || new Ornament).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    qualityid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    GetRoleskinidsAt(t)
    {
        return this.roleskinids(t)
    }
    roleskinids(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    roleskinidsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    roleskinidsArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    defaultornament()
    {
        var t = this.J7.__offset(this.z7, 10);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    orgroupid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgdescription(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    obtainedshowdescription(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    attributesdescription(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    shoppreviewsubtitle(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    typedescription(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetItemaccessAt(t)
    {
        return this.itemaccess(t)
    }
    itemaccess(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    itemaccessLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    itemaccessArray()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    sortindex()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    reddotdisablerule()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showinbag()
    {
        var t = this.J7.__offset(this.z7, 32);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 34);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconmiddle(t)
    {
        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconsmall(t)
    {
        var i = this.J7.__offset(this.z7, 38);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    previewtextureinbuyview(t)
    {
        var i = this.J7.__offset(this.z7, 40);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetModelidAt(t)
    {
        return this.modelid(t)
    }
    modelid(t)
    {
        var i = this.J7.__offset(this.z7, 42);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    modelidLength()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    modelidArray()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetUicameraAt(t)
    {
        return this.uicamera(t)
    }
    uicamera(t, i)
    {
        var s = this.J7.__offset(this.z7, 44);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    uicameraLength()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetUicamerablendAt(t, i)
    {
        return this.uicamerablend(t)
    }
    uicamerablend(t, i)
    {
        var s = this.J7.__offset(this.z7, 46);
        return s ? (i || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    uicamerablendLength()
    {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    allowuicamerarotate()
    {
        var t = this.J7.__offset(this.z7, 48);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    uicameraconfig(t)
    {
        var i = this.J7.__offset(this.z7, 50);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    uicameraoffsetconfig(t)
    {
        var i = this.J7.__offset(this.z7, 52);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetHideuicameraAt(t)
    {
        return this.hideuicamera(t)
    }
    hideuicamera(t, i)
    {
        var s = this.J7.__offset(this.z7, 54);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    hideuicameraLength()
    {
        var t = this.J7.__offset(this.z7, 54);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    allowhideuicamerarotate()
    {
        var t = this.J7.__offset(this.z7, 56);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    hideuicameraconfig(t)
    {
        var i = this.J7.__offset(this.z7, 58);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    hideuicameraoffsetconfig(t)
    {
        var i = this.J7.__offset(this.z7, 60);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetOrnamentbuffAt(t)
    {
        return this.ornamentbuff(t)
    }
    ornamentbuff(t)
    {
        var i = this.J7.__offset(this.z7, 62);
        return i ? this.J7.readFloat64(this.J7.__vector(this.z7 + i) + 8 * t) : 0
    }
    ornamentbuffLength()
    {
        var t = this.J7.__offset(this.z7, 62);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    ornamentbuffArray()
    {
        var t = this.J7.__offset(this.z7, 62);
        return t ? new Float64Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetOrnamentuibuffAt(t)
    {
        return this.ornamentuibuff(t)
    }
    ornamentuibuff(t)
    {
        var i = this.J7.__offset(this.z7, 64);
        return i ? this.J7.readFloat64(this.J7.__vector(this.z7 + i) + 8 * t) : 0
    }
    ornamentuibuffLength()
    {
        var t = this.J7.__offset(this.z7, 64);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    ornamentuibuffArray()
    {
        var t = this.J7.__offset(this.z7, 64);
        return t ? new Float64Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    hideinui()
    {
        var t = this.J7.__offset(this.z7, 66);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    uirolestate()
    {
        var t = this.J7.__offset(this.z7, 68);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isnewtag()
    {
        var t = this.J7.__offset(this.z7, 70);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    showusebutton()
    {
        var t = this.J7.__offset(this.z7, 72);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    previewtextureinpayshop(t)
    {
        var i = this.J7.__offset(this.z7, 74);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    poppreviewtexture(t)
    {
        var i = this.J7.__offset(this.z7, 76);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    titlename(t)
    {
        var i = this.J7.__offset(this.z7, 78);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    subdecname(t)
    {
        var i = this.J7.__offset(this.z7, 80);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetUimodelequiptagsAt(t)
    {
        return this.uimodelequiptags(t)
    }
    uimodelequiptags(t, i)
    {
        var s = this.J7.__offset(this.z7, 82);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    uimodelequiptagsLength()
    {
        var t = this.J7.__offset(this.z7, 82);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.Ornament = Ornament;
//# sourceMappingURL=Ornament.js.map
