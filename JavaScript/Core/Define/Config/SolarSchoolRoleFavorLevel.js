"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolRoleFavorLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SolarSchoolRoleFavorLevel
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
    get RoleId()
    {
        return this.roleid()
    }
    get ActivityId()
    {
        return this.activityid()
    }
    get FavorLevel()
    {
        return this.favorlevel()
    }
    get SkillDesc()
    {
        return this.skilldesc()
    }
    get PreUnlockConditionId()
    {
        return this.preunlockconditionid()
    }
    get PreUnlockIcon()
    {
        return this.preunlockicon()
    }
    get UnlockConditionId()
    {
        return this.unlockconditionid()
    }
    get UnlockHint()
    {
        return this.unlockhint()
    }
    get UnlockRewardId()
    {
        return this.unlockrewardid()
    }
    get UpgradeFavorValue()
    {
        return this.upgradefavorvalue()
    }
    get IconPath()
    {
        return this.iconpath()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolRoleFavorLevel(t, i)
    {
        return (i || new SolarSchoolRoleFavorLevel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roleid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    favorlevel()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    skilldesc(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    preunlockconditionid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    preunlockicon(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    unlockconditionid()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockhint(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    unlockrewardid()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    upgradefavorvalue()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 100
    }
    iconpath(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.SolarSchoolRoleFavorLevel = SolarSchoolRoleFavorLevel;
//# sourceMappingURL=SolarSchoolRoleFavorLevel.js.map
