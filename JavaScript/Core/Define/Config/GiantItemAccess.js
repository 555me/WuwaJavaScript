"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantItemAccess = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class GiantItemAccess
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
    get EcoType()
    {
        return this.ecotype()
    }
    get ItemCounts()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.itemcountsLength(); this.itemcountsKey; this.itemcountsValue, this)
    }
    itemcountsKey(t)
    {
        return this.itemcounts(t)?.key()
    }
    itemcountsValue(t)
    {
        return this.itemcounts(t)?.value()
    }
    get AccessPathId()
    {
        return this.accesspathid()
    }
    get SortIndex()
    {
        return this.sortindex()
    }
    get Desc()
    {
        return this.desc()
    }
    get UnlockCondition()
    {
        return this.unlockcondition()
    }
    get DisplayGroup()
    {
        return this.displaygroup()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsGiantItemAccess(t, s)
    {
        return (s || new GiantItemAccess).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ecotype()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetItemcountsAt(t, s)
    {
        return this.itemcounts(t)
    }
    itemcounts(t, s)
    {
        var i = this.J7.__offset(this.z7, 8);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    itemcountsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    accesspathid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortindex()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    unlockcondition()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    displaygroup()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.GiantItemAccess = GiantItemAccess;
//# sourceMappingURL=GiantItemAccess.js.map
