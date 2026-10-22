"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolEventProbability = void 0;
class SolarSchoolEventProbability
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
    get ProbabilityRangeMin()
    {
        return this.probabilityrangemin()
    }
    get ProbabilityRangeMax()
    {
        return this.probabilityrangemax()
    }
    get ProbabilityMapping()
    {
        return this.probabilitymapping()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolEventProbability(t, i)
    {
        return (i || new SolarSchoolEventProbability).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    probabilityrangemin()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    probabilityrangemax()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    probabilitymapping()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SolarSchoolEventProbability = SolarSchoolEventProbability;
//# sourceMappingURL=SolarSchoolEventProbability.js.map
