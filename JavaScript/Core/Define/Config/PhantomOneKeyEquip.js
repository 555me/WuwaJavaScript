"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomOneKeyEquip = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntInt_1 = require("./SubType/DicIntInt");
class PhantomOneKeyEquip {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get LevelRange() {
        return GameUtils_1.GameUtils.ConvertToArray(this.levelrangeLength(), this.levelrange, this)
    }
    get FirstVisionCost() {
        return this.firstvisioncost()
    }
    get FirstVisionSpecial() {
        return this.firstvisionspecial()
    }
    get SpecialPlan() {
        return GameUtils_1.GameUtils.ConvertToMap(this.specialplanLength(), this.specialplanKey, this
            .specialplanValue, this)
    }
    specialplanKey(t) {
        return this.specialplan(t)
            ?.key()
    }
    specialplanValue(t) {
        return this.specialplan(t)
            ?.value()
    }
    get NormalPlan() {
        return GameUtils_1.GameUtils.ConvertToMap(this.normalplanLength(), this.normalplanKey, this.normalplanValue,
            this)
    }
    normalplanKey(t) {
        return this.normalplan(t)
            ?.key()
    }
    normalplanValue(t) {
        return this.normalplan(t)
            ?.value()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsPhantomOneKeyEquip(t, i) {
        return (i || new PhantomOneKeyEquip)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetLevelrangeAt(t) {
        return this.levelrange(t)
    }
    levelrange(t) {
        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    levelrangeLength() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    levelrangeArray() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    firstvisioncost() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    firstvisionspecial() {
        var t = this.J7.__offset(this.z7, 10);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    GetSpecialplanAt(t, i) {
        return this.specialplan(t)
    }
    specialplan(t, i) {
        var s = this.J7.__offset(this.z7, 12);
        return s ? (i || new DicIntInt_1.DicIntInt)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    specialplanLength() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetNormalplanAt(t, i) {
        return this.normalplan(t)
    }
    normalplan(t, i) {
        var s = this.J7.__offset(this.z7, 14);
        return s ? (i || new DicIntInt_1.DicIntInt)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    normalplanLength() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.PhantomOneKeyEquip = PhantomOneKeyEquip;
//# sourceMappingURL=PhantomOneKeyEquip.js.map
