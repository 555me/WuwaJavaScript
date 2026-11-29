"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiceGameCoreBadge = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DiceGameCoreBadge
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
    get Rarity()
    {
        return this.rarity()
    }
    get MaxLevel()
    {
        return this.maxlevel()
    }
    get BadgeTrialMarkMax()
    {
        return this.badgetrialmarkmax()
    }
    get CategoryId()
    {
        return this.categoryid()
    }
    get SortIndex()
    {
        return this.sortindex()
    }
    get Obtainable()
    {
        return this.obtainable()
    }
    get ObtainNpcId()
    {
        return this.obtainnpcid()
    }
    get Name()
    {
        return this.name()
    }
    get CoreBadgeIcon()
    {
        return this.corebadgeicon()
    }
    get Desc()
    {
        return this.desc()
    }
    get BgDesc()
    {
        return this.bgdesc()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDiceGameCoreBadge(t, i)
    {
        return (i || new DiceGameCoreBadge).__init(t.readInt32(t.position()) + t.position(), t)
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
    rarity()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxlevel()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    badgetrialmarkmax()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    categoryid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortindex()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    obtainable()
    {
        var t = this.J7.__offset(this.z7, 18);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    obtainnpcid()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    corebadgeicon(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    desc(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgdesc(t)
    {
        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.DiceGameCoreBadge = DiceGameCoreBadge;
//# sourceMappingURL=DiceGameCoreBadge.js.map
