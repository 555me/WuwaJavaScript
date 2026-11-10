"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Tetris = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
IntIntMap_1 = require("./SubType/IntIntMap");
TetrisBombConfig_1 = require("./SubType/TetrisBombConfig");
TetrisRotationConfig_1 = require("./SubType/TetrisRotationConfig");
class Tetris
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {
        return this.id()
    }
    get ActivityId()
    {
        return this.activityid()
    }
    get GroupId()
    {
        return this.groupid()
    }
    get UnlockId()
    {
        return this.unlockid()
    }
    get Mode()
    {
        return this.mode()
    }
    get TargetResult()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.targetresultLength(); this.targetresultKey; this.targetresultValue, this)
    }
    targetresultKey(t)
    {
        return this.targetresult(t)?.key()
    }
    targetresultValue(t)
    {
        return this.targetresult(t)?.value()
    }
    get TargetResults()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.targetresultsLength(); this.targetresults, this)
    }
    get OpenDay()
    {
        return this.openday()
    }
    get DropId()
    {
        return this.dropid()
    }
    get BlockNum()
    {
        return this.blocknum()
    }
    get TotalLevelName()
    {
        return this.totallevelname()
    }
    get LevelName()
    {
        return this.levelname()
    }
    get LevelDes()
    {
        return this.leveldes()
    }
    get ReduceDiffCnt()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.reducediffcntLength(); this.reducediffcnt, this)
    }
    get TakeBackCnt()
    {
        return this.takebackcnt()
    }
    get HelpId()
    {
        return this.helpid()
    }
    get FlowId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.flowidLength(); this.flowid, this)
    }
    get ConditionGroup()
    {
        return this.conditiongroup()
    }
    get EnableRotation()
    {
        return this.enablerotation()
    }
    get RotationConfig()
    {
        return this.rotationconfig()
    }
    get BombConfig()
    {
        return this.bombconfig()
    }
    get NeedRecord()
    {
        return this.needrecord()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsTetris(t, i)
    {
        return (i || new Tetris).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mode()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTargetresultAt(t, i)
    {
        return this.targetresult(t)
    }
    targetresult(t, i)
    {
        var s = this.J7.__offset(this.z7, 14);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    targetresultLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetTargetresultsAt(t, i)
    {
        return this.targetresults(t)
    }
    targetresults(t, i)
    {
        var s = this.J7.__offset(this.z7, 16);
        return s ? (i || new IntIntMap_1.IntIntMap).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    targetresultsLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    openday()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    blocknum()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    totallevelname(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    levelname(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    leveldes(t)
    {
        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetReducediffcntAt(t)
    {
        return this.reducediffcnt(t)
    }
    reducediffcnt(t)
    {
        var i = this.J7.__offset(this.z7, 30);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    reducediffcntLength()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    reducediffcntArray()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    takebackcnt()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    helpid()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetFlowidAt(t)
    {
        return this.flowid(t)
    }
    flowid(t, i)
    {
        var s = this.J7.__offset(this.z7, 36);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    flowidLength()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    conditiongroup()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    enablerotation()
    {
        var t = this.J7.__offset(this.z7, 40);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    rotationconfig(t)
    {
        var i = this.J7.__offset(this.z7, 42);
        return i ? (t || new TetrisRotationConfig_1.TetrisRotationConfig).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    bombconfig(t)
    {
        var i = this.J7.__offset(this.z7, 44);
        return i ? (t || new TetrisBombConfig_1.TetrisBombConfig).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    needrecord()
    {
        var t = this.J7.__offset(this.z7, 46);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.Tetris = Tetris;
//# sourceMappingURL=Tetris.js.map
