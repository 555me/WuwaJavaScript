"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeMonGrowth = void 0;
class FlagChallengeMonGrowth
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
    get Level()
    {

        return this.level()
    }
    get ActivityId()
    {

        return this.activityid()
    }
    get LifeMaxRatio()
    {

        return this.lifemaxratio()
    }
    get AtkRatio()
    {

        return this.atkratio()
    }
    get DefRatio()
    {

        return this.defratio()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsFlagChallengeMonGrowth(t, i)
    {

        return (i || new FlagChallengeMonGrowth).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    level()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lifemaxratio()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    atkratio()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    defratio()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.FlagChallengeMonGrowth = FlagChallengeMonGrowth;
//# sourceMappingURL=FlagChallengeMonGrowth.js.map
