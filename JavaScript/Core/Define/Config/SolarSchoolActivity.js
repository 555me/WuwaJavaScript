"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolActivity = void 0;
class SolarSchoolActivity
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
    get SaveSlot()
    {
        return this.saveslot()
    }
    get LimitAccNeedNum()
    {
        return this.limitaccneednum()
    }
    get LimitAccDropId()
    {
        return this.limitaccdropid()
    }
    get WeekScheduleMax()
    {
        return this.weekschedulemax()
    }
    get ScheduleHistoryWeekMax()
    {
        return this.schedulehistoryweekmax()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolActivity(t, i)
    {
        return (i || new SolarSchoolActivity).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 28
    }
    saveslot()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    limitaccneednum()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    limitaccdropid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weekschedulemax()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    schedulehistoryweekmax()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SolarSchoolActivity = SolarSchoolActivity;
//# sourceMappingURL=SolarSchoolActivity.js.map
