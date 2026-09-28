"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RhythmSubLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class RhythmSubLevel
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
    get LevelId()
    {
        return this.levelid()
    }
    get InstId()
    {
        return this.instid()
    }
    get PreLevel()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.prelevelLength(); this.prelevelKey; this.prelevelValue, this)
    }
    prelevelKey(t)
    {
        return this.prelevel(t)?.key()
    }
    prelevelValue(t)
    {
        return this.prelevel(t)?.value()
    }
    get Difficulty()
    {
        return this.difficulty()
    }
    get StarLevel()
    {
        return this.starlevel()
    }
    get JsonId()
    {
        return this.jsonid()
    }
    get RatingJudNew()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.ratingjudnewLength(); this.ratingjudnew, this)
    }
    get LockTips()
    {
        return this.locktips()
    }
    get Guide()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.guideLength(); this.guide, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRhythmSubLevel(t, i)
    {
        return (i || new RhythmSubLevel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPrelevelAt(t, i)
    {
        return this.prelevel(t)
    }
    prelevel(t, i)
    {
        var s = this.J7.__offset(this.z7, 10);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    prelevelLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    difficulty()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    starlevel()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    jsonid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRatingjudnewAt(t)
    {
        return this.ratingjudnew(t)
    }
    ratingjudnew(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    ratingjudnewLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    ratingjudnewArray()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    locktips(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetGuideAt(t)
    {
        return this.guide(t)
    }
    guide(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    guideLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    guideArray()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.RhythmSubLevel = RhythmSubLevel;
//# sourceMappingURL=RhythmSubLevel.js.map
