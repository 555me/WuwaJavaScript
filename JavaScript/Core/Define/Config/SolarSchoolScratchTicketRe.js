"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolScratchTicketRe = void 0;
class SolarSchoolScratchTicketRe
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
    get RoundId()
    {
        return this.roundid()
    }
    get Weight()
    {
        return this.weight()
    }
    get RewardId()
    {
        return this.rewardid()
    }
    __init(t, r)
    {
        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsSolarSchoolScratchTicketRe(t, r)
    {
        return (r || new SolarSchoolScratchTicketRe).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roundid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weight()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SolarSchoolScratchTicketRe = SolarSchoolScratchTicketRe;
//# sourceMappingURL=SolarSchoolScratchTicketRe.js.map
