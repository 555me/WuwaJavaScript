"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoSetup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FightPhotoSetup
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
    get Type()
    {
        return this.type()
    }
    get UiType()
    {
        return this.uitype()
    }
    get SortId()
    {
        return this.sortid()
    }
    get DefaultDropDownIndex()
    {
        return this.defaultdropdownindex()
    }
    get DropDownList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.dropdownlistLength(); this.dropdownlist, this)
    }
    get ValueRange()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.valuerangeLength(); this.valuerange, this)
    }
    get IsReverseSet()
    {
        return this.isreverseset()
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
    get IsShowText()
    {
        return this.isshowtext()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsFightPhotoSetup(t, s)
    {
        return (s || new FightPhotoSetup).__init(t.readInt32(t.position()) + t.position(), t)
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
    type()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    uitype()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    defaultdropdownindex()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDropdownlistAt(t)
    {
        return this.dropdownlist(t)
    }
    dropdownlist(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    dropdownlistLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    dropdownlistArray()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetValuerangeAt(t)
    {
        return this.valuerange(t)
    }
    valuerange(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        return s ? this.J7.readFloat32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    valuerangeLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    valuerangeArray()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    isreverseset()
    {
        var t = this.J7.__offset(this.z7, 20);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    islocalstorage()
    {
        var t = this.J7.__offset(this.z7, 22);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    digits()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unit(t)
    {
        var s = this.J7.__offset(this.z7, 26);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    isshowinps5()
    {
        var t = this.J7.__offset(this.z7, 28);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    isshowtext()
    {
        var t = this.J7.__offset(this.z7, 30);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
}
exports.FightPhotoSetup = FightPhotoSetup;
//# sourceMappingURL=FightPhotoSetup.js.map
