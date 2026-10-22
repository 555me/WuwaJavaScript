"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PrizeAwardsGroup = void 0;
class PrizeAwardsGroup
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
    get Amount()
    {
        return this.amount()
    }
    get RewardId()
    {
        return this.rewardid()
    }
    get Weight()
    {
        return this.weight()
    }
    get Rank()
    {
        return this.rank()
    }
    __init(t, r)
    {
        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsPrizeAwardsGroup(t, r)
    {
        return (r || new PrizeAwardsGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    amount()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weight()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rank()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PrizeAwardsGroup = PrizeAwardsGroup;
//# sourceMappingURL=PrizeAwardsGroup.js.map
