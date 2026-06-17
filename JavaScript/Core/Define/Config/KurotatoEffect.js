"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoEffect = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoEffect {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Type() {
        return this.type()
    }
    get DisableShow() {
        return this.disableshow()
    }
    get Desc() {
        return this.desc()
    }
    get DescArgs() {
        return GameUtils_1.GameUtils.ConvertToArray(this.descargsLength(), this.descargs, this)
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
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsKurotatoEffect(t, s) {
        return (s || new KurotatoEffect)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type(t) {
        var s = this.J7.__offset(this.z7, 6),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    disableshow() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t) {
        var s = this.J7.__offset(this.z7, 10),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    GetDescargsAt(t) {
        return this.descargs(t)
    }
    descargs(t) {
        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    descargsLength() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    descargsArray() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    param1(t) {
        var s = this.J7.__offset(this.z7, 14),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    param2(t) {
        var s = this.J7.__offset(this.z7, 16),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    param3(t) {
        var s = this.J7.__offset(this.z7, 18),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    param4(t) {
        var s = this.J7.__offset(this.z7, 20),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    param5(t) {
        var s = this.J7.__offset(this.z7, 22),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
}
exports.KurotatoEffect = KurotatoEffect;
//# sourceMappingURL=KurotatoEffect.js.map
