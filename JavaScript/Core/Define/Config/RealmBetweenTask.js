"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RealmBetweenTask = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RealmBetweenTask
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
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsRealmBetweenTask(t, e)
    {
        return (e || new RealmBetweenTask).__init(t.readInt32(t.position()) + t.position(), t)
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
        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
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
}
exports.RealmBetweenTask = RealmBetweenTask;
//# sourceMappingURL=RealmBetweenTask.js.map
