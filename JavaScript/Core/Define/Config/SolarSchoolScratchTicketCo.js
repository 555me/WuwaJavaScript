"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolScratchTicketCo = void 0;
const IntPair_1 = require("./SubType/IntPair");
class SolarSchoolScratchTicketCo
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get RoundId()
    {
        return this.roundid()
    }
    get CostItem1ConfirmId()
    {
        return this.costitem1confirmid()
    }
    get CostItem2ConfirmId()
    {
        return this.costitem2confirmid()
    }
    get Size()
    {
        return this.size()
    }
    get Cost()
    {
        return this.cost()
    }
    get Probability()
    {
        return this.probability()
    }
    get Type()
    {
        return this.type()
    }
    get MinCondition()
    {
        return this.mincondition()
    }
    get MaxCondition()
    {
        return this.maxcondition()
    }
    get CostId1()
    {
        return this.costid1()
    }
    get CostId2()
    {
        return this.costid2()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolScratchTicketCo(t, i)
    {
        return (i || new SolarSchoolScratchTicketCo).__init(t.readInt32(t.position()) + t.position(), t)
    }
    roundid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    costitem1confirmid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    costitem2confirmid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    size()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    cost(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? (t || new IntPair_1.IntPair).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    probability()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mincondition()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxcondition()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    costid1()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    costid2()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SolarSchoolScratchTicketCo = SolarSchoolScratchTicketCo;
//# sourceMappingURL=SolarSchoolScratchTicketCo.js.map
