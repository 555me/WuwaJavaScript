"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoBuild = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntInt_1 = require("./SubType/DicIntInt");
class KurotatoBuild {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Name() {
        return this.name()
    }
    get Desc() {
        return this.desc()
    }
    get Icon() {
        return this.icon()
    }
    get WeightMultiply() {
        return GameUtils_1.GameUtils.ConvertToMap(this.weightmultiplyLength(), this.weightmultiplyKey, this
            .weightmultiplyValue, this)
    }
    weightmultiplyKey(t) {
        return this.weightmultiply(t)
            ?.key()
    }
    weightmultiplyValue(t) {
        return this.weightmultiply(t)
            ?.value()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsKurotatoBuild(t, i) {
        return (i || new KurotatoBuild)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t) {
        var i = this.J7.__offset(this.z7, 6),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    desc(t) {
        var i = this.J7.__offset(this.z7, 8),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    icon(t) {
        var i = this.J7.__offset(this.z7, 10),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    GetWeightmultiplyAt(t, i) {
        return this.weightmultiply(t)
    }
    weightmultiply(t, i) {
        var s = this.J7.__offset(this.z7, 12);
        return s ? (i || new DicIntInt_1.DicIntInt)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    weightmultiplyLength() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.KurotatoBuild = KurotatoBuild;
//# sourceMappingURL=KurotatoBuild.js.map
