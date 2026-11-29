"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaSynActivity = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MechaSynActivity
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
    get DefaultMecha()
    {
        return this.defaultmecha()
    }
    get DetailCurLevelTips()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.detailcurleveltipsLength(); this.detailcurleveltips, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMechaSynActivity(t, i)
    {
        return (i || new MechaSynActivity).__init(t.readInt32(t.position()) + t.position(), t)
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    defaultmecha()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDetailcurleveltipsAt(t)
    {
        return this.detailcurleveltips(t)
    }
    detailcurleveltips(t, i)
    {
        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, i) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    detailcurleveltipsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.MechaSynActivity = MechaSynActivity;
//# sourceMappingURL=MechaSynActivity.js.map
