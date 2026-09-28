"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoSetup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntIntArray_1 = require("./SubType/DicIntIntArray");
class PhotoSetup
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
    get ValueType()
    {
        return this.valuetype()
    }
    get Name()
    {
        return this.name()
    }
    get Type()
    {
        return this.type()
    }
    get Options()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.optionsLength(); this.options, this)
    }
    get DefaultOptionIndex()
    {
        return this.defaultoptionindex()
    }
    get DefaultDropDownIndex()
    {
        return this.defaultdropdownindex()
    }
    get SubOptions()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.suboptionsLength(); this.suboptionsKey; this.suboptionsValue, this)
    }
    suboptionsKey(t)
    {
        return this.suboptions(t)?.key()
    }
    suboptionsValue(t)
    {
        return this.suboptions(t)?.value()
    }
    get SubOptionBanType()
    {
        return this.suboptionbantype()
    }
    get ValueRange()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.valuerangeLength(); this.valuerange, this)
    }
    get IsReverseSet()
    {
        return this.isreverseset()
    }
    get ChangeValue()
    {
        return this.changevalue()
    }
    get IsShowRedDot()
    {
        return this.isshowreddot()
    }
    get IsLocalStorage()
    {
        return this.islocalstorage()
    }
    get Digits()
    {
        return this.digits()
    }
    get Unit()
    {
        return this.unit()
    }
    get IsShowInPS5()
    {
        return this.isshowinps5()
    }
    get IsShowInXbox()
    {
        return this.isshowinxbox()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsPhotoSetup(t, s)
    {
        return (s || new PhotoSetup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    valuetype()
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
    type()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetOptionsAt(t)
    {
        return this.options(t)
    }
    options(t, s)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    optionsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    defaultoptionindex()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    defaultdropdownindex()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSuboptionsAt(t, s)
    {
        return this.suboptions(t)
    }
    suboptions(t, s)
    {
        var i = this.J7.__offset(this.z7, 18);
        return i ? (s || new DicIntIntArray_1.DicIntIntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    suboptionsLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    suboptionbantype()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    GetValuerangeAt(t)
    {
        return this.valuerange(t)
    }
    valuerange(t)
    {
        var s = this.J7.__offset(this.z7, 22);
        return s ? this.J7.readFloat32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    valuerangeLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    valuerangeArray()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    isreverseset()
    {
        var t = this.J7.__offset(this.z7, 24);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    changevalue()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readFloat32(this.z7 + t) : .1
    }
    isshowreddot()
    {
        var t = this.J7.__offset(this.z7, 28);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    islocalstorage()
    {
        var t = this.J7.__offset(this.z7, 30);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    digits()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unit(t)
    {
        var s = this.J7.__offset(this.z7, 34);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    isshowinps5()
    {
        var t = this.J7.__offset(this.z7, 36);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    isshowinxbox()
    {
        var t = this.J7.__offset(this.z7, 38);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
}
exports.PhotoSetup = PhotoSetup;
//# sourceMappingURL=PhotoSetup.js.map
