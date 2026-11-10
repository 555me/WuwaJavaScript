"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolInfluenceLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SolarSchoolInfluenceLevel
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
    get InfluenceType()
    {
        return this.influencetype()
    }
    get Level()
    {
        return this.level()
    }
    get Name()
    {
        return this.name()
    }
    __init(e, t)
    {
        return this.z7 = e;
        this.J7 = t, this
    }
    static getRootAsSolarSchoolInfluenceLevel(e, t)
    {
        return (t || new SolarSchoolInfluenceLevel).__init(e.readInt32(e.position()) + e.position(), e)
    }
    id()
    {
        var e = this.J7.__offset(this.z7, 4);
        return e ? this.J7.readInt32(this.z7 + e) : 0
    }
    influencetype()
    {
        var e = this.J7.__offset(this.z7, 6);
        return e ? this.J7.readInt32(this.z7 + e) : 0
    }
    level()
    {
        var e = this.J7.__offset(this.z7, 8);
        return e ? this.J7.readInt32(this.z7 + e) : 0
    }
    name(e)
    {
        var t = this.J7.__offset(this.z7, 10);
        t = t ? this.J7.__string(this.z7 + t, e) : null;
        return "string" == typeof t && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(t), t
    }
}
exports.SolarSchoolInfluenceLevel = SolarSchoolInfluenceLevel;
//# sourceMappingURL=SolarSchoolInfluenceLevel.js.map
