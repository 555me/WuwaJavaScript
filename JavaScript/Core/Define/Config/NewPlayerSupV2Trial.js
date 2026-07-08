"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewPlayerSupV2Trial = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class NewPlayerSupV2Trial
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
    get TrialRoleGroupId()
    {
        return this.trialrolegroupid()
    }
    get ConditionGroup()
    {
        return this.conditiongroup()
    }
    get RolePathMale()
    {
        return this.rolepathmale()
    }
    get RoleBgPathMale()
    {
        return this.rolebgpathmale()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsNewPlayerSupV2Trial(t, i)
    {
        return (i || new NewPlayerSupV2Trial).__init(t.readInt32(t.position()) + t.position(), t)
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
    trialrolegroupid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conditiongroup()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rolepathmale(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    rolebgpathmale(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.NewPlayerSupV2Trial = NewPlayerSupV2Trial;
//# sourceMappingURL=NewPlayerSupV2Trial.js.map
