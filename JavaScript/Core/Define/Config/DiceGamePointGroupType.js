"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiceGamePointGroupType = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DiceGamePointGroupType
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
    get Points()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.pointsLength(); this.points, this)
    }
    get PointsType()
    {
        return this.pointstype()
    }
    get SpecificCoreBadgeEquipped()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.specificcorebadgeequippedLength(); this.specificcorebadgeequipped, this)
    }
    get PointsName()
    {
        return this.pointsname()
    }
    get CombineID()
    {
        return this.combineid()
    }
    get ShowType()
    {
        return this.showtype()
    }
    get DicePointName()
    {
        return this.dicepointname()
    }
    get PointName()
    {
        return this.pointname()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDiceGamePointGroupType(t, i)
    {
        return (i || new DiceGamePointGroupType).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPointsAt(t)
    {
        return this.points(t)
    }
    points(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    pointsLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    pointsArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    pointstype()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSpecificcorebadgeequippedAt(t)
    {
        return this.specificcorebadgeequipped(t)
    }
    specificcorebadgeequipped(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    specificcorebadgeequippedLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    specificcorebadgeequippedArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    pointsname(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    combineid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showtype()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dicepointname(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    pointname(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.DiceGamePointGroupType = DiceGamePointGroupType;
//# sourceMappingURL=DiceGamePointGroupType.js.map
