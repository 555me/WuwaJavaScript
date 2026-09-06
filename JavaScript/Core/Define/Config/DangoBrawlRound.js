"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlRound = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
IntArray_1 = require("./SubType/IntArray");
class DangoBrawlRound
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
    get Opponents()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.opponentsLength(); this.opponents, this)
    }
    get RewardCoin()
    {
        return this.rewardcoin()
    }
    get ShopPoolWeight()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.shoppoolweightLength(); this.shoppoolweightKey; this.shoppoolweightValue, this)
    }
    shoppoolweightKey(t)
    {
        return this.shoppoolweight(t)?.key()
    }
    shoppoolweightValue(t)
    {
        return this.shoppoolweight(t)?.value()
    }
    get PointShopItem()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.pointshopitemLength(); this.pointshopitem, this)
    }
    get ShopGridCount()
    {
        return this.shopgridcount()
    }
    get ShopEvtGridCount()
    {
        return this.shopevtgridcount()
    }
    get ShopRateList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.shopratelistLength(); this.shopratelist, this)
    }
    get ShopRateDesc()
    {
        return this.shopratedesc()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDangoBrawlRound(t, i)
    {
        return (i || new DangoBrawlRound).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetOpponentsAt(t, i)
    {
        return this.opponents(t)
    }
    opponents(t, i)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? (i || new IntArray_1.IntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    opponentsLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rewardcoin()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetShoppoolweightAt(t, i)
    {
        return this.shoppoolweight(t)
    }
    shoppoolweight(t, i)
    {
        var s = this.J7.__offset(this.z7, 10);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    shoppoolweightLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetPointshopitemAt(t, i)
    {
        return this.pointshopitem(t)
    }
    pointshopitem(t, i)
    {
        var s = this.J7.__offset(this.z7, 12);
        return s ? (i || new IntArray_1.IntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    pointshopitemLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    shopgridcount()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    shopevtgridcount()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetShopratelistAt(t)
    {
        return this.shopratelist(t)
    }
    shopratelist(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    shopratelistLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    shopratelistArray()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    shopratedesc(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.DangoBrawlRound = DangoBrawlRound;
//# sourceMappingURL=DangoBrawlRound.js.map
