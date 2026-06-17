"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoStructure = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoStructure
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
    get BasicProperty()
    {

        return this.basicproperty()
    }
    get TemplateId()
    {

        return this.templateid()
    }
    get SimpleCombatSubtypeId()
    {

        return this.simplecombatsubtypeid()
    }
    get Type()
    {

        return this.type()
    }
    get Param1()
    {

        return this.param1()
    }
    get Param2()
    {

        return this.param2()
    }
    get Param3()
    {

        return this.param3()
    }
    get Param4()
    {

        return this.param4()
    }
    get Param5()
    {

        return this.param5()
    }
    get Param6()
    {

        return this.param6()
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsKurotatoStructure(t, r)
    {

        return (r || new KurotatoStructure).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    basicproperty()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    templateid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    simplecombatsubtypeid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type(t)
    {

        var r = this.J7.__offset(this.z7, 12);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    param1(t)
    {

        var r = this.J7.__offset(this.z7, 14);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    param2(t)
    {

        var r = this.J7.__offset(this.z7, 16);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    param3(t)
    {

        var r = this.J7.__offset(this.z7, 18);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    param4(t)
    {

        var r = this.J7.__offset(this.z7, 20);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    param5(t)
    {

        var r = this.J7.__offset(this.z7, 22);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    param6(t)
    {

        var r = this.J7.__offset(this.z7, 24);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
}
exports.KurotatoStructure = KurotatoStructure;
//# sourceMappingURL=KurotatoStructure.js.map
