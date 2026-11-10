"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleTowerParam = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoleTowerParam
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
    get InitTeamLevel()
    {
        return this.initteamlevel()
    }
    get InitPhantomLevel()
    {
        return this.initphantomlevel()
    }
    get InitPhantomExp()
    {
        return this.initphantomexp()
    }
    get MaxRankDisplay()
    {
        return this.maxrankdisplay()
    }
    get EchoLvHelpTitle()
    {
        return this.echolvhelptitle()
    }
    get EchoLvHelpDesc()
    {
        return this.echolvhelpdesc()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsRoleTowerParam(t, e)
    {
        return (e || new RoleTowerParam).__init(t.readInt32(t.position()) + t.position(), t)
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    initteamlevel()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    initphantomlevel()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    initphantomexp()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxrankdisplay()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    echolvhelptitle(t)
    {
        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    echolvhelpdesc(t)
    {
        var e = this.J7.__offset(this.z7, 16);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.RoleTowerParam = RoleTowerParam;
//# sourceMappingURL=RoleTowerParam.js.map
