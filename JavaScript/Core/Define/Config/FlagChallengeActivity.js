"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeActivity = void 0;
class FlagChallengeActivity
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get ActivityId()
    {

        return this.activityid()
    }
    get ExpItemId()
    {

        return this.expitemid()
    }
    get BoxExpItemId()
    {

        return this.boxexpitemid()
    }
    get BattleScoreId()
    {

        return this.battlescoreid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsFlagChallengeActivity(t, i)
    {

        return (i || new FlagChallengeActivity).__init(t.readInt32(t.position()) + t.position(), t)
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    expitemid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    boxexpitemid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    battlescoreid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.FlagChallengeActivity = FlagChallengeActivity;
//# sourceMappingURL=FlagChallengeActivity.js.map
