"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MingSuPlot = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MingSuPlot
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
    get CanLevelUpTips()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.canleveluptipsLength(); this.canleveluptips, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMingSuPlot(t, s)
    {
        return (s || new MingSuPlot).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetCanleveluptipsAt(t)
    {
        return this.canleveluptips(t)
    }
    canleveluptips(t, s)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    canleveluptipsLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.MingSuPlot = MingSuPlot;
//# sourceMappingURL=MingSuPlot.js.map
