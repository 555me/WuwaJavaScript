"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoFormula = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoFormula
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
    get Type()
    {
        return this.type()
    }
    get LimitType()
    {
        return this.limittype()
    }
    get UpperLimit()
    {
        return this.upperlimit()
    }
    get LowerLimit()
    {
        return this.lowerlimit()
    }
    get Precision()
    {
        return this.precision()
    }
    get Prop1()
    {
        return this.prop1()
    }
    get Prop2()
    {
        return this.prop2()
    }
    get Prop3()
    {
        return this.prop3()
    }
    get ParamInt1()
    {
        return this.paramint1()
    }
    get ParamInt2()
    {
        return this.paramint2()
    }
    get ParamInt3()
    {
        return this.paramint3()
    }
    get ParamInt4()
    {
        return this.paramint4()
    }
    get ParamInt5()
    {
        return this.paramint5()
    }
    get ParamInt6()
    {
        return this.paramint6()
    }
    get ParamInt7()
    {
        return this.paramint7()
    }
    get ParamInt8()
    {
        return this.paramint8()
    }
    get ParamInt9()
    {
        return this.paramint9()
    }
    __init(t, r)
    {
        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsKurotatoFormula(t, r)
    {
        return (r || new KurotatoFormula).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    limittype()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    upperlimit()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lowerlimit()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    precision()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    prop1(t)
    {
        var r = this.J7.__offset(this.z7, 16);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    prop2(t)
    {
        var r = this.J7.__offset(this.z7, 18);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    prop3(t)
    {
        var r = this.J7.__offset(this.z7, 20);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    paramint1()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    paramint2()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    paramint3()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    paramint4()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    paramint5()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    paramint6()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    paramint7()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    paramint8()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    paramint9()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.KurotatoFormula = KurotatoFormula;
//# sourceMappingURL=KurotatoFormula.js.map
