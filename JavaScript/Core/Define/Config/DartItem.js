"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DartItem = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DartItem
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
    get ItemId()
    {
        return this.itemid()
    }
    get AccessPathId()
    {
        return this.accesspathid()
    }
    get Ability()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.abilityLength(); this.ability, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDartItem(t, i)
    {
        return (i || new DartItem).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    itemid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    accesspathid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAbilityAt(t)
    {
        return this.ability(t)
    }
    ability(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    abilityLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    abilityArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.DartItem = DartItem;
//# sourceMappingURL=DartItem.js.map
