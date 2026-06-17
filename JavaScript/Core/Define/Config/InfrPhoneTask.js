"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.InfrPhoneTask = void 0;
class InfrPhoneTask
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
    get Target()
    {

        return this.target()
    }
    get TaskReward()
    {

        return this.taskreward()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsInfrPhoneTask(t, s)
    {

        return (s || new InfrPhoneTask).__init(t.readInt32(t.position()) + t.position(), t)
    }
    taskid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    target()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    taskreward()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.InfrPhoneTask = InfrPhoneTask;
//# sourceMappingURL=InfrPhoneTask.js.map
