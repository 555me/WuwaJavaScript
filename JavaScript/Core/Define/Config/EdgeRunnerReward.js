"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EdgeRunnerReward = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class EdgeRunnerReward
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
    get TabId()
    {

        return this.tabid()
    }
    get Sort()
    {

        return this.sort()
    }
    get Desc()
    {

        return this.desc()
    }
    get ConditionGroup()
    {

        return this.conditiongroup()
    }
    get DropId()
    {

        return this.dropid()
    }
    get SkipType()
    {

        return this.skiptype()
    }
    get SkipParam()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.skipparamLength(); this.skipparam, this)
    }
    get SkipCondition()
    {

        return this.skipcondition()
    }
    get HintText()
    {

        return this.hinttext()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsEdgeRunnerReward(t, i)
    {

        return (i || new EdgeRunnerReward).__init(t.readInt32(t.position()) + t.position(), t)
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
    tabid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sort()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    conditiongroup()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    skiptype()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSkipparamAt(t)
    {

        return this.skipparam(t)
    }
    skipparam(t, i)
    {

        var s = this.J7.__offset(this.z7, 20);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    skipparamLength()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    skipcondition()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    hinttext(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.EdgeRunnerReward = EdgeRunnerReward;
//# sourceMappingURL=EdgeRunnerReward.js.map
