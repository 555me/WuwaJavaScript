"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorComponentGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorComponentGroup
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
    get Desc()
    {

        return this.desc()
    }
    get ConflictGroup()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.conflictgroupLength(); this.conflictgroup, this)
    }
    get Region()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.regionLength(); this.region, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMotorComponentGroup(t, i)
    {

        return (i || new MotorComponentGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetConflictgroupAt(t)
    {

        return this.conflictgroup(t)
    }
    conflictgroup(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    conflictgroupLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    conflictgroupArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRegionAt(t)
    {

        return this.region(t)
    }
    region(t, i)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    regionLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.MotorComponentGroup = MotorComponentGroup;
//# sourceMappingURL=MotorComponentGroup.js.map
