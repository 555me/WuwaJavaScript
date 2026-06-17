"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SkillVehicleButton = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
DicIntIntArray_1 = require("./SubType/DicIntIntArray");
class SkillVehicleButton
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
    get TemplateId()
    {

        return this.templateid()
    }
    get Name()
    {

        return this.name()
    }
    get ButtonType()
    {

        return this.buttontype()
    }
    get ActionType()
    {

        return this.actiontype()
    }
    get ActionName()
    {

        return this.actionname()
    }
    get SkillId()
    {

        return this.skillid()
    }
    get SkillIdTagMap()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.skillidtagmapLength(); this.skillidtagmapKey; this.skillidtagmapValue, this)
    }
    skillidtagmapKey(t)
    {

        return this.skillidtagmap(t)?.key()
    }
    skillidtagmapValue(t)
    {

        return this.skillidtagmap(t)?.value()
    }
    get SkillIcon()
    {

        return this.skillicon()
    }
    get SkillIconTags()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.skillicontagsLength(); this.skillicontags, this)
    }
    get EnableTags()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.enabletagsLength(); this.enabletags, this)
    }
    get DisableTags()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.disabletagsLength(); this.disabletags, this)
    }
    get DisableSkillIdTags()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.disableskillidtagsLength(); this.disableskillidtagsKey; this.disableskillidtagsValue, this)
    }
    disableskillidtagsKey(t)
    {

        return this.disableskillidtags(t)?.key()
    }
    disableskillidtagsValue(t)
    {

        return this.disableskillidtags(t)?.value()
    }
    get IsCdVisible()
    {

        return this.iscdvisible()
    }
    get ElementId()
    {

        return this.elementid()
    }
    get AttributeUsageMode()
    {

        return this.attributeusagemode()
    }
    get AttributeUsageParams()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.attributeusageparamsLength(); this.attributeusageparams, this)
    }
    get AttributeId()
    {

        return this.attributeid()
    }
    get MaxAttributeId()
    {

        return this.maxattributeid()
    }
    get AttributeIdTagMap()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.attributeidtagmapLength(); this.attributeidtagmapKey; this.attributeidtagmapValue, this)
    }
    attributeidtagmapKey(t)
    {

        return this.attributeidtagmap(t)?.key()
    }
    attributeidtagmapValue(t)
    {

        return this.attributeidtagmap(t)?.value()
    }
    get AttributeEnableTags()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.attributeenabletagsLength(); this.attributeenabletags, this)
    }
    get IsLongPressControlCamera()
    {

        return this.islongpresscontrolcamera()
    }
    get LongPressTime()
    {

        return this.longpresstime()
    }
    get DynamicEffectTagMap()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.dynamiceffecttagmapLength(); this.dynamiceffecttagmapKey; this.dynamiceffecttagmapValue, this)
    }
    dynamiceffecttagmapKey(t)
    {

        return this.dynamiceffecttagmap(t)?.key()
    }
    dynamiceffecttagmapValue(t)
    {

        return this.dynamiceffecttagmap(t)?.value()
    }
    get ShowLongPress()
    {

        return this.showlongpress()
    }
    get ShowLongPressTags()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.showlongpresstagsLength(); this.showlongpresstags, this)
    }
    get HideLongPressTags()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.hidelongpresstagsLength(); this.hidelongpresstags, this)
    }
    get CustomHandleId()
    {

        return this.customhandleid()
    }
    get CustomHandleIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.customhandleidsLength(); this.customhandleids, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsSkillVehicleButton(t, s)
    {

        return (s || new SkillVehicleButton).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    templateid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    buttontype()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    actiontype()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    actionname(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    skillid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSkillidtagmapAt(t, s)
    {

        return this.skillidtagmap(t)
    }
    skillidtagmap(t, s)
    {

        var i = this.J7.__offset(this.z7, 18);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    skillidtagmapLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    skillicon(t)
    {

        var s = this.J7.__offset(this.z7, 20);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetSkillicontagsAt(t)
    {

        return this.skillicontags(t)
    }
    skillicontags(t)
    {

        var s = this.J7.__offset(this.z7, 22);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    skillicontagsLength()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    skillicontagsArray()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetEnabletagsAt(t)
    {

        return this.enabletags(t)
    }
    enabletags(t)
    {

        var s = this.J7.__offset(this.z7, 24);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    enabletagsLength()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    enabletagsArray()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDisabletagsAt(t)
    {

        return this.disabletags(t)
    }
    disabletags(t)
    {

        var s = this.J7.__offset(this.z7, 26);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    disabletagsLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    disabletagsArray()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDisableskillidtagsAt(t, s)
    {

        return this.disableskillidtags(t)
    }
    disableskillidtags(t, s)
    {

        var i = this.J7.__offset(this.z7, 28);
        return i ? (s || new DicIntIntArray_1.DicIntIntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    disableskillidtagsLength()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    iscdvisible()
    {

        var t = this.J7.__offset(this.z7, 30);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    elementid()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    attributeusagemode()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAttributeusageparamsAt(t)
    {

        return this.attributeusageparams(t)
    }
    attributeusageparams(t)
    {

        var s = this.J7.__offset(this.z7, 36);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    attributeusageparamsLength()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    attributeusageparamsArray()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    attributeid()
    {

        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxattributeid()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAttributeidtagmapAt(t, s)
    {

        return this.attributeidtagmap(t)
    }
    attributeidtagmap(t, s)
    {

        var i = this.J7.__offset(this.z7, 42);
        return i ? (s || new DicIntIntArray_1.DicIntIntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    attributeidtagmapLength()
    {

        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetAttributeenabletagsAt(t)
    {

        return this.attributeenabletags(t)
    }
    attributeenabletags(t)
    {

        var s = this.J7.__offset(this.z7, 44);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    attributeenabletagsLength()
    {

        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    attributeenabletagsArray()
    {

        var t = this.J7.__offset(this.z7, 44);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    islongpresscontrolcamera()
    {

        var t = this.J7.__offset(this.z7, 46);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    longpresstime()
    {

        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : 500
    }
    GetDynamiceffecttagmapAt(t, s)
    {

        return this.dynamiceffecttagmap(t)
    }
    dynamiceffecttagmap(t, s)
    {

        var i = this.J7.__offset(this.z7, 50);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    dynamiceffecttagmapLength()
    {

        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    showlongpress()
    {

        var t = this.J7.__offset(this.z7, 52);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    GetShowlongpresstagsAt(t)
    {

        return this.showlongpresstags(t)
    }
    showlongpresstags(t)
    {

        var s = this.J7.__offset(this.z7, 54);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    showlongpresstagsLength()
    {

        var t = this.J7.__offset(this.z7, 54);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    showlongpresstagsArray()
    {

        var t = this.J7.__offset(this.z7, 54);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetHidelongpresstagsAt(t)
    {

        return this.hidelongpresstags(t)
    }
    hidelongpresstags(t)
    {

        var s = this.J7.__offset(this.z7, 56);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    hidelongpresstagsLength()
    {

        var t = this.J7.__offset(this.z7, 56);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    hidelongpresstagsArray()
    {

        var t = this.J7.__offset(this.z7, 56);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    customhandleid()
    {

        var t = this.J7.__offset(this.z7, 58);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetCustomhandleidsAt(t)
    {

        return this.customhandleids(t)
    }
    customhandleids(t)
    {

        var s = this.J7.__offset(this.z7, 60);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    customhandleidsLength()
    {

        var t = this.J7.__offset(this.z7, 60);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    customhandleidsArray()
    {

        var t = this.J7.__offset(this.z7, 60);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.SkillVehicleButton = SkillVehicleButton;
//# sourceMappingURL=SkillVehicleButton.js.map
