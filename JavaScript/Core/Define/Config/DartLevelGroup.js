"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DartLevelGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DartLevelGroup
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
    get MapMarkId()
    {
        return this.mapmarkid()
    }
    get LevelGroup()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.levelgroupLength(); this.levelgroup, this)
    }
    get LevelName()
    {
        return this.levelname()
    }
    get LevelDesc()
    {
        return this.leveldesc()
    }
    get IconPath()
    {
        return this.iconpath()
    }
    get OpponentLevelDesc()
    {
        return this.opponentleveldesc()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsDartLevelGroup(t, e)
    {
        return (e || new DartLevelGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mapmarkid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetLevelgroupAt(t)
    {
        return this.levelgroup(t)
    }
    levelgroup(t)
    {
        var e = this.J7.__offset(this.z7, 8);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    levelgroupLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    levelgroupArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    levelname(t)
    {
        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    leveldesc(t)
    {
        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    iconpath(t)
    {
        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    opponentleveldesc(t)
    {
        var e = this.J7.__offset(this.z7, 16);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.DartLevelGroup = DartLevelGroup;
//# sourceMappingURL=DartLevelGroup.js.map
