"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlChallenge = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class DangoBrawlChallenge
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
    get PreChallenge()
    {
        return this.prechallenge()
    }
    get SimpleName()
    {
        return this.simplename()
    }
    get Name()
    {
        return this.name()
    }
    get Icon()
    {
        return this.icon()
    }
    get SelIcon()
    {
        return this.selicon()
    }
    get BgNumIcon()
    {
        return this.bgnumicon()
    }
    get Desc()
    {
        return this.desc()
    }
    get FirstClearDropId()
    {
        return this.firstcleardropid()
    }
    get UnlockRoleId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.unlockroleidLength(); this.unlockroleid, this)
    }
    get RecommendRoleId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.recommendroleidLength(); this.recommendroleid, this)
    }
    get BgStyle()
    {
        return this.bgstyle()
    }
    get Mode()
    {
        return this.mode()
    }
    get SpineAtlasPaths()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.spineatlaspathsLength(); this.spineatlaspaths, this)
    }
    get SpineSkeletonDataPaths()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.spineskeletondatapathsLength(); this.spineskeletondatapaths, this)
    }
    get SpineNormalAnims()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.spinenormalanimsLength(); this.spinenormalanims, this)
    }
    get SpineLoopAnims()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.spineloopanimsLength(); this.spineloopanims, this)
    }
    get AdventureRoleIcon1()
    {
        return this.adventureroleicon1()
    }
    get AdventureRoleIcon2()
    {
        return this.adventureroleicon2()
    }
    get EnvirDesc()
    {
        return this.envirdesc()
    }
    get PassCondDesc()
    {
        return this.passconddesc()
    }
    get UnlockCondDesc()
    {
        return this.unlockconddesc()
    }
    get InstanceId()
    {
        return this.instanceid()
    }
    get WinCount()
    {
        return this.wincount()
    }
    get HpCount()
    {
        return this.hpcount()
    }
    get RoundList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.roundlistLength(); this.roundlist, this)
    }
    get DefaultRoleId()
    {
        return this.defaultroleid()
    }
    get ShopRefreshCostId()
    {
        return this.shoprefreshcostid()
    }
    get FatigueConfig()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.fatigueconfigLength(); this.fatigueconfig, this)
    }
    get AdditionRound()
    {
        return this.additionround()
    }
    get ShopDiscount()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.shopdiscountLength(); this.shopdiscountKey; this.shopdiscountValue, this)
    }
    shopdiscountKey(t)
    {
        return this.shopdiscount(t)?.key()
    }
    shopdiscountValue(t)
    {
        return this.shopdiscount(t)?.value()
    }
    get RecommendQuality()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.recommendqualityLength(); this.recommendqualityKey; this.recommendqualityValue, this)
    }
    recommendqualityKey(t)
    {
        return this.recommendquality(t)?.key()
    }
    recommendqualityValue(t)
    {
        return this.recommendquality(t)?.value()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDangoBrawlChallenge(t, i)
    {
        return (i || new DangoBrawlChallenge).__init(t.readInt32(t.position()) + t.position(), t)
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
    prechallenge()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    simplename(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    selicon(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgnumicon(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    desc(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    firstcleardropid()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetUnlockroleidAt(t)
    {
        return this.unlockroleid(t)
    }
    unlockroleid(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    unlockroleidLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    unlockroleidArray()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRecommendroleidAt(t)
    {
        return this.recommendroleid(t)
    }
    recommendroleid(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    recommendroleidLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendroleidArray()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    bgstyle()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mode()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSpineatlaspathsAt(t)
    {
        return this.spineatlaspaths(t)
    }
    spineatlaspaths(t, i)
    {
        var s = this.J7.__offset(this.z7, 32);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    spineatlaspathsLength()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetSpineskeletondatapathsAt(t)
    {
        return this.spineskeletondatapaths(t)
    }
    spineskeletondatapaths(t, i)
    {
        var s = this.J7.__offset(this.z7, 34);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    spineskeletondatapathsLength()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetSpinenormalanimsAt(t)
    {
        return this.spinenormalanims(t)
    }
    spinenormalanims(t, i)
    {
        var s = this.J7.__offset(this.z7, 36);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    spinenormalanimsLength()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetSpineloopanimsAt(t)
    {
        return this.spineloopanims(t)
    }
    spineloopanims(t, i)
    {
        var s = this.J7.__offset(this.z7, 38);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    spineloopanimsLength()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    adventureroleicon1(t)
    {
        var i = this.J7.__offset(this.z7, 40);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    adventureroleicon2(t)
    {
        var i = this.J7.__offset(this.z7, 42);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    envirdesc(t)
    {
        var i = this.J7.__offset(this.z7, 44);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    passconddesc(t)
    {
        var i = this.J7.__offset(this.z7, 46);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    unlockconddesc(t)
    {
        var i = this.J7.__offset(this.z7, 48);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    instanceid()
    {
        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    wincount()
    {
        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    hpcount()
    {
        var t = this.J7.__offset(this.z7, 54);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    GetRoundlistAt(t)
    {
        return this.roundlist(t)
    }
    roundlist(t)
    {
        var i = this.J7.__offset(this.z7, 56);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    roundlistLength()
    {
        var t = this.J7.__offset(this.z7, 56);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    roundlistArray()
    {
        var t = this.J7.__offset(this.z7, 56);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    defaultroleid()
    {
        var t = this.J7.__offset(this.z7, 58);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shoprefreshcostid()
    {
        var t = this.J7.__offset(this.z7, 60);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetFatigueconfigAt(t)
    {
        return this.fatigueconfig(t)
    }
    fatigueconfig(t)
    {
        var i = this.J7.__offset(this.z7, 62);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    fatigueconfigLength()
    {
        var t = this.J7.__offset(this.z7, 62);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    fatigueconfigArray()
    {
        var t = this.J7.__offset(this.z7, 62);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    additionround()
    {
        var t = this.J7.__offset(this.z7, 64);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetShopdiscountAt(t, i)
    {
        return this.shopdiscount(t)
    }
    shopdiscount(t, i)
    {
        var s = this.J7.__offset(this.z7, 66);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    shopdiscountLength()
    {
        var t = this.J7.__offset(this.z7, 66);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetRecommendqualityAt(t, i)
    {
        return this.recommendquality(t)
    }
    recommendquality(t, i)
    {
        var s = this.J7.__offset(this.z7, 68);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    recommendqualityLength()
    {
        var t = this.J7.__offset(this.z7, 68);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.DangoBrawlChallenge = DangoBrawlChallenge;
//# sourceMappingURL=DangoBrawlChallenge.js.map
