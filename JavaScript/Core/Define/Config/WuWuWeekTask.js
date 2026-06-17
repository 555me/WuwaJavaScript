"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WuWuWeekTask = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class WuWuWeekTask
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
    get WrapId()
    {

        return this.wrapid()
    }
    get ActivityId()
    {

        return this.activityid()
    }
    get ConditionGroup()
    {

        return this.conditiongroup()
    }
    get ProgressType()
    {

        return this.progresstype()
    }
    get ProgressCondition()
    {

        return this.progresscondition()
    }
    get DropId()
    {

        return this.dropid()
    }
    get Title()
    {

        return this.title()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsWuWuWeekTask(t, i)
    {

        return (i || new WuWuWeekTask).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    wrapid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conditiongroup()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    progresstype()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    progresscondition()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    title(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.WuWuWeekTask = WuWuWeekTask;
//# sourceMappingURL=WuWuWeekTask.js.map
