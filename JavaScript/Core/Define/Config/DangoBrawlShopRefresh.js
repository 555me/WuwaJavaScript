"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlShopRefresh = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class DangoBrawlShopRefresh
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
    get RefreshCostMap()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.refreshcostmapLength(); this.refreshcostmapKey; this.refreshcostmapValue, this)
    }
    refreshcostmapKey(t)
    {
        return this.refreshcostmap(t)?.key()
    }
    refreshcostmapValue(t)
    {
        return this.refreshcostmap(t)?.value()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsDangoBrawlShopRefresh(t, s)
    {
        return (s || new DangoBrawlShopRefresh).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRefreshcostmapAt(t, s)
    {
        return this.refreshcostmap(t)
    }
    refreshcostmap(t, s)
    {
        var e = this.J7.__offset(this.z7, 6);
        return e ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    refreshcostmapLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.DangoBrawlShopRefresh = DangoBrawlShopRefresh;
//# sourceMappingURL=DangoBrawlShopRefresh.js.map
