"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorFightActivity = void 0;
class MotorFightActivity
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
    get TalentTreeItemId()
    {

        return this.talenttreeitemid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMotorFightActivity(t, i)
    {

        return (i || new MotorFightActivity).__init(t.readInt32(t.position()) + t.position(), t)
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
    talenttreeitemid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MotorFightActivity = MotorFightActivity;
//# sourceMappingURL=MotorFightActivity.js.map
