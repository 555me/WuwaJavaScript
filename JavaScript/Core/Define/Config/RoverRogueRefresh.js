"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverRogueRefresh = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class RoverRogueRefresh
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
        return this.cost()
    }
    get CostGrow()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.costgrowLength(); this.costgrowKey; this.costgrowValue, this)
    }
    costgrowKey(t)
    {
        return this.costgrow(t)?.key()
    }
    costgrowValue(t)
    {
        return this.costgrow(t)?.value()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRoverRogueRefresh(t, s)
    {
        return (s || new RoverRogueRefresh).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    cost()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    GetCostgrowAt(t, s)
    {
        return this.costgrow(t)
    }
    costgrow(t, s)
    {
        var e = this.J7.__offset(this.z7, 8);
        return e ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    costgrowLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.RoverRogueRefresh = RoverRogueRefresh;
//# sourceMappingURL=RoverRogueRefresh.js.map
