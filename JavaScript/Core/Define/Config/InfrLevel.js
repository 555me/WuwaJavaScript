"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntInt_1 = require("./SubType/DicIntInt");
class InfrLevel {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Level() {
        return this.level()
    }
    get Exp() {
        return this.exp()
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
    get RoadCoinAdd() {
        return this.roadcoinadd()
    }
    get Reward() {
        return this.reward()
    }
    get Description() {
        return this.description()
    }
    get QuestDescriptions() {
        return GameUtils_1.GameUtils.ConvertToArray(this.questdescriptionsLength(), this.questdescriptions, this)
    }
    get QuestIds() {
        return GameUtils_1.GameUtils.ConvertToArray(this.questidsLength(), this.questids, this)
    }
    get Name() {
        return this.name()
    }
    get EffectDes() {
        return GameUtils_1.GameUtils.ConvertToArray(this.effectdesLength(), this.effectdes, this)
    }
    get StageDescription() {
        return this.stagedescription()
    }
    get InfoPicturePath() {
        return this.infopicturepath()
    }
    get MarkStageName() {
        return this.markstagename()
    }
    get BuildSuccessDes() {
        return this.buildsuccessdes()
    }
    get ScenePath() {
        return this.scenepath()
    }
    get JumpId() {
        return this.jumpid()
    }
    get VideoName() {
        return this.videoname()
    }
    get VideoPath() {
        return this.videopath()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsInfrLevel(t, i) {
        return (i || new InfrLevel)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    level() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    exp() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conditionid() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRequirementAt(t, i) {
        return this.requirement(t)
    }
    requirement(t, i) {
        var s = this.J7.__offset(this.z7, 10);
        return s ? (i || new DicIntInt_1.DicIntInt)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    requirementLength() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    roadcoinadd() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    reward() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    description(t) {
        var i = this.J7.__offset(this.z7, 16),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    GetQuestdescriptionsAt(t) {
        return this.questdescriptions(t)
    }
    questdescriptions(t, i) {
        var s = this.J7.__offset(this.z7, 18),
            s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    questdescriptionsLength() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetQuestidsAt(t) {
        return this.questids(t)
    }
    questids(t) {
        var i = this.J7.__offset(this.z7, 20);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    questidsLength() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    questidsArray() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    name(t) {
        var i = this.J7.__offset(this.z7, 22),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    GetEffectdesAt(t) {
        return this.effectdes(t)
    }
    effectdes(t, i) {
        var s = this.J7.__offset(this.z7, 24),
            s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    effectdesLength() {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    stagedescription(t) {
        var i = this.J7.__offset(this.z7, 26),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    infopicturepath(t) {
        var i = this.J7.__offset(this.z7, 28),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    markstagename(t) {
        var i = this.J7.__offset(this.z7, 30),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    buildsuccessdes(t) {
        var i = this.J7.__offset(this.z7, 32),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    scenepath(t) {
        var i = this.J7.__offset(this.z7, 34),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    jumpid() {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    videoname(t) {
        var i = this.J7.__offset(this.z7, 38),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    videopath(t) {
        var i = this.J7.__offset(this.z7, 40),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
}
exports.InfrLevel = InfrLevel;
//# sourceMappingURL=InfrLevel.js.map
