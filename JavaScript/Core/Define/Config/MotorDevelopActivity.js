"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorDevelopActivity = void 0;
class MotorDevelopActivity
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
    get SkillTreeId()
    {

        return this.skilltreeid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMotorDevelopActivity(t, i)
    {

        return (i || new MotorDevelopActivity).__init(t.readInt32(t.position()) + t.position(), t)
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    skilltreeid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MotorDevelopActivity = MotorDevelopActivity;
//# sourceMappingURL=MotorDevelopActivity.js.map
