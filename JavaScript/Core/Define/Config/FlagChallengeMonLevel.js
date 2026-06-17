"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeMonLevel = void 0;
class FlagChallengeMonLevel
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
    get ChallengeLevelId()
    {

        return this.challengelevelid()
    }
    get PropGroup()
    {

        return this.propgroup()
    }
    get Level()
    {

        return this.level()
    }
    __init(e, t)
    {

        return this.z7 = e;
        this.J7 = t, this
    }
    static getRootAsFlagChallengeMonLevel(e, t)
    {

        return (t || new FlagChallengeMonLevel).__init(e.readInt32(e.position()) + e.position(), e)
    }
    id()
    {

        var e = this.J7.__offset(this.z7, 4);
        return e ? this.J7.readInt32(this.z7 + e) : 0
    }
    challengelevelid()
    {

        var e = this.J7.__offset(this.z7, 6);
        return e ? this.J7.readInt32(this.z7 + e) : 0
    }
    propgroup()
    {

        var e = this.J7.__offset(this.z7, 8);
        return e ? this.J7.readInt32(this.z7 + e) : 0
    }
    level()
    {

        var e = this.J7.__offset(this.z7, 10);
        return e ? this.J7.readInt32(this.z7 + e) : 0
    }
}
exports.FlagChallengeMonLevel = FlagChallengeMonLevel;
//# sourceMappingURL=FlagChallengeMonLevel.js.map
