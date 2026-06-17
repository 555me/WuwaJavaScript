"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchCardWeight = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FloroRanchCardWeight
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
    get ShopRate1()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.shoprate1Length(); this.shoprate1, this)
    }
    get ShopRate2()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.shoprate2Length(); this.shoprate2, this)
    }
    get ShopRate3()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.shoprate3Length(); this.shoprate3, this)
    }
    get ShopRate4()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.shoprate4Length(); this.shoprate4, this)
    }
    get ShopRate5()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.shoprate5Length(); this.shoprate5, this)
    }
    __init(t, h)
    {

        return this.z7 = t;
        this.J7 = h, this
    }
    static getRootAsFloroRanchCardWeight(t, h)
    {

        return (h || new FloroRanchCardWeight).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetShoprate1At(t)
    {

        return this.shoprate1(t)
    }
    shoprate1(t)
    {

        var h = this.J7.__offset(this.z7, 6);
        return h ? this.J7.readInt32(this.J7.__vector(this.z7 + h) + 4 * t) : 0
    }
    shoprate1Length()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    shoprate1Array()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetShoprate2At(t)
    {

        return this.shoprate2(t)
    }
    shoprate2(t)
    {

        var h = this.J7.__offset(this.z7, 8);
        return h ? this.J7.readInt32(this.J7.__vector(this.z7 + h) + 4 * t) : 0
    }
    shoprate2Length()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    shoprate2Array()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetShoprate3At(t)
    {

        return this.shoprate3(t)
    }
    shoprate3(t)
    {

        var h = this.J7.__offset(this.z7, 10);
        return h ? this.J7.readInt32(this.J7.__vector(this.z7 + h) + 4 * t) : 0
    }
    shoprate3Length()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    shoprate3Array()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetShoprate4At(t)
    {

        return this.shoprate4(t)
    }
    shoprate4(t)
    {

        var h = this.J7.__offset(this.z7, 12);
        return h ? this.J7.readInt32(this.J7.__vector(this.z7 + h) + 4 * t) : 0
    }
    shoprate4Length()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    shoprate4Array()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetShoprate5At(t)
    {

        return this.shoprate5(t)
    }
    shoprate5(t)
    {

        var h = this.J7.__offset(this.z7, 14);
        return h ? this.J7.readInt32(this.J7.__vector(this.z7 + h) + 4 * t) : 0
    }
    shoprate5Length()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    shoprate5Array()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.FloroRanchCardWeight = FloroRanchCardWeight;
//# sourceMappingURL=FloroRanchCardWeight.js.map
