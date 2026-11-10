"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolInstance = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SolarSchoolInstance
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
    get InstanceType()
    {
        return this.instancetype()
    }
    get Name()
    {
        return this.name()
    }
    get FestivalName()
    {
        return this.festivalname()
    }
    get OutBtnText()
    {
        return this.outbtntext()
    }
    get OutFrameId()
    {
        return this.outframeid()
    }
    get EnterActionIdList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.enteractionidlistLength(); this.enteractionidlist, this)
    }
    get MapActionIdList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.mapactionidlistLength(); this.mapactionidlist, this)
    }
    get EndActionIdList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.endactionidlistLength(); this.endactionidlist, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolInstance(t, i)
    {
        return (i || new SolarSchoolInstance).__init(t.readInt32(t.position()) + t.position(), t)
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
    instancetype()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    festivalname(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    outbtntext(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    outframeid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetEnteractionidlistAt(t)
    {
        return this.enteractionidlist(t)
    }
    enteractionidlist(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    enteractionidlistLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    enteractionidlistArray()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetMapactionidlistAt(t)
    {
        return this.mapactionidlist(t)
    }
    mapactionidlist(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    mapactionidlistLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    mapactionidlistArray()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetEndactionidlistAt(t)
    {
        return this.endactionidlist(t)
    }
    endactionidlist(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    endactionidlistLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    endactionidlistArray()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.SolarSchoolInstance = SolarSchoolInstance;
//# sourceMappingURL=SolarSchoolInstance.js.map
