"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PrizeActivity = void 0;
class PrizeActivity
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
    get NotSGroup()
    {
        return this.notsgroup()
    }
    get MustSGroup()
    {
        return this.mustsgroup()
    }
    get CostItem1Id()
    {
        return this.costitem1id()
    }
    get CostItem1Type()
    {
        return this.costitem1type()
    }
    get CostItem2Id()
    {
        return this.costitem2id()
    }
    get CostItem2Type()
    {
        return this.costitem2type()
    }
    get CostItem2Num()
    {
        return this.costitem2num()
    }
    get CostItem1ConfirmId()
    {
        return this.costitem1confirmid()
    }
    get CostItem2ConfirmId()
    {
        return this.costitem2confirmid()
    }
    get AwardsAmount()
    {
        return this.awardsamount()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPrizeActivity(t, i)
    {
        return (i || new PrizeActivity).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    notsgroup()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mustsgroup()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    costitem1id()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    costitem1type()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    costitem2id()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    costitem2type()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    costitem2num()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    costitem1confirmid()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    costitem2confirmid()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    awardsamount()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PrizeActivity = PrizeActivity;
//# sourceMappingURL=PrizeActivity.js.map
