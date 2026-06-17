"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DrinksFlavorRange = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DrinksFlavorRange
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
    get FlavorGroupId()
    {

        return this.flavorgroupid()
    }
    get FlavorTypeRef()
    {

        return this.flavortyperef()
    }
    get FlavorValues()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.flavorvaluesLength(); this.flavorvalues, this)
    }
    get FlavorLikeValue()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.flavorlikevalueLength(); this.flavorlikevalue, this)
    }
    get Desc()
    {

        return this.desc()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsDrinksFlavorRange(t, s)
    {

        return (s || new DrinksFlavorRange).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    flavorgroupid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    flavortyperef()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetFlavorvaluesAt(t)
    {

        return this.flavorvalues(t)
    }
    flavorvalues(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    flavorvaluesLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    flavorvaluesArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetFlavorlikevalueAt(t)
    {

        return this.flavorlikevalue(t)
    }
    flavorlikevalue(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    flavorlikevalueLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    flavorlikevalueArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.DrinksFlavorRange = DrinksFlavorRange;
//# sourceMappingURL=DrinksFlavorRange.js.map
