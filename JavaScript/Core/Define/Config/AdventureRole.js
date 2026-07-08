"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AdventureRole = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class AdventureRole
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get RoleId()
    {
        return this.roleid()
    }
    get DesText()
    {
        return this.destext()
    }
    get HeadCard()
    {
        return this.headcard()
    }
    get TrialRoleId()
    {
        return this.trialroleid()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsAdventureRole(t, e)
    {
        return (e || new AdventureRole).__init(t.readInt32(t.position()) + t.position(), t)
    }
    roleid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    destext(t)
    {
        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    headcard(t)
    {
        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    trialroleid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.AdventureRole = AdventureRole;
//# sourceMappingURL=AdventureRole.js.map
