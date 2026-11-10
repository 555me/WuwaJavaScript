"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolCalendar = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SolarSchoolCalendar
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
    get DayIndex()
    {
        return this.dayindex()
    }
    get ActivityId()
    {
        return this.activityid()
    }
    get ConditionGroupId()
    {
        return this.conditiongroupid()
    }
    get InstanceConditionGroupId()
    {
        return this.instanceconditiongroupid()
    }
    get InstanceId()
    {
        return this.instanceid()
    }
    get HasDayAction()
    {
        return this.hasdayaction()
    }
    get HasDuskAction()
    {
        return this.hasduskaction()
    }
    get DawnActions()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.dawnactionsLength(); this.dawnactions, this)
    }
    get DayActions()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.dayactionsLength(); this.dayactions, this)
    }
    get NoonActions()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.noonactionsLength(); this.noonactions, this)
    }
    get DuskActions()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.duskactionsLength(); this.duskactions, this)
    }
    get NightActions()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.nightactionsLength(); this.nightactions, this)
    }
    get SkipDesc()
    {
        return this.skipdesc()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolCalendar(t, i)
    {
        return (i || new SolarSchoolCalendar).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dayindex()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conditiongroupid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instanceconditiongroupid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instanceid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    hasdayaction()
    {
        var t = this.J7.__offset(this.z7, 16);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    hasduskaction()
    {
        var t = this.J7.__offset(this.z7, 18);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    GetDawnactionsAt(t)
    {
        return this.dawnactions(t)
    }
    dawnactions(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    dawnactionsLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    dawnactionsArray()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDayactionsAt(t)
    {
        return this.dayactions(t)
    }
    dayactions(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    dayactionsLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    dayactionsArray()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetNoonactionsAt(t)
    {
        return this.noonactions(t)
    }
    noonactions(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    noonactionsLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    noonactionsArray()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDuskactionsAt(t)
    {
        return this.duskactions(t)
    }
    duskactions(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    duskactionsLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    duskactionsArray()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetNightactionsAt(t)
    {
        return this.nightactions(t)
    }
    nightactions(t)
    {
        var i = this.J7.__offset(this.z7, 28);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    nightactionsLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    nightactionsArray()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    skipdesc(t)
    {
        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.SolarSchoolCalendar = SolarSchoolCalendar;
//# sourceMappingURL=SolarSchoolCalendar.js.map
