"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolRoleSchedule = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SolarSchoolRoleSchedule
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
    get RoleId()
    {
        return this.roleid()
    }
    get Monday()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.mondayLength(); this.monday, this)
    }
    get Tuesday()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.tuesdayLength(); this.tuesday, this)
    }
    get Wednesday()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.wednesdayLength(); this.wednesday, this)
    }
    get Thursday()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.thursdayLength(); this.thursday, this)
    }
    get Friday()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.fridayLength(); this.friday, this)
    }
    get Saturday()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.saturdayLength(); this.saturday, this)
    }
    get Sunday()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.sundayLength(); this.sunday, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsSolarSchoolRoleSchedule(t, s)
    {
        return (s || new SolarSchoolRoleSchedule).__init(t.readInt32(t.position()) + t.position(), t)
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
    roleid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetMondayAt(t)
    {
        return this.monday(t)
    }
    monday(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    mondayLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    mondayArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetTuesdayAt(t)
    {
        return this.tuesday(t)
    }
    tuesday(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    tuesdayLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    tuesdayArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetWednesdayAt(t)
    {
        return this.wednesday(t)
    }
    wednesday(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    wednesdayLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    wednesdayArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetThursdayAt(t)
    {
        return this.thursday(t)
    }
    thursday(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    thursdayLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    thursdayArray()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetFridayAt(t)
    {
        return this.friday(t)
    }
    friday(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    fridayLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    fridayArray()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetSaturdayAt(t)
    {
        return this.saturday(t)
    }
    saturday(t)
    {
        var s = this.J7.__offset(this.z7, 20);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    saturdayLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    saturdayArray()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetSundayAt(t)
    {
        return this.sunday(t)
    }
    sunday(t)
    {
        var s = this.J7.__offset(this.z7, 22);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    sundayLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    sundayArray()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.SolarSchoolRoleSchedule = SolarSchoolRoleSchedule;
//# sourceMappingURL=SolarSchoolRoleSchedule.js.map
