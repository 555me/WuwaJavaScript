"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeLevelDiffShow = void 0;
class FlagChallengeLevelDiffShow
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
    get LevelDiffLower()
    {

        return this.leveldifflower()
    }
    get LevelDiffUpper()
    {

        return this.leveldiffupper()
    }
    get LevelPattern()
    {

        return this.levelpattern()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsFlagChallengeLevelDiffShow(t, e)
    {

        return (e || new FlagChallengeLevelDiffShow).__init(t.readInt32(t.position()) + t.position(), t)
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
    leveldifflower()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    leveldiffupper()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelpattern()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.FlagChallengeLevelDiffShow = FlagChallengeLevelDiffShow;
//# sourceMappingURL=FlagChallengeLevelDiffShow.js.map
