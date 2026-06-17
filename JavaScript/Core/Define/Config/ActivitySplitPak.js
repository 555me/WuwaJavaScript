"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ActivitySplitPak = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ActivitySplitPak
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get ActivityType()
    {

        return this.activitytype()
    }
    get ActivityTypeString()
    {

        return this.activitytypestring()
    }
    get DependentDbList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.dependentdblistLength(); this.dependentdblist, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsActivitySplitPak(t, i)
    {

        return (i || new ActivitySplitPak).__init(t.readInt32(t.position()) + t.position(), t)
    }
    activitytype()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activitytypestring(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetDependentdblistAt(t)
    {

        return this.dependentdblist(t)
    }
    dependentdblist(t, i)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    dependentdblistLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.ActivitySplitPak = ActivitySplitPak;
//# sourceMappingURL=ActivitySplitPak.js.map
