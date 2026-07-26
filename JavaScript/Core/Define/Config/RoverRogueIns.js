"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverRogueIns = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
IntArray_1 = require("./SubType/IntArray");
class RoverRogueIns
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get InstId()
    {
        return this.instid()
    }
    get ActivityId()
    {
        return this.activityid()
    }
    get RoadTypeList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.roadtypelistLength(); this.roadtypelist, this)
    }
    get RoverList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.roverlistLength(); this.roverlist, this)
    }
    get MaxLootNum()
    {
        return this.maxlootnum()
    }
    get BlessGroupNum()
    {
        return this.blessgroupnum()
    }
    get BlessGroupTargetBlessRoleId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.blessgrouptargetblessroleidLength(); this.blessgrouptargetblessroleid, this)
    }
    get Name()
    {
        return this.name()
    }
    get Difficulty()
    {
        return this.difficulty()
    }
    get SortId()
    {
        return this.sortid()
    }
    get IconPath()
    {
        return this.iconpath()
    }
    get LevelName()
    {
        return this.levelname()
    }
    get LevelDesc()
    {
        return this.leveldesc()
    }
    get LevelRoomNumDesc()
    {
        return this.levelroomnumdesc()
    }
    get LevelRoomNumParam()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.levelroomnumparamLength(); this.levelroomnumparam, this)
    }
    get LevelMonsterRateDesc()
    {
        return this.levelmonsterratedesc()
    }
    get LevelMonsterRateParam()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.levelmonsterrateparamLength(); this.levelmonsterrateparam, this)
    }
    get LevelRewardRateDesc()
    {
        return this.levelrewardratedesc()
    }
    get LevelRewardRateParam()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.levelrewardrateparamLength(); this.levelrewardrateparam, this)
    }
    get LevelDetailDesc()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.leveldetaildescLength(); this.leveldetaildesc, this)
    }
    get LevelDetailParam()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.leveldetailparamLength(); this.leveldetailparam, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRoverRogueIns(t, s)
    {
        return (s || new RoverRogueIns).__init(t.readInt32(t.position()) + t.position(), t)
    }
    instid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRoadtypelistAt(t)
    {
        return this.roadtypelist(t)
    }
    roadtypelist(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    roadtypelistLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    roadtypelistArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRoverlistAt(t)
    {
        return this.roverlist(t)
    }
    roverlist(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    roverlistLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    roverlistArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    maxlootnum()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    blessgroupnum()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 3
    }
    GetBlessgrouptargetblessroleidAt(t)
    {
        return this.blessgrouptargetblessroleid(t)
    }
    blessgrouptargetblessroleid(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    blessgrouptargetblessroleidLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    blessgrouptargetblessroleidArray()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    difficulty()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    iconpath(t)
    {
        var s = this.J7.__offset(this.z7, 24);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    levelname(t)
    {
        var s = this.J7.__offset(this.z7, 26);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    leveldesc(t)
    {
        var s = this.J7.__offset(this.z7, 28);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    levelroomnumdesc(t)
    {
        var s = this.J7.__offset(this.z7, 30);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetLevelroomnumparamAt(t)
    {
        return this.levelroomnumparam(t)
    }
    levelroomnumparam(t)
    {
        var s = this.J7.__offset(this.z7, 32);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    levelroomnumparamLength()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    levelroomnumparamArray()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    levelmonsterratedesc(t)
    {
        var s = this.J7.__offset(this.z7, 34);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetLevelmonsterrateparamAt(t)
    {
        return this.levelmonsterrateparam(t)
    }
    levelmonsterrateparam(t)
    {
        var s = this.J7.__offset(this.z7, 36);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    levelmonsterrateparamLength()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    levelmonsterrateparamArray()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    levelrewardratedesc(t)
    {
        var s = this.J7.__offset(this.z7, 38);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetLevelrewardrateparamAt(t)
    {
        return this.levelrewardrateparam(t)
    }
    levelrewardrateparam(t)
    {
        var s = this.J7.__offset(this.z7, 40);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    levelrewardrateparamLength()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    levelrewardrateparamArray()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetLeveldetaildescAt(t)
    {
        return this.leveldetaildesc(t)
    }
    leveldetaildesc(t, s)
    {
        var e = this.J7.__offset(this.z7, 42);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    leveldetaildescLength()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetLeveldetailparamAt(t, s)
    {
        return this.leveldetailparam(t)
    }
    leveldetailparam(t, s)
    {
        var e = this.J7.__offset(this.z7, 44);
        return e ? (s || new IntArray_1.IntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    leveldetailparamLength()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.RoverRogueIns = RoverRogueIns;
//# sourceMappingURL=RoverRogueIns.js.map
