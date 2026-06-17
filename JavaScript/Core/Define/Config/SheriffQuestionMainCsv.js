"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffQuestionMainCsv = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SheriffQuestionMainCsv {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Remark() {
        return this.remark()
    }
    get ClueIds() {
        return GameUtils_1.GameUtils.ConvertToArray(this.clueidsLength(), this.clueids, this)
    }
    get QuestionConfigs() {
        return this.questionconfigs()
    }
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsSheriffQuestionMainCsv(t, s) {
        return (s || new SheriffQuestionMainCsv)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    remark(t) {
        var s = this.J7.__offset(this.z7, 6),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    GetClueidsAt(t) {
        return this.clueids(t)
    }
    clueids(t) {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    clueidsLength() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    clueidsArray() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    questionconfigs(t) {
        var s = this.J7.__offset(this.z7, 10),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
}
exports.SheriffQuestionMainCsv = SheriffQuestionMainCsv;
//# sourceMappingURL=SheriffQuestionMainCsv.js.map
