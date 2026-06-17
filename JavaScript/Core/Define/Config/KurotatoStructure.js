"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoStructure = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntFloat_1 = require("./SubType/DicIntFloat"),
    DicIntInt_1 = require("./SubType/DicIntInt");
class KurotatoStructure {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get BasicProperty() {
        return this.basicproperty()
    }
    get TemplateId() {
        return this.templateid()
    }
    get SimpleCombatSubtypeId() {
        return this.simplecombatsubtypeid()
    }
    get Deathrattles() {
        return GameUtils_1.GameUtils.ConvertToArray(this.deathrattlesLength(), this.deathrattles, this)
    }
    get Type() {
        return this.type()
    }
    get Param1() {
        return this.param1()
    }
    get Param2() {
        return this.param2()
    }
    get Param3() {
        return this.param3()
    }
    get Param4() {
        return this.param4()
    }
    get Param5() {
        return this.param5()
    }
    get Param6() {
        return this.param6()
    }
    get InheritScale() {
        return GameUtils_1.GameUtils.ConvertToMap(this.inheritscaleLength(), this.inheritscaleKey, this
            .inheritscaleValue, this)
    }
    inheritscaleKey(t) {
        return this.inheritscale(t)
            ?.key()
    }
    inheritscaleValue(t) {
        return this.inheritscale(t)
            ?.value()
    }
    get InheritSource() {
        return GameUtils_1.GameUtils.ConvertToMap(this.inheritsourceLength(), this.inheritsourceKey, this
            .inheritsourceValue, this)
    }
    inheritsourceKey(t) {
        return this.inheritsource(t)
            ?.key()
    }
    inheritsourceValue(t) {
        return this.inheritsource(t)
            ?.value()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsKurotatoStructure(t, i) {
        return (i || new KurotatoStructure)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    basicproperty() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    templateid() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    simplecombatsubtypeid() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDeathrattlesAt(t) {
        return this.deathrattles(t)
    }
    deathrattles(t) {
        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    deathrattlesLength() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    deathrattlesArray() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    type(t) {
        var i = this.J7.__offset(this.z7, 14),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    param1(t) {
        var i = this.J7.__offset(this.z7, 16),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    param2(t) {
        var i = this.J7.__offset(this.z7, 18),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    param3(t) {
        var i = this.J7.__offset(this.z7, 20),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    param4(t) {
        var i = this.J7.__offset(this.z7, 22),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    param5(t) {
        var i = this.J7.__offset(this.z7, 24),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    param6(t) {
        var i = this.J7.__offset(this.z7, 26),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    GetInheritscaleAt(t, i) {
        return this.inheritscale(t)
    }
    inheritscale(t, i) {
        var r = this.J7.__offset(this.z7, 28);
        return r ? (i || new DicIntFloat_1.DicIntFloat)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + r) + 4 * t), this.J7) : null
    }
    inheritscaleLength() {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetInheritsourceAt(t, i) {
        return this.inheritsource(t)
    }
    inheritsource(t, i) {
        var r = this.J7.__offset(this.z7, 30);
        return r ? (i || new DicIntInt_1.DicIntInt)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + r) + 4 * t), this.J7) : null
    }
    inheritsourceLength() {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.KurotatoStructure = KurotatoStructure;
//# sourceMappingURL=KurotatoStructure.js.map
