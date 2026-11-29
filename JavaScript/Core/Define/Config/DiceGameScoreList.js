"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiceGameScoreList = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DiceGameScoreList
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
    get ActivityIdList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.activityidlistLength(); this.activityidlist, this)
    }
    get PointList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.pointlistLength(); this.pointlist, this)
    }
    get Score()
    {
        return this.score()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDiceGameScoreList(t, i)
    {
        return (i || new DiceGameScoreList).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetActivityidlistAt(t)
    {
        return this.activityidlist(t)
    }
    activityidlist(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    activityidlistLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    activityidlistArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetPointlistAt(t)
    {
        return this.pointlist(t)
    }
    pointlist(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    pointlistLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    pointlistArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    score()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DiceGameScoreList = DiceGameScoreList;
//# sourceMappingURL=DiceGameScoreList.js.map
