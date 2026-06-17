"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseItemShop = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
IntArray_1 = require("./SubType/IntArray");
class TrapDefenseItemShop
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
    get RefreshCount()
    {

        return this.refreshcount()
    }
    get BdDrawActionQuantities()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.bddrawactionquantitiesLength(); this.bddrawactionquantities, this)
    }
    get ItemInfos()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.iteminfosLength(); this.iteminfos, this)
    }
    get TieredRefreshPrices()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.tieredrefreshpricesLength(); this.tieredrefreshprices, this)
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsTrapDefenseItemShop(t, e)
    {

        return (e || new TrapDefenseItemShop).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    refreshcount()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBddrawactionquantitiesAt(t, e)
    {

        return this.bddrawactionquantities(t)
    }
    bddrawactionquantities(t, e)
    {

        var s = this.J7.__offset(this.z7, 8);
        return s ? (e || new IntArray_1.IntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    bddrawactionquantitiesLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetIteminfosAt(t, e)
    {

        return this.iteminfos(t)
    }
    iteminfos(t, e)
    {

        var s = this.J7.__offset(this.z7, 10);
        return s ? (e || new IntArray_1.IntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    iteminfosLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetTieredrefreshpricesAt(t)
    {

        return this.tieredrefreshprices(t)
    }
    tieredrefreshprices(t)
    {

        var e = this.J7.__offset(this.z7, 12);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    tieredrefreshpricesLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    tieredrefreshpricesArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.TrapDefenseItemShop = TrapDefenseItemShop;
//# sourceMappingURL=TrapDefenseItemShop.js.map
