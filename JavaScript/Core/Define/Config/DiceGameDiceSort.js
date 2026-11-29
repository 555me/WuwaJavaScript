"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiceGameDiceSort = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DiceGameDiceSort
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
    get SortName()
    {
        return this.sortname()
    }
    get SortIcon()
    {
        return this.sorticon()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsDiceGameDiceSort(t, e)
    {
        return (e || new DiceGameDiceSort).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortname(t)
    {
        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    sorticon(t)
    {
        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.DiceGameDiceSort = DiceGameDiceSort;
//# sourceMappingURL=DiceGameDiceSort.js.map
