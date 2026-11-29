"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ArchipelagoTask = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ArchipelagoTask
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get TaskId()
    {
        return this.taskid()
    }
    get ActivityId()
    {
        return this.activityid()
    }
    get Name()
    {
        return this.name()
    }
    get TaskReward()
    {
        return this.taskreward()
    }
    get AreaId()
    {
        return this.areaid()
    }
    get JumpId()
    {
        return this.jumpid()
    }
    get ConditionalJumpId()
    {
        return this.conditionaljumpid()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsArchipelagoTask(t, i)
    {
        return (i || new ArchipelagoTask).__init(t.readInt32(t.position()) + t.position(), t)
    }
    taskid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    taskreward()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    areaid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    jumpid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conditionaljumpid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.ArchipelagoTask = ArchipelagoTask;
//# sourceMappingURL=ArchipelagoTask.js.map
