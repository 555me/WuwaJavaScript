"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RacingBetsGroupMatch = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RacingBetsGroupMatch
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
    get SeasonId()
    {

        return this.seasonid()
    }
    get AdvancedGroupId()
    {

        return this.advancedgroupid()
    }
    get LoseGroupId()
    {

        return this.losegroupid()
    }
    get Type()
    {

        return this.type()
    }
    get SortId()
    {

        return this.sortid()
    }
    get Name()
    {

        return this.name()
    }
    get ShortName()
    {

        return this.shortname()
    }
    get LegMatches()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.legmatchesLength(); this.legmatches, this)
    }
    get DangoList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.dangolistLength(); this.dangolist, this)
    }
    get AdvancedDangoCount()
    {

        return this.advanceddangocount()
    }
    get NextMatchId()
    {

        return this.nextmatchid()
    }
    get ResultShowType()
    {

        return this.resultshowtype()
    }
    get DangoIsOnlyReadServerData()
    {

        return this.dangoisonlyreadserverdata()
    }
    get DangoSourceMatchScheduleId()
    {

        return this.dangosourcematchscheduleid()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRacingBetsGroupMatch(t, s)
    {

        return (s || new RacingBetsGroupMatch).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    seasonid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    advancedgroupid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    losegroupid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    shortname(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetLegmatchesAt(t)
    {

        return this.legmatches(t)
    }
    legmatches(t)
    {

        var s = this.J7.__offset(this.z7, 20);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    legmatchesLength()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    legmatchesArray()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDangolistAt(t)
    {

        return this.dangolist(t)
    }
    dangolist(t)
    {

        var s = this.J7.__offset(this.z7, 22);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    dangolistLength()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    dangolistArray()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    advanceddangocount()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    nextmatchid()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    resultshowtype()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dangoisonlyreadserverdata()
    {

        var t = this.J7.__offset(this.z7, 30);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    dangosourcematchscheduleid()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RacingBetsGroupMatch = RacingBetsGroupMatch;
//# sourceMappingURL=RacingBetsGroupMatch.js.map
