"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RogueTowerBuff = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RogueTowerBuff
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
    get Icon()
    {

        return this.icon()
    }
    get Name()
    {

        return this.name()
    }
    get Describe()
    {

        return this.describe()
    }
    get DescParam()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.descparamLength(); this.descparam, this)
    }
    get BriefDesc()
    {

        return this.briefdesc()
    }
    get BriefDescParam()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.briefdescparamLength(); this.briefdescparam, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRogueTowerBuff(t, s)
    {

        return (s || new RogueTowerBuff).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    name(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    describe(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDescparamAt(t)
    {

        return this.descparam(t)
    }
    descparam(t, s)
    {

        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    descparamLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    briefdesc(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetBriefdescparamAt(t)
    {

        return this.briefdescparam(t)
    }
    briefdescparam(t, s)
    {

        var e = this.J7.__offset(this.z7, 16);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    briefdescparamLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.RogueTowerBuff = RogueTowerBuff;
//# sourceMappingURL=RogueTowerBuff.js.map
