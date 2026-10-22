"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolExamScoreRank = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SolarSchoolExamScoreRank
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
    get GroupId()
    {
        return this.groupid()
    }
    get ScoreMin()
    {
        return this.scoremin()
    }
    get ScoreMax()
    {
        return this.scoremax()
    }
    get RankRandMax()
    {
        return this.rankrandmax()
    }
    get RankRandMin()
    {
        return this.rankrandmin()
    }
    get RankIcon()
    {
        return this.rankicon()
    }
    __init(t, r)
    {
        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsSolarSchoolExamScoreRank(t, r)
    {
        return (r || new SolarSchoolExamScoreRank).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    scoremin()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    scoremax()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rankrandmax()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rankrandmin()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rankicon(t)
    {
        var r = this.J7.__offset(this.z7, 16);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
}
exports.SolarSchoolExamScoreRank = SolarSchoolExamScoreRank;
//# sourceMappingURL=SolarSchoolExamScoreRank.js.map
