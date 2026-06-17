"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryWeapon = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntInt_1 = require("./SubType/DicIntInt");
class HonamiStoryWeapon {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get ActivityId() {
        return this.activityid()
    }
    get QualityId() {
        return this.qualityid()
    }
    get PropLibraryId() {
        return this.proplibraryid()
    }
    get BuffTempId() {
        return GameUtils_1.GameUtils.ConvertToArray(this.bufftempidLength(), this.bufftempid, this)
    }
    get SuitId() {
        return GameUtils_1.GameUtils.ConvertToArray(this.suitidLength(), this.suitid, this)
    }
    get PhantomItemId() {
        return this.phantomitemid()
    }
    get ExtraSuitAddEnhanceLevel() {
        return GameUtils_1.GameUtils.ConvertToMap(this.extrasuitaddenhancelevelLength(), this
            .extrasuitaddenhancelevelKey, this.extrasuitaddenhancelevelValue, this)
    }
    extrasuitaddenhancelevelKey(t) {
        return this.extrasuitaddenhancelevel(t)
            ?.key()
    }
    extrasuitaddenhancelevelValue(t) {
        return this.extrasuitaddenhancelevel(t)
            ?.value()
    }
    get PluginTags() {
        return GameUtils_1.GameUtils.ConvertToArray(this.plugintagsLength(), this.plugintags, this)
    }
    get AttributesDescription() {
        return this.attributesdescription()
    }
    get AttributesDescriptionArgs() {
        return GameUtils_1.GameUtils.ConvertToArray(this.attributesdescriptionargsLength(), this
            .attributesdescriptionargs, this)
    }
    get AttributesDescriptionSimple() {
        return this.attributesdescriptionsimple()
    }
    get AttributesDescriptionSimpleArgs() {
        return GameUtils_1.GameUtils.ConvertToArray(this.attributesdescriptionsimpleargsLength(), this
            .attributesdescriptionsimpleargs, this)
    }
    get Icon() {
        return this.icon()
    }
    get IconToggle() {
        return this.icontoggle()
    }
    get Type() {
        return this.type()
    }
    get Name() {
        return this.name()
    }
    get GetWayDes() {
        return this.getwaydes()
    }
    get LockDescription() {
        return this.lockdescription()
    }
    get IsShowReward() {
        return this.isshowreward()
    }
    get TypeDescription() {
        return this.typedescription()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsHonamiStoryWeapon(t, i) {
        return (i || new HonamiStoryWeapon)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    qualityid() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    proplibraryid() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBufftempidAt(t) {
        return this.bufftempid(t)
    }
    bufftempid(t) {
        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    bufftempidLength() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bufftempidArray() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetSuitidAt(t) {
        return this.suitid(t)
    }
    suitid(t) {
        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    suitidLength() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    suitidArray() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    phantomitemid() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetExtrasuitaddenhancelevelAt(t, i) {
        return this.extrasuitaddenhancelevel(t)
    }
    extrasuitaddenhancelevel(t, i) {
        var s = this.J7.__offset(this.z7, 18);
        return s ? (i || new DicIntInt_1.DicIntInt)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    extrasuitaddenhancelevelLength() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetPlugintagsAt(t) {
        return this.plugintags(t)
    }
    plugintags(t) {
        var i = this.J7.__offset(this.z7, 20);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    plugintagsLength() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    plugintagsArray() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    attributesdescription(t) {
        var i = this.J7.__offset(this.z7, 22),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    GetAttributesdescriptionargsAt(t) {
        return this.attributesdescriptionargs(t)
    }
    attributesdescriptionargs(t, i) {
        var s = this.J7.__offset(this.z7, 24),
            s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    attributesdescriptionargsLength() {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    attributesdescriptionsimple(t) {
        var i = this.J7.__offset(this.z7, 26),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    GetAttributesdescriptionsimpleargsAt(t) {
        return this.attributesdescriptionsimpleargs(t)
    }
    attributesdescriptionsimpleargs(t, i) {
        var s = this.J7.__offset(this.z7, 28),
            s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    attributesdescriptionsimpleargsLength() {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    icon(t) {
        var i = this.J7.__offset(this.z7, 30),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    icontoggle(t) {
        var i = this.J7.__offset(this.z7, 32),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    type() {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t) {
        var i = this.J7.__offset(this.z7, 36),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    getwaydes(t) {
        var i = this.J7.__offset(this.z7, 38),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    lockdescription(t) {
        var i = this.J7.__offset(this.z7, 40),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    isshowreward() {
        var t = this.J7.__offset(this.z7, 42);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    typedescription(t) {
        var i = this.J7.__offset(this.z7, 44),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
}
exports.HonamiStoryWeapon = HonamiStoryWeapon;
//# sourceMappingURL=HonamiStoryWeapon.js.map
