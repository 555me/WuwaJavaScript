"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrV2TreeBuild = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntInt_1 = require("./SubType/DicIntInt");
class InfrV2TreeBuild {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get MarkId() {
        return this.markid()
    }
    get AreaId() {
        return this.areaid()
    }
    get DungeonId() {
        return this.dungeonid()
    }
    get ConditionId() {
        return this.conditionid()
    }
    get PreQuest() {
        return this.prequest()
    }
    get LockJumpId() {
        return this.lockjumpid()
    }
    get JumpId() {
        return this.jumpid()
    }
    get BuildQuest() {
        return this.buildquest()
    }
    get BuildConditionQuestId() {
        return this.buildconditionquestid()
    }
    get Requirement() {
        return GameUtils_1.GameUtils.ConvertToMap(this.requirementLength(), this.requirementKey, this.requirementValue, this)
    }
    requirementKey(t) {
        return this.requirement(t)?.key()
    }
    requirementValue(t) {
        return this.requirement(t)?.value()
    }
    get FireExpReward() {
        return GameUtils_1.GameUtils.ConvertToMap(this.fireexprewardLength(), this.fireexprewardKey, this.fireexprewardValue, this)
    }
    fireexprewardKey(t) {
        return this.fireexpreward(t)?.key()
    }
    fireexprewardValue(t) {
        return this.fireexpreward(t)?.value()
    }
    get QuestList() {
        return GameUtils_1.GameUtils.ConvertToArray(this.questlistLength(), this.questlist, this)
    }
    get FinishCondition() {
        return GameUtils_1.GameUtils.ConvertToArray(this.finishconditionLength(), this.finishcondition, this)
    }
    get QuestAccessPath() {
        return GameUtils_1.GameUtils.ConvertToArray(this.questaccesspathLength(), this.questaccesspath, this)
    }
    get ItemNum() {
        return GameUtils_1.GameUtils.ConvertToArray(this.itemnumLength(), this.itemnum, this)
    }
    get Name() {
        return this.name()
    }
    get Description() {
        return this.description()
    }
    get InfoPicturePath() {
        return this.infopicturepath()
    }
    get BodyCameraSettingsName() {
        return this.bodycamerasettingsname()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsInfrV2TreeBuild(t, i) {
        return (i || new InfrV2TreeBuild).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    markid() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    areaid() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dungeonid() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conditionid() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    prequest() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lockjumpid() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    jumpid() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    buildquest() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    buildconditionquestid() {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRequirementAt(t, i) {
        return this.requirement(t)
    }
    requirement(t, i) {
        var s = this.J7.__offset(this.z7, 24);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    requirementLength() {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetFireexprewardAt(t, i) {
        return this.fireexpreward(t)
    }
    fireexpreward(t, i) {
        var s = this.J7.__offset(this.z7, 26);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    fireexprewardLength() {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetQuestlistAt(t) {
        return this.questlist(t)
    }
    questlist(t) {
        var i = this.J7.__offset(this.z7, 28);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    questlistLength() {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    questlistArray() {
        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes().buffer, this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetFinishconditionAt(t) {
        return this.finishcondition(t)
    }
    finishcondition(t) {
        var i = this.J7.__offset(this.z7, 30);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    finishconditionLength() {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    finishconditionArray() {
        var t = this.J7.__offset(this.z7, 30);
        return t ? new Int32Array(this.J7.bytes().buffer, this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetQuestaccesspathAt(t) {
        return this.questaccesspath(t)
    }
    questaccesspath(t) {
        var i = this.J7.__offset(this.z7, 32);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    questaccesspathLength() {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    questaccesspathArray() {
        var t = this.J7.__offset(this.z7, 32);
        return t ? new Int32Array(this.J7.bytes().buffer, this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetItemnumAt(t) {
        return this.itemnum(t)
    }
    itemnum(t) {
        var i = this.J7.__offset(this.z7, 34);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    itemnumLength() {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    itemnumArray() {
        var t = this.J7.__offset(this.z7, 34);
        return t ? new Int32Array(this.J7.bytes().buffer, this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    name(t) {
        var i = this.J7.__offset(this.z7, 36),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    description(t) {
        var i = this.J7.__offset(this.z7, 38),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    infopicturepath(t) {
        var i = this.J7.__offset(this.z7, 40),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bodycamerasettingsname(t) {
        var i = this.J7.__offset(this.z7, 42),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.InfrV2TreeBuild = InfrV2TreeBuild;
//# sourceMappingURL=InfrV2TreeBuild.js.map