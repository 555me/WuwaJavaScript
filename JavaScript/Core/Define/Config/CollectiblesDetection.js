"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CollectiblesDetection = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class CollectiblesDetection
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
    get Cost()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.costLength(); this.costKey; this.costValue, this)
    }
    costKey(t)
    {
        return this.cost(t)?.key()
    }
    costValue(t)
    {
        return this.cost(t)?.value()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsCollectiblesDetection(t, e)
    {
        return (e || new CollectiblesDetection).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetCostAt(t, e)
    {
        return this.cost(t)
    }
    cost(t, e)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? (e || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    costLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.CollectiblesDetection = CollectiblesDetection;
//# sourceMappingURL=CollectiblesDetection.js.map
