"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeRoleBuff = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FlagChallengeRoleBuff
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
    get BuffIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.buffidsLength(); this.buffids, this)
    }
    get IconPathNormal()
    {

        return this.iconpathnormal()
    }
    get IconPathActive()
    {

        return this.iconpathactive()
    }
    get BuffName()
    {

        return this.buffname()
    }
    get BuffDesc()
    {

        return this.buffdesc()
    }
    get BuffDescDetail()
    {

        return this.buffdescdetail()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsFlagChallengeRoleBuff(t, i)
    {

        return (i || new FlagChallengeRoleBuff).__init(t.readInt32(t.position()) + t.position(), t)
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
    GetBuffidsAt(t)
    {

        return this.buffids(t)
    }
    buffids(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt64(this.J7.__vector(this.z7 + i) + 8 * t) : BigInt(0)
    }
    buffidsLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    iconpathnormal(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconpathactive(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    buffname(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    buffdesc(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    buffdescdetail(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.FlagChallengeRoleBuff = FlagChallengeRoleBuff;
//# sourceMappingURL=FlagChallengeRoleBuff.js.map
