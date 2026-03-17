"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.Tetris = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntInt_1 = require("./SubType/DicIntInt"),
    IntIntMap_1 = require("./SubType/IntIntMap");
class Tetris {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get ActivityId() {
        return this.activityid()
    }
    get GroupId() {
        return this.groupid()
    }
    get UnlockId() {
        return this.unlockid()
    }
    get Mode() {
        return this.mode()
    }
    get TargetResult() {
        return GameUtils_1.GameUtils.ConvertToMap(this.targetresultLength(), this.targetresultKey, this.targetresultValue, this)
    }
    targetresultKey(t) {
        return this.targetresult(t)?.key()
    }
    targetresultValue(t) {
        return this.targetresult(t)?.value()
    }
    get TargetResults() {
        return GameUtils_1.GameUtils.ConvertToArray(this.targetresultsLength(), this.targetresults, this)
    }
    get OpenDay() {
        return this.openday()
    }
    get DropId() {
        return this.dropid()
    }
    get BlockNum() {
        return this.blocknum()
    }
    get TotalLevelName() {
        return this.totallevelname()
    }
    get LevelName() {
        return this.levelname()
    }
    get LevelDes() {
        return this.leveldes()
    }
    get ReduceDiffCnt() {
        return GameUtils_1.GameUtils.ConvertToArray(this.reducediffcntLength(), this.reducediffcnt, this)
    }
    get TakeBackCnt() {
        return this.takebackcnt()
    }
    get HelpId() {
        return this.helpid()
    }
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsTetris(t, s) {
        return (s || new Tetris).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockid() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mode() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTargetresultAt(t, s) {
        return this.targetresult(t)
    }
    targetresult(t, s) {
        var i = this.J7.__offset(this.z7, 14);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t), this.J7) : null
    }
    targetresultLength() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetTargetresultsAt(t, s) {
        return this.targetresults(t)
    }
    targetresults(t, s) {
        var i = this.J7.__offset(this.z7, 16);
        return i ? (s || new IntIntMap_1.IntIntMap).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t), this.J7) : null
    }
    targetresultsLength() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    openday() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    blocknum() {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    totallevelname(t) {
        var s = this.J7.__offset(this.z7, 24),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    levelname(t) {
        var s = this.J7.__offset(this.z7, 26),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    leveldes(t) {
        var s = this.J7.__offset(this.z7, 28),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetReducediffcntAt(t) {
        return this.reducediffcnt(t)
    }
    reducediffcnt(t) {
        var s = this.J7.__offset(this.z7, 30);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    reducediffcntLength() {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    reducediffcntArray() {
        var t = this.J7.__offset(this.z7, 30);
        return t ? new Int32Array(this.J7.bytes().buffer, this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    takebackcnt() {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    helpid() {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.Tetris = Tetris;
//# sourceMappingURL=Tetris.js.map