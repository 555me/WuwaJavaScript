"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleTowerStar = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoleTowerStar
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
    get GroupId()
    {
        return this.groupid()
    }
    get StarIndex()
    {
        return this.starindex()
    }
    get Name()
    {
        return this.name()
    }
    get Desc()
    {
        return this.desc()
    }
    get DescParam()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.descparamLength(); this.descparam, this)
    }
    get DetailDesc()
    {
        return this.detaildesc()
    }
    get DetailDescParam()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.detaildescparamLength(); this.detaildescparam, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRoleTowerStar(t, s)
    {
        return (s || new RoleTowerStar).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    starindex()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDescparamAt(t)
    {
        return this.descparam(t)
    }
    descparam(t, s)
    {
        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    descparamLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    detaildesc(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDetaildescparamAt(t)
    {
        return this.detaildescparam(t)
    }
    detaildescparam(t, s)
    {
        var e = this.J7.__offset(this.z7, 18);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    detaildescparamLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.RoleTowerStar = RoleTowerStar;
//# sourceMappingURL=RoleTowerStar.js.map
