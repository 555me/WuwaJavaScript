"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolShopRefresh = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class SolarSchoolShopRefresh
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
    get ShopId()
    {
        return this.shopid()
    }
    get Week()
    {
        return this.week()
    }
    get GroupWeights()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.groupweightsLength(); this.groupweightsKey; this.groupweightsValue, this)
    }
    groupweightsKey(t)
    {
        return this.groupweights(t)?.key()
    }
    groupweightsValue(t)
    {
        return this.groupweights(t)?.value()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsSolarSchoolShopRefresh(t, s)
    {
        return (s || new SolarSchoolShopRefresh).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    week()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetGroupweightsAt(t, s)
    {
        return this.groupweights(t)
    }
    groupweights(t, s)
    {
        var e = this.J7.__offset(this.z7, 10);
        return e ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    groupweightsLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.SolarSchoolShopRefresh = SolarSchoolShopRefresh;
//# sourceMappingURL=SolarSchoolShopRefresh.js.map
