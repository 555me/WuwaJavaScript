"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RougeMiraclecreation = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RougeMiraclecreation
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
    get Category()
    {

        return this.category()
    }
    get DefaultLevel()
    {

        return this.defaultlevel()
    }
    get Level()
    {

        return this.level()
    }
    get MaxLevel()
    {

        return this.maxlevel()
    }
    get Icon()
    {

        return this.icon()
    }
    get Name()
    {

        return this.name()
    }
    get BriefDescribe()
    {

        return this.briefdescribe()
    }
    get BriefDescParam()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.briefdescparamLength(); this.briefdescparam, this)
    }
    get Describe()
    {

        return this.describe()
    }
    get DescParam()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.descparamLength(); this.descparam, this)
    }
    get StoryDescribe()
    {

        return this.storydescribe()
    }
    get ColorType()
    {

        return this.colortype()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsRougeMiraclecreation(t, e)
    {

        return (e || new RougeMiraclecreation).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    category()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    defaultlevel()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    level()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxlevel()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t)
    {

        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    name(t)
    {

        var e = this.J7.__offset(this.z7, 16);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    briefdescribe(t)
    {

        var e = this.J7.__offset(this.z7, 18);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    GetBriefdescparamAt(t)
    {

        return this.briefdescparam(t)
    }
    briefdescparam(t, e)
    {

        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, e) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    briefdescparamLength()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    describe(t)
    {

        var e = this.J7.__offset(this.z7, 22);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    GetDescparamAt(t)
    {

        return this.descparam(t)
    }
    descparam(t, e)
    {

        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, e) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    descparamLength()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    storydescribe(t)
    {

        var e = this.J7.__offset(this.z7, 26);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    colortype()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RougeMiraclecreation = RougeMiraclecreation;
//# sourceMappingURL=RougeMiraclecreation.js.map
