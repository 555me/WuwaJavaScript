"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ConditionalAccessPath = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class ConditionalAccessPath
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
    get IsComposite()
    {
        return this.iscomposite()
    }
    get Description()
    {
        return this.description()
    }
    get ConditionalIndex()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.conditionalindexLength(); this.conditionalindexKey; this.conditionalindexValue, this)
    }
    conditionalindexKey(t)
    {
        return this.conditionalindex(t)?.key()
    }
    conditionalindexValue(t)
    {
        return this.conditionalindex(t)?.value()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsConditionalAccessPath(t, i)
    {
        return (i || new ConditionalAccessPath).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    iscomposite()
    {
        var t = this.J7.__offset(this.z7, 6);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    description(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetConditionalindexAt(t, i)
    {
        return this.conditionalindex(t)
    }
    conditionalindex(t, i)
    {
        var s = this.J7.__offset(this.z7, 10);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    conditionalindexLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.ConditionalAccessPath = ConditionalAccessPath;
//# sourceMappingURL=ConditionalAccessPath.js.map
