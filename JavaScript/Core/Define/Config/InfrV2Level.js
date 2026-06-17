"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrV2Level = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntInt_1 = require("./SubType/DicIntInt");
class InfrV2Level {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Level() {
        return this.level()
    }
    get ConditionId() {
        return this.conditionid()
    }
    get Requirement() {
        return GameUtils_1.GameUtils.ConvertToMap(this.requirementLength(), this.requirementKey, this
            .requirementValue, this)
    }
    requirementKey(t) {
        return this.requirement(t)
            ?.key()
    }
    requirementValue(t) {
        return this.requirement(t)
            ?.value()
    }
    get Description() {
        return this.description()
    }
    get Name() {
        return this.name()
    }
    get InfoPicturePath() {
        return this.infopicturepath()
    }
    get BuildSuccessDes() {
        return this.buildsuccessdes()
    }
    get JumpId() {
        return this.jumpid()
    }
    __init(t, e) {
        return this.z7 = t, this.J7 = e, this
    }
    static getRootAsInfrV2Level(t, e) {
        return (e || new InfrV2Level)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    level() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conditionid() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRequirementAt(t, e) {
        return this.requirement(t)
    }
    requirement(t, e) {
        var i = this.J7.__offset(this.z7, 8);
        return i ? (e || new DicIntInt_1.DicIntInt)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t), this.J7) : null
    }
    requirementLength() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    description(t) {
        var e = this.J7.__offset(this.z7, 10),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    name(t) {
        var e = this.J7.__offset(this.z7, 12),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    infopicturepath(t) {
        var e = this.J7.__offset(this.z7, 14),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    buildsuccessdes(t) {
        var e = this.J7.__offset(this.z7, 16),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    jumpid() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.InfrV2Level = InfrV2Level;
//# sourceMappingURL=InfrV2Level.js.map
