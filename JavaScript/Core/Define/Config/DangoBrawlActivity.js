"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlActivity = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class DangoBrawlActivity
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get ActivityId()
    {
        return this.activityid()
    }
    get DangoBrawlGridSize()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.dangobrawlgridsizeLength(); this.dangobrawlgridsize, this)
    }
    get DangoBrawlSellDiscount()
    {
        return this.dangobrawlselldiscount()
    }
    get HasteBpLimit()
    {
        return this.hastebplimit()
    }
    get ShopId()
    {
        return this.shopid()
    }
    get LimitCoinId()
    {
        return this.limitcoinid()
    }
    get LimitCoinMax()
    {
        return this.limitcoinmax()
    }
    get ScoreItemId()
    {
        return this.scoreitemid()
    }
    get MinLuckyCoinPer()
    {
        return this.minluckycoinper()
    }
    get MaxLuckyCoinPer()
    {
        return this.maxluckycoinper()
    }
    get BenchItemLimit()
    {
        return this.benchitemlimit()
    }
    get BuffLimit()
    {
        return this.bufflimit()
    }
    get DefaultUnlockRoleId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.defaultunlockroleidLength(); this.defaultunlockroleid, this)
    }
    get VisionSkinItemId()
    {
        return this.visionskinitemid()
    }
    get LimitScoreRewardId()
    {
        return this.limitscorerewardid()
    }
    get RecommendQuestId()
    {
        return this.recommendquestid()
    }
    get RecommendQuestNodeId()
    {
        return this.recommendquestnodeid()
    }
    get RecommendQuestCondition()
    {
        return this.recommendquestcondition()
    }
    get RecommendQuestLabel()
    {
        return this.recommendquestlabel()
    }
    get MainRoleList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.mainrolelistLength(); this.mainrolelist, this)
    }
    get MainRoleSexChange()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.mainrolesexchangeLength(); this.mainrolesexchangeKey; this.mainrolesexchangeValue, this)
    }
    mainrolesexchangeKey(t)
    {
        return this.mainrolesexchange(t)?.key()
    }
    mainrolesexchangeValue(t)
    {
        return this.mainrolesexchange(t)?.value()
    }
    get DamageTxtNormal()
    {
        return this.damagetxtnormal()
    }
    get DamageTxtHeal()
    {
        return this.damagetxtheal()
    }
    get DamageTxtShield()
    {
        return this.damagetxtshield()
    }
    get DamageTxtLifeSteal()
    {
        return this.damagetxtlifesteal()
    }
    get CoinText()
    {
        return this.cointext()
    }
    get ShopTipsTalkGapTime()
    {
        return this.shoptipstalkgaptime()
    }
    get ShopWeaponTalkQuality()
    {
        return this.shopweapontalkquality()
    }
    get StartFightDuringTime()
    {
        return this.startfightduringtime()
    }
    get HpChangeColor()
    {
        return this.hpchangecolor()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDangoBrawlActivity(t, i)
    {
        return (i || new DangoBrawlActivity).__init(t.readInt32(t.position()) + t.position(), t)
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDangobrawlgridsizeAt(t)
    {
        return this.dangobrawlgridsize(t)
    }
    dangobrawlgridsize(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    dangobrawlgridsizeLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    dangobrawlgridsizeArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    dangobrawlselldiscount()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    hastebplimit()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    limitcoinid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    limitcoinmax()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    scoreitemid()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    minluckycoinper()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxluckycoinper()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    benchitemlimit()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bufflimit()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDefaultunlockroleidAt(t)
    {
        return this.defaultunlockroleid(t)
    }
    defaultunlockroleid(t)
    {
        var i = this.J7.__offset(this.z7, 28);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    defaultunlockroleidLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    defaultunlockroleidArray()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    visionskinitemid()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    limitscorerewardid()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recommendquestid()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recommendquestnodeid()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recommendquestcondition()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recommendquestlabel(t)
    {
        var i = this.J7.__offset(this.z7, 40);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetMainrolelistAt(t)
    {
        return this.mainrolelist(t)
    }
    mainrolelist(t)
    {
        var i = this.J7.__offset(this.z7, 42);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    mainrolelistLength()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    mainrolelistArray()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetMainrolesexchangeAt(t, i)
    {
        return this.mainrolesexchange(t)
    }
    mainrolesexchange(t, i)
    {
        var s = this.J7.__offset(this.z7, 44);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    mainrolesexchangeLength()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    damagetxtnormal()
    {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagetxtheal()
    {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagetxtshield()
    {
        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagetxtlifesteal()
    {
        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    cointext()
    {
        var t = this.J7.__offset(this.z7, 54);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shoptipstalkgaptime()
    {
        var t = this.J7.__offset(this.z7, 56);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopweapontalkquality()
    {
        var t = this.J7.__offset(this.z7, 58);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    startfightduringtime()
    {
        var t = this.J7.__offset(this.z7, 60);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    hpchangecolor()
    {
        var t = this.J7.__offset(this.z7, 62);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DangoBrawlActivity = DangoBrawlActivity;
//# sourceMappingURL=DangoBrawlActivity.js.map
