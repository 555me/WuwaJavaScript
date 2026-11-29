"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiceGameCoreBadgeLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DiceGameCoreBadgeLevel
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
    get CoreBadgeId()
    {
        return this.corebadgeid()
    }
    get Level()
    {
        return this.level()
    }
    get UnLockDesc()
    {
        return this.unlockdesc()
    }
    get NeedRankLevel()
    {
        return this.needranklevel()
    }
    get EffectDesc()
    {
        return this.effectdesc()
    }
    get ProperVal()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.propervalLength(); this.properval, this)
    }
    get CoreBadgeIcon()
    {
        return this.corebadgeicon()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsDiceGameCoreBadgeLevel(t, e)
    {
        return (e || new DiceGameCoreBadgeLevel).__init(t.readInt32(t.position()) + t.position(), t)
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
    corebadgeid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    level()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockdesc(t)
    {
        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    needranklevel()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    effectdesc(t)
    {
        var e = this.J7.__offset(this.z7, 16);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    GetPropervalAt(t)
    {
        return this.properval(t)
    }
    properval(t, e)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, e) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    propervalLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    corebadgeicon(t)
    {
        var e = this.J7.__offset(this.z7, 20);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.DiceGameCoreBadgeLevel = DiceGameCoreBadgeLevel;
//# sourceMappingURL=DiceGameCoreBadgeLevel.js.map
