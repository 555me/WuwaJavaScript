"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverRogueRoleEnhance = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoverRogueRoleEnhance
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
    get RoleType()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.roletypeLength(); this.roletype, this)
    }
    get Name()
    {
        return this.name()
    }
    get Desc()
    {
        return this.desc()
    }
    get DescParams()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.descparamsLength(); this.descparams, this)
    }
    get BriefDesc()
    {
        return this.briefdesc()
    }
    get BriefDescParams()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.briefdescparamsLength(); this.briefdescparams, this)
    }
    get AdditionText()
    {
        return this.additiontext()
    }
    get AdditionParams()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.additionparamsLength(); this.additionparams, this)
    }
    get Icon()
    {
        return this.icon()
    }
    get IsRecommend()
    {
        return this.isrecommend()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRoverRogueRoleEnhance(t, s)
    {
        return (s || new RoverRogueRoleEnhance).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRoletypeAt(t)
    {
        return this.roletype(t)
    }
    roletype(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    roletypeLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    roletypeArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDescparamsAt(t)
    {
        return this.descparams(t)
    }
    descparams(t, s)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    descparamsLength()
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
    GetBriefdescparamsAt(t)
    {
        return this.briefdescparams(t)
    }
    briefdescparams(t, s)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    briefdescparamsLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    additiontext(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetAdditionparamsAt(t)
    {
        return this.additionparams(t)
    }
    additionparams(t, s)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    additionparamsLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    icon(t)
    {
        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    isrecommend()
    {
        var t = this.J7.__offset(this.z7, 24);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.RoverRogueRoleEnhance = RoverRogueRoleEnhance;
//# sourceMappingURL=RoverRogueRoleEnhance.js.map
