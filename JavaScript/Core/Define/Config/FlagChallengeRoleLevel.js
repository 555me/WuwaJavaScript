"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeRoleLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FlagChallengeRoleLevel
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
    get Level()
    {

        return this.level()
    }
    get Experience()
    {

        return this.experience()
    }
    get LvAddDesc()
    {

        return this.lvadddesc()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsFlagChallengeRoleLevel(t, e)
    {

        return (e || new FlagChallengeRoleLevel).__init(t.readInt32(t.position()) + t.position(), t)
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
    level()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    experience()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lvadddesc(t)
    {

        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.FlagChallengeRoleLevel = FlagChallengeRoleLevel;
//# sourceMappingURL=FlagChallengeRoleLevel.js.map
