"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballLevelConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class PinballLevelConfig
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
    get ShowRoleId()
    {

        return this.showroleid()
    }
    get Type()
    {

        return this.type()
    }
    get PreLevelIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.prelevelidsLength(); this.prelevelids, this)
    }
    get FirstClearDropId()
    {

        return this.firstcleardropid()
    }
    get InstId()
    {

        return this.instid()
    }
    get Name()
    {

        return this.name()
    }
    get Desc()
    {

        return this.desc()
    }
    get Icon()
    {

        return this.icon()
    }
    get StarCond()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.starcondLength(); this.starcond, this)
    }
    get RecommendRole()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.recommendroleLength(); this.recommendrole, this)
    }
    get TrailRole()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.trailroleLength(); this.trailrole, this)
    }
    get ScoreDesc()
    {

        return this.scoredesc()
    }
    get ScoreLevelReward()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.scorelevelrewardLength(); this.scorelevelrewardKey; this.scorelevelrewardValue, this)
    }
    scorelevelrewardKey(t)
    {

        return this.scorelevelreward(t)?.key()
    }
    scorelevelrewardValue(t)
    {

        return this.scorelevelreward(t)?.value()
    }
    get LevelTime()
    {

        return this.leveltime()
    }
    get TowerNum()
    {

        return this.towernum()
    }
    get IsTowerBoss()
    {

        return this.istowerboss()
    }
    get ScoreRatio()
    {

        return this.scoreratio()
    }
    get MaxRevive()
    {

        return this.maxrevive()
    }
    get FormationGroup()
    {

        return this.formationgroup()
    }
    get FailTipsTxt()
    {

        return this.failtipstxt()
    }
    get LevelBg()
    {

        return this.levelbg()
    }
    get NextLevelId()
    {

        return this.nextlevelid()
    }
    get RecommendLevel()
    {

        return this.recommendlevel()
    }
    get AvgStyle()
    {

        return this.avgstyle()
    }
    get FeverBarMaterialPath()
    {

        return this.feverbarmaterialpath()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPinballLevelConfig(t, i)
    {

        return (i || new PinballLevelConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showroleid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPrelevelidsAt(t)
    {

        return this.prelevelids(t)
    }
    prelevelids(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    prelevelidsLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    prelevelidsArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    firstcleardropid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    desc(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetStarcondAt(t)
    {

        return this.starcond(t)
    }
    starcond(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    starcondLength()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    starcondArray()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRecommendroleAt(t)
    {

        return this.recommendrole(t)
    }
    recommendrole(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    recommendroleLength()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendroleArray()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetTrailroleAt(t)
    {

        return this.trailrole(t)
    }
    trailrole(t)
    {

        var i = this.J7.__offset(this.z7, 26);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    trailroleLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    trailroleArray()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    scoredesc(t)
    {

        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetScorelevelrewardAt(t, i)
    {

        return this.scorelevelreward(t)
    }
    scorelevelreward(t, i)
    {

        var s = this.J7.__offset(this.z7, 30);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    scorelevelrewardLength()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    leveltime()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    towernum()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    istowerboss()
    {

        var t = this.J7.__offset(this.z7, 36);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    scoreratio()
    {

        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxrevive()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    formationgroup()
    {

        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    failtipstxt(t)
    {

        var i = this.J7.__offset(this.z7, 44);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    levelbg(t)
    {

        var i = this.J7.__offset(this.z7, 46);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    nextlevelid()
    {

        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recommendlevel()
    {

        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    avgstyle()
    {

        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    feverbarmaterialpath(t)
    {

        var i = this.J7.__offset(this.z7, 54);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.PinballLevelConfig = PinballLevelConfig;
//# sourceMappingURL=PinballLevelConfig.js.map
