"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueInst = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntIntArray_1 = require("./SubType/DicIntIntArray"),
    DicIntString_1 = require("./SubType/DicIntString");
class RogueInst {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get InstId() {
        return this.instid()
    }
    get FirstReadEntrys() {
        return GameUtils_1.GameUtils.ConvertToArray(this.firstreadentrysLength(), this.firstreadentrys, this)
    }
    get HotEntryUnlockCond() {
        return GameUtils_1.GameUtils.ConvertToMap(this.hotentryunlockcondLength(), this.hotentryunlockcondKey, this
            .hotentryunlockcondValue, this)
    }
    hotentryunlockcondKey(t) {
        return this.hotentryunlockcond(t)
            ?.key()
    }
    hotentryunlockcondValue(t) {
        return this.hotentryunlockcond(t)
            ?.value()
    }
    get UnlockTips() {
        return GameUtils_1.GameUtils.ConvertToMap(this.unlocktipsLength(), this.unlocktipsKey, this.unlocktipsValue,
            this)
    }
    unlocktipsKey(t) {
        return this.unlocktips(t)
            ?.key()
    }
    unlocktipsValue(t) {
        return this.unlocktips(t)
            ?.value()
    }
    get InstIcon() {
        return this.insticon()
    }
    get SpecialBossIndex() {
        return this.specialbossindex()
    }
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsRogueInst(t, s) {
        return (s || new RogueInst)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    instid() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetFirstreadentrysAt(t) {
        return this.firstreadentrys(t)
    }
    firstreadentrys(t) {
        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    firstreadentrysLength() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    firstreadentrysArray() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetHotentryunlockcondAt(t, s) {
        return this.hotentryunlockcond(t)
    }
    hotentryunlockcond(t, s) {
        var i = this.J7.__offset(this.z7, 8);
        return i ? (s || new DicIntIntArray_1.DicIntIntArray)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t), this.J7) : null
    }
    hotentryunlockcondLength() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetUnlocktipsAt(t, s) {
        return this.unlocktips(t)
    }
    unlocktips(t, s) {
        var i = this.J7.__offset(this.z7, 10);
        return i ? (s || new DicIntString_1.DicIntString)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t), this.J7) : null
    }
    unlocktipsLength() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    insticon(t) {
        var s = this.J7.__offset(this.z7, 12),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    specialbossindex() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RogueInst = RogueInst;
//# sourceMappingURL=RogueInst.js.map
