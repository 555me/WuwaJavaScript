"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaConflictGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MechaConflictGroup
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
    get SelfExclusive()
    {
        return this.selfexclusive()
    }
    get ConflictGroupIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.conflictgroupidsLength(); this.conflictgroupids, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMechaConflictGroup(t, i)
    {
        return (i || new MechaConflictGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    selfexclusive()
    {
        var t = this.J7.__offset(this.z7, 6);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    GetConflictgroupidsAt(t)
    {
        return this.conflictgroupids(t)
    }
    conflictgroupids(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    conflictgroupidsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    conflictgroupidsArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.MechaConflictGroup = MechaConflictGroup;
//# sourceMappingURL=MechaConflictGroup.js.map
