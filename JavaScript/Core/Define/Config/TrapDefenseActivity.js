"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseActivity = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
IntArray_1 = require("./SubType/IntArray");
class TrapDefenseActivity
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
    get InstId()
    {

        return this.instid()
    }
    get ModeType()
    {

        return this.modetype()
    }
    get GroupId()
    {

        return this.groupid()
    }
    get LevelGaining()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.levelgainingLength(); this.levelgaining, this)
    }
    get OpenDay()
    {

        return this.openday()
    }
    get OpenCondition()
    {

        return this.opencondition()
    }
    get NextId()
    {

        return this.nextid()
    }
    get StarRatingConditions()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.starratingconditionsLength(); this.starratingconditions, this)
    }
    get RewardStarLimit()
    {

        return this.rewardstarlimit()
    }
    get RewardMoneyCount()
    {

        return this.rewardmoneycount()
    }
    get RewardBuildingTypes()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.rewardbuildingtypesLength(); this.rewardbuildingtypes, this)
    }
    get RewardAuxiliaryTypes()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.rewardauxiliarytypesLength(); this.rewardauxiliarytypes, this)
    }
    get RewardBd()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.rewardbdLength(); this.rewardbd, this)
    }
    get InitHealth()
    {

        return this.inithealth()
    }
    get InitGold()
    {

        return this.initgold()
    }
    get InitMaxBuildingCount()
    {

        return this.initmaxbuildingcount()
    }
    get AuxiliarySummonCfgId()
    {

        return this.auxiliarysummoncfgid()
    }
    get DefaultBuildingType()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.defaultbuildingtypeLength(); this.defaultbuildingtype, this)
    }
    get DefaultAuxiliaryType()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.defaultauxiliarytypeLength(); this.defaultauxiliarytype, this)
    }
    get ForceBuildingType()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.forcebuildingtypeLength(); this.forcebuildingtype, this)
    }
    get ForceAuxiliaryType()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.forceauxiliarytypeLength(); this.forceauxiliarytype, this)
    }
    get RecommendBuildingType()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.recommendbuildingtypeLength(); this.recommendbuildingtype, this)
    }
    get RecommendAuxiliaryType()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.recommendauxiliarytypeLength(); this.recommendauxiliarytype, this)
    }
    get BaseEquipCount()
    {

        return this.baseequipcount()
    }
    get BaseAuxiliaryCount()
    {

        return this.baseauxiliarycount()
    }
    get BaseResolvePolluteCount()
    {

        return this.baseresolvepollutecount()
    }
    get Difficulty()
    {

        return this.difficulty()
    }
    get Name()
    {

        return this.name()
    }
    get LevelNameImage()
    {

        return this.levelnameimage()
    }
    get LevelImage()
    {

        return this.levelimage()
    }
    get ResultImage()
    {

        return this.resultimage()
    }
    get DifficultyDesc()
    {

        return this.difficultydesc()
    }
    get DifficultyDescArgs()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.difficultydescargsLength(); this.difficultydescargs, this)
    }
    get LockDesc()
    {

        return this.lockdesc()
    }
    get TargetDesc()
    {

        return this.targetdesc()
    }
    get RewardDrop()
    {

        return this.rewarddrop()
    }
    get RewardDesc()
    {

        return this.rewarddesc()
    }
    get UseBdList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.usebdlistLength(); this.usebdlist, this)
    }
    get GuranteeDraw()
    {

        return this.guranteedraw()
    }
    get MonsterWaveMainId()
    {

        return this.monsterwavemainid()
    }
    get LoopStartWaveId()
    {

        return this.loopstartwaveid()
    }
    get LoopStartWaveDesc()
    {

        return this.loopstartwavedesc()
    }
    get SplineList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.splinelistLength(); this.splinelist, this)
    }
    get LevelMapUiShow()
    {

        return this.levelmapuishow()
    }
    get UnlockLevelNeedStar()
    {

        return this.unlocklevelneedstar()
    }
    get NeedStarWhenPause()
    {

        return this.needstarwhenpause()
    }
    get IsCanSave()
    {

        return this.iscansave()
    }
    get WorldKillZ()
    {

        return this.worldkillz()
    }
    get ObstacleSegments()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.obstaclesegmentsLength(); this.obstaclesegments, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsTrapDefenseActivity(t, i)
    {

        return (i || new TrapDefenseActivity).__init(t.readInt32(t.position()) + t.position(), t)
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
    instid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    modetype()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetLevelgainingAt(t)
    {

        return this.levelgaining(t)
    }
    levelgaining(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    levelgainingLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    levelgainingArray()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    openday()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    opencondition()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    nextid()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetStarratingconditionsAt(t, i)
    {

        return this.starratingconditions(t)
    }
    starratingconditions(t, i)
    {

        var s = this.J7.__offset(this.z7, 22);
        return s ? (i || new IntArray_1.IntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    starratingconditionsLength()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rewardstarlimit()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    rewardmoneycount()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRewardbuildingtypesAt(t)
    {

        return this.rewardbuildingtypes(t)
    }
    rewardbuildingtypes(t)
    {

        var i = this.J7.__offset(this.z7, 28);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    rewardbuildingtypesLength()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rewardbuildingtypesArray()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRewardauxiliarytypesAt(t)
    {

        return this.rewardauxiliarytypes(t)
    }
    rewardauxiliarytypes(t)
    {

        var i = this.J7.__offset(this.z7, 30);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    rewardauxiliarytypesLength()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rewardauxiliarytypesArray()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRewardbdAt(t)
    {

        return this.rewardbd(t)
    }
    rewardbd(t)
    {

        var i = this.J7.__offset(this.z7, 32);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    rewardbdLength()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rewardbdArray()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    inithealth()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    initgold()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    initmaxbuildingcount()
    {

        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    auxiliarysummoncfgid()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDefaultbuildingtypeAt(t)
    {

        return this.defaultbuildingtype(t)
    }
    defaultbuildingtype(t)
    {

        var i = this.J7.__offset(this.z7, 42);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    defaultbuildingtypeLength()
    {

        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    defaultbuildingtypeArray()
    {

        var t = this.J7.__offset(this.z7, 42);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDefaultauxiliarytypeAt(t)
    {

        return this.defaultauxiliarytype(t)
    }
    defaultauxiliarytype(t)
    {

        var i = this.J7.__offset(this.z7, 44);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    defaultauxiliarytypeLength()
    {

        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    defaultauxiliarytypeArray()
    {

        var t = this.J7.__offset(this.z7, 44);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetForcebuildingtypeAt(t)
    {

        return this.forcebuildingtype(t)
    }
    forcebuildingtype(t)
    {

        var i = this.J7.__offset(this.z7, 46);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    forcebuildingtypeLength()
    {

        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    forcebuildingtypeArray()
    {

        var t = this.J7.__offset(this.z7, 46);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetForceauxiliarytypeAt(t)
    {

        return this.forceauxiliarytype(t)
    }
    forceauxiliarytype(t)
    {

        var i = this.J7.__offset(this.z7, 48);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    forceauxiliarytypeLength()
    {

        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    forceauxiliarytypeArray()
    {

        var t = this.J7.__offset(this.z7, 48);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRecommendbuildingtypeAt(t)
    {

        return this.recommendbuildingtype(t)
    }
    recommendbuildingtype(t)
    {

        var i = this.J7.__offset(this.z7, 50);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    recommendbuildingtypeLength()
    {

        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendbuildingtypeArray()
    {

        var t = this.J7.__offset(this.z7, 50);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRecommendauxiliarytypeAt(t)
    {

        return this.recommendauxiliarytype(t)
    }
    recommendauxiliarytype(t)
    {

        var i = this.J7.__offset(this.z7, 52);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    recommendauxiliarytypeLength()
    {

        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendauxiliarytypeArray()
    {

        var t = this.J7.__offset(this.z7, 52);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    baseequipcount()
    {

        var t = this.J7.__offset(this.z7, 54);
        return t ? this.J7.readInt32(this.z7 + t) : 3
    }
    baseauxiliarycount()
    {

        var t = this.J7.__offset(this.z7, 56);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    baseresolvepollutecount()
    {

        var t = this.J7.__offset(this.z7, 58);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    difficulty()
    {

        var t = this.J7.__offset(this.z7, 60);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var i = this.J7.__offset(this.z7, 62);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    levelnameimage(t)
    {

        var i = this.J7.__offset(this.z7, 64);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    levelimage(t)
    {

        var i = this.J7.__offset(this.z7, 66);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    resultimage(t)
    {

        var i = this.J7.__offset(this.z7, 68);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    difficultydesc(t)
    {

        var i = this.J7.__offset(this.z7, 70);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetDifficultydescargsAt(t)
    {

        return this.difficultydescargs(t)
    }
    difficultydescargs(t, i)
    {

        var s = this.J7.__offset(this.z7, 72);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    difficultydescargsLength()
    {

        var t = this.J7.__offset(this.z7, 72);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    lockdesc(t)
    {

        var i = this.J7.__offset(this.z7, 74);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    targetdesc(t)
    {

        var i = this.J7.__offset(this.z7, 76);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    rewarddrop()
    {

        var t = this.J7.__offset(this.z7, 78);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewarddesc(t)
    {

        var i = this.J7.__offset(this.z7, 80);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetUsebdlistAt(t)
    {

        return this.usebdlist(t)
    }
    usebdlist(t)
    {

        var i = this.J7.__offset(this.z7, 82);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    usebdlistLength()
    {

        var t = this.J7.__offset(this.z7, 82);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    usebdlistArray()
    {

        var t = this.J7.__offset(this.z7, 82);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    guranteedraw()
    {

        var t = this.J7.__offset(this.z7, 84);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    monsterwavemainid()
    {

        var t = this.J7.__offset(this.z7, 86);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    loopstartwaveid()
    {

        var t = this.J7.__offset(this.z7, 88);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    loopstartwavedesc(t)
    {

        var i = this.J7.__offset(this.z7, 90);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetSplinelistAt(t)
    {

        return this.splinelist(t)
    }
    splinelist(t)
    {

        var i = this.J7.__offset(this.z7, 92);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    splinelistLength()
    {

        var t = this.J7.__offset(this.z7, 92);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    splinelistArray()
    {

        var t = this.J7.__offset(this.z7, 92);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    levelmapuishow(t)
    {

        var i = this.J7.__offset(this.z7, 94);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    unlocklevelneedstar()
    {

        var t = this.J7.__offset(this.z7, 96);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    needstarwhenpause()
    {

        var t = this.J7.__offset(this.z7, 98);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    iscansave()
    {

        var t = this.J7.__offset(this.z7, 100);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    worldkillz()
    {

        var t = this.J7.__offset(this.z7, 102);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetObstaclesegmentsAt(t, i)
    {

        return this.obstaclesegments(t)
    }
    obstaclesegments(t, i)
    {

        var s = this.J7.__offset(this.z7, 104);
        return s ? (i || new IntArray_1.IntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    obstaclesegmentsLength()
    {

        var t = this.J7.__offset(this.z7, 104);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.TrapDefenseActivity = TrapDefenseActivity;
//# sourceMappingURL=TrapDefenseActivity.js.map
