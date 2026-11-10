"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleTowerLevelGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoleTowerLevelGroup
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
    get Type()
    {
        return this.type()
    }
    get Name()
    {
        return this.name()
    }
    get PerLevels()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.perlevelsLength(); this.perlevels, this)
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsRoleTowerLevelGroup(t, e)
    {
        return (e || new RoleTowerLevelGroup).__init(t.readInt32(t.position()) + t.position(), t)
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
    type()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    GetPerlevelsAt(t)
    {
        return this.perlevels(t)
    }
    perlevels(t)
    {
        var e = this.J7.__offset(this.z7, 12);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    perlevelsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    perlevelsArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.RoleTowerLevelGroup = RoleTowerLevelGroup;
//# sourceMappingURL=RoleTowerLevelGroup.js.map
