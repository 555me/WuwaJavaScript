"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaPart = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
ConfigPropValue_1 = require("./SubType/ConfigPropValue");
DicIntStringArray_1 = require("./SubType/DicIntStringArray");
class MechaPart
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
    get PartTypeId()
    {
        return this.parttypeid()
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
    get DefaultFlag()
    {
        return this.defaultflag()
    }
    get QualityId()
    {
        return this.qualityid()
    }
    get QualityBg()
    {
        return this.qualitybg()
    }
    get AddProp()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.addpropLength(); this.addprop, this)
    }
    get SupportDyeColor()
    {
        return this.supportdyecolor()
    }
    get SupportChroma()
    {
        return this.supportchroma()
    }
    get ConflictGroupIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.conflictgroupidsLength(); this.conflictgroupids, this)
    }
    get DefaultDyeColors()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.defaultdyecolorsLength(); this.defaultdyecolors, this)
    }
    get DefaultChroma()
    {
        return this.defaultchroma()
    }
    get DisabledDyeColors()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.disableddyecolorsLength(); this.disableddyecolors, this)
    }
    get DisabledChromas()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.disabledchromasLength(); this.disabledchromas, this)
    }
    get LimitModels()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.limitmodelsLength(); this.limitmodels, this)
    }
    get ModelIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.modelidsLength(); this.modelids, this)
    }
    get AttachmentModelIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.attachmentmodelidsLength(); this.attachmentmodelids, this)
    }
    get Buffs()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.buffsLength(); this.buffs, this)
    }
    get UiBuffs()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.uibuffsLength(); this.uibuffs, this)
    }
    get DefaultMaterial()
    {
        return this.defaultmaterial()
    }
    get IconMiddle()
    {
        return this.iconmiddle()
    }
    get IconSmall()
    {
        return this.iconsmall()
    }
    get TypeDescription()
    {
        return this.typedescription()
    }
    get BgDescription()
    {
        return this.bgdescription()
    }
    get RedDotDisableRule()
    {
        return this.reddotdisablerule()
    }
    get ShowInBag()
    {
        return this.showinbag()
    }
    get ObtainedShowDescription()
    {
        return this.obtainedshowdescription()
    }
    get AttributesDescription()
    {
        return this.attributesdescription()
    }
    get EntranceLineLength()
    {
        return this.entrancelinelength()
    }
    get EntranceLineHeight()
    {
        return this.entrancelineheight()
    }
    get EntranceLineBendOffset()
    {
        return this.entrancelinebendoffset()
    }
    get ItemAccess()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.itemaccessLength(); this.itemaccess, this)
    }
    get ZoneHighlightEffects()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.zonehighlighteffectsLength(); this.zonehighlighteffectsKey; this.zonehighlighteffectsValue, this)
    }
    zonehighlighteffectsKey(t)
    {
        return this.zonehighlighteffects(t)?.key()
    }
    zonehighlighteffectsValue(t)
    {
        return this.zonehighlighteffects(t)?.value()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMechaPart(t, i)
    {
        return (i || new MechaPart).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    parttypeid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    desc(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    defaultflag()
    {
        var t = this.J7.__offset(this.z7, 14);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    qualityid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    qualitybg(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetAddpropAt(t, i)
    {
        return this.addprop(t)
    }
    addprop(t, i)
    {
        var s = this.J7.__offset(this.z7, 20);
        return s ? (i || new ConfigPropValue_1.ConfigPropValue).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    addpropLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    supportdyecolor()
    {
        var t = this.J7.__offset(this.z7, 22);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    supportchroma()
    {
        var t = this.J7.__offset(this.z7, 24);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    GetConflictgroupidsAt(t)
    {
        return this.conflictgroupids(t)
    }
    conflictgroupids(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    conflictgroupidsLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    conflictgroupidsArray()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDefaultdyecolorsAt(t)
    {
        return this.defaultdyecolors(t)
    }
    defaultdyecolors(t)
    {
        var i = this.J7.__offset(this.z7, 28);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    defaultdyecolorsLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    defaultdyecolorsArray()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    defaultchroma()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDisableddyecolorsAt(t)
    {
        return this.disableddyecolors(t)
    }
    disableddyecolors(t)
    {
        var i = this.J7.__offset(this.z7, 32);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    disableddyecolorsLength()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    disableddyecolorsArray()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDisabledchromasAt(t)
    {
        return this.disabledchromas(t)
    }
    disabledchromas(t)
    {
        var i = this.J7.__offset(this.z7, 34);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    disabledchromasLength()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    disabledchromasArray()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetLimitmodelsAt(t)
    {
        return this.limitmodels(t)
    }
    limitmodels(t)
    {
        var i = this.J7.__offset(this.z7, 36);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    limitmodelsLength()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    limitmodelsArray()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetModelidsAt(t)
    {
        return this.modelids(t)
    }
    modelids(t)
    {
        var i = this.J7.__offset(this.z7, 38);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    modelidsLength()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    modelidsArray()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetAttachmentmodelidsAt(t)
    {
        return this.attachmentmodelids(t)
    }
    attachmentmodelids(t)
    {
        var i = this.J7.__offset(this.z7, 40);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    attachmentmodelidsLength()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    attachmentmodelidsArray()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetBuffsAt(t)
    {
        return this.buffs(t)
    }
    buffs(t)
    {
        var i = this.J7.__offset(this.z7, 42);
        return i ? this.J7.readFloat64(this.J7.__vector(this.z7 + i) + 8 * t) : 0
    }
    buffsLength()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    buffsArray()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? new Float64Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetUibuffsAt(t)
    {
        return this.uibuffs(t)
    }
    uibuffs(t)
    {
        var i = this.J7.__offset(this.z7, 44);
        return i ? this.J7.readFloat64(this.J7.__vector(this.z7 + i) + 8 * t) : 0
    }
    uibuffsLength()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    uibuffsArray()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? new Float64Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    defaultmaterial(t)
    {
        var i = this.J7.__offset(this.z7, 46);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconmiddle(t)
    {
        var i = this.J7.__offset(this.z7, 48);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconsmall(t)
    {
        var i = this.J7.__offset(this.z7, 50);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    typedescription(t)
    {
        var i = this.J7.__offset(this.z7, 52);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgdescription(t)
    {
        var i = this.J7.__offset(this.z7, 54);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    reddotdisablerule()
    {
        var t = this.J7.__offset(this.z7, 56);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showinbag()
    {
        var t = this.J7.__offset(this.z7, 58);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    obtainedshowdescription(t)
    {
        var i = this.J7.__offset(this.z7, 60);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    attributesdescription(t)
    {
        var i = this.J7.__offset(this.z7, 62);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    entrancelinelength()
    {
        var t = this.J7.__offset(this.z7, 64);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    entrancelineheight()
    {
        var t = this.J7.__offset(this.z7, 66);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    entrancelinebendoffset()
    {
        var t = this.J7.__offset(this.z7, 68);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    GetItemaccessAt(t)
    {
        return this.itemaccess(t)
    }
    itemaccess(t)
    {
        var i = this.J7.__offset(this.z7, 70);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    itemaccessLength()
    {
        var t = this.J7.__offset(this.z7, 70);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    itemaccessArray()
    {
        var t = this.J7.__offset(this.z7, 70);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetZonehighlighteffectsAt(t, i)
    {
        return this.zonehighlighteffects(t)
    }
    zonehighlighteffects(t, i)
    {
        var s = this.J7.__offset(this.z7, 72);
        return s ? (i || new DicIntStringArray_1.DicIntStringArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    zonehighlighteffectsLength()
    {
        var t = this.J7.__offset(this.z7, 72);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.MechaPart = MechaPart;
//# sourceMappingURL=MechaPart.js.map
