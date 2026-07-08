"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffProgress = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SheriffProgress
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
    get SheriffAnomalyId()
    {
        return this.sheriffanomalyid()
    }
    get ProgressType()
    {
        return this.progresstype()
    }
    get GroupId()
    {
        return this.groupid()
    }
    get GroupPriority()
    {
        return this.grouppriority()
    }
    get Title()
    {
        return this.title()
    }
    get Context()
    {
        return this.context()
    }
    get Percent()
    {
        return this.percent()
    }
    __init(t, r)
    {
        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsSheriffProgress(t, r)
    {
        return (r || new SheriffProgress).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sheriffanomalyid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    progresstype()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    groupid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    grouppriority()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    title(t)
    {
        var r = this.J7.__offset(this.z7, 14);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    context(t)
    {
        var r = this.J7.__offset(this.z7, 16);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    percent()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SheriffProgress = SheriffProgress;
//# sourceMappingURL=SheriffProgress.js.map
