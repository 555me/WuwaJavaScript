"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoProperty = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoProperty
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
    get Name()
    {
        return this.name()
    }
    get KSCBasePropertyVarName()
    {
        return this.kscbasepropertyvarname()
    }
    get ShowName()
    {
        return this.showname()
    }
    get WeaponPropertyDesc()
    {
        return this.weaponpropertydesc()
    }
    get WeaponPropertyDescParam()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.weaponpropertydescparamLength(); this.weaponpropertydescparam, this)
    }
    get Priority()
    {
        return this.priority()
    }
    get Desc()
    {
        return this.desc()
    }
    get DescParams()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.descparamsLength(); this.descparams, this)
    }
    get BasicValue()
    {
        return this.basicvalue()
    }
    get Min()
    {
        return this.min()
    }
    get Max()
    {
        return this.max()
    }
    get Icon()
    {
        return this.icon()
    }
    get RoleType()
    {
        return this.roletype()
    }
    get ShowType()
    {
        return this.showtype()
    }
    get Precision()
    {
        return this.precision()
    }
    get IsBlockFloat()
    {
        return this.isblockfloat()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsKurotatoProperty(t, s)
    {
        return (s || new KurotatoProperty).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    kscbasepropertyvarname(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    showname(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    weaponpropertydesc(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetWeaponpropertydescparamAt(t)
    {
        return this.weaponpropertydescparam(t)
    }
    weaponpropertydescparam(t, s)
    {
        var r = this.J7.__offset(this.z7, 14);
        r = r ? this.J7.__string(this.J7.__vector(this.z7 + r) + 4 * t, s) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    weaponpropertydescparamLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    priority()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDescparamsAt(t)
    {
        return this.descparams(t)
    }
    descparams(t, s)
    {
        var r = this.J7.__offset(this.z7, 20);
        r = r ? this.J7.__string(this.J7.__vector(this.z7 + r) + 4 * t, s) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    descparamsLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    basicvalue()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    min()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : -2147483648
    }
    max()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 2147483647
    }
    icon(t)
    {
        var s = this.J7.__offset(this.z7, 28);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    roletype()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showtype()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    precision()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isblockfloat()
    {
        var t = this.J7.__offset(this.z7, 36);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.KurotatoProperty = KurotatoProperty;
//# sourceMappingURL=KurotatoProperty.js.map
