"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleInfoAudio = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoleInfoAudio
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
    get FootstepEvent()
    {

        return this.footstepevent()
    }
    get FoleyEvent()
    {

        return this.foleyevent()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsRoleInfoAudio(t, e)
    {

        return (e || new RoleInfoAudio).__init(t.readInt32(t.position()) + t.position(), t)
    }
    roleid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    footstepevent(t)
    {

        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    foleyevent(t)
    {

        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.RoleInfoAudio = RoleInfoAudio;
//# sourceMappingURL=RoleInfoAudio.js.map
