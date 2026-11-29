"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiceGameRank = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DiceGameRank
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
    get RankLevel()
    {
        return this.ranklevel()
    }
    get RankName()
    {
        return this.rankname()
    }
    get RankIcon()
    {
        return this.rankicon()
    }
    get RankIconSmall()
    {
        return this.rankiconsmall()
    }
    get RankStar()
    {
        return this.rankstar()
    }
    get Obtainable()
    {
        return this.obtainable()
    }
    get SaveBit()
    {
        return this.savebit()
    }
    get BgImageId()
    {
        return this.bgimageid()
    }
    get RewardDropId()
    {
        return this.rewarddropid()
    }
    get UnlockBadgeSlot()
    {
        return this.unlockbadgeslot()
    }
    get HpMaxDesc()
    {
        return this.hpmaxdesc()
    }
    get HpMaxDescParam()
    {
        return this.hpmaxdescparam()
    }
    get BadgeUnLockDesc()
    {
        return this.badgeunlockdesc()
    }
    get BadgeUnLockCount()
    {
        return this.badgeunlockcount()
    }
    get CoreBadgeMaxLevelDesc()
    {
        return this.corebadgemaxleveldesc()
    }
    get CoreBadgeMaxLevel()
    {
        return this.corebadgemaxlevel()
    }
    get EffectTexture()
    {
        return this.effecttexture()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsDiceGameRank(t, e)
    {
        return (e || new DiceGameRank).__init(t.readInt32(t.position()) + t.position(), t)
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
    ranklevel()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rankname(t)
    {
        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    rankicon(t)
    {
        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    rankiconsmall(t)
    {
        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    rankstar(t)
    {
        var e = this.J7.__offset(this.z7, 16);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    obtainable()
    {
        var t = this.J7.__offset(this.z7, 18);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    savebit()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bgimageid()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewarddropid()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockbadgeslot()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    hpmaxdesc(t)
    {
        var e = this.J7.__offset(this.z7, 28);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    hpmaxdescparam()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    badgeunlockdesc(t)
    {
        var e = this.J7.__offset(this.z7, 32);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    badgeunlockcount()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    corebadgemaxleveldesc(t)
    {
        var e = this.J7.__offset(this.z7, 36);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    corebadgemaxlevel()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    effecttexture(t)
    {
        var e = this.J7.__offset(this.z7, 40);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.DiceGameRank = DiceGameRank;
//# sourceMappingURL=DiceGameRank.js.map
