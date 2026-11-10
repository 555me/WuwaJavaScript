"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolLocation = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SolarSchoolLocation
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
    get InstanceId()
    {
        return this.instanceid()
    }
    get ConditionGroupId()
    {
        return this.conditiongroupid()
    }
    get ShowConditionGroupId()
    {
        return this.showconditiongroupid()
    }
    get Name()
    {
        return this.name()
    }
    get Icon()
    {
        return this.icon()
    }
    get LittleMapPath()
    {
        return this.littlemappath()
    }
    get BackgroundId()
    {
        return this.backgroundid()
    }
    get UiIndex()
    {
        return this.uiindex()
    }
    get IsHome()
    {
        return this.ishome()
    }
    get Abient()
    {
        return this.abient()
    }
    get ActionIdList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.actionidlistLength(); this.actionidlist, this)
    }
    get IsSeparate()
    {
        return this.isseparate()
    }
    get ShowRoleAvatar()
    {
        return this.showroleavatar()
    }
    get RoleIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.roleidsLength(); this.roleids, this)
    }
    get FestivalName()
    {
        return this.festivalname()
    }
    get FirstRedDot()
    {
        return this.firstreddot()
    }
    get IsEndLocation()
    {
        return this.isendlocation()
    }
    get LockIcon()
    {
        return this.lockicon()
    }
    get LockParam()
    {
        return this.lockparam()
    }
    get MapIcon()
    {
        return this.mapicon()
    }
    get BitFlag()
    {
        return this.bitflag()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolLocation(t, i)
    {
        return (i || new SolarSchoolLocation).__init(t.readInt32(t.position()) + t.position(), t)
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
    instanceid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conditiongroupid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showconditiongroupid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    littlemappath(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    backgroundid()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    uiindex()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ishome()
    {
        var t = this.J7.__offset(this.z7, 24);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    abient(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetActionidlistAt(t)
    {
        return this.actionidlist(t)
    }
    actionidlist(t)
    {
        var i = this.J7.__offset(this.z7, 28);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    actionidlistLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    actionidlistArray()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    isseparate()
    {
        var t = this.J7.__offset(this.z7, 30);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    showroleavatar()
    {
        var t = this.J7.__offset(this.z7, 32);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    GetRoleidsAt(t)
    {
        return this.roleids(t)
    }
    roleids(t)
    {
        var i = this.J7.__offset(this.z7, 34);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    roleidsLength()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    roleidsArray()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    festivalname(t)
    {
        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    firstreddot()
    {
        var t = this.J7.__offset(this.z7, 38);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    isendlocation()
    {
        var t = this.J7.__offset(this.z7, 40);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    lockicon(t)
    {
        var i = this.J7.__offset(this.z7, 42);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    lockparam()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mapicon(t)
    {
        var i = this.J7.__offset(this.z7, 46);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bitflag()
    {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : -1
    }
}
exports.SolarSchoolLocation = SolarSchoolLocation;
//# sourceMappingURL=SolarSchoolLocation.js.map
