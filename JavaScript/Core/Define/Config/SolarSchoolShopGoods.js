"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolShopGoods = void 0;
class SolarSchoolShopGoods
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
    get GroupId()
    {
        return this.groupid()
    }
    get ItemId()
    {
        return this.itemid()
    }
    get Price()
    {
        return this.price()
    }
    get Discount()
    {
        return this.discount()
    }
    get BuyLimit()
    {
        return this.buylimit()
    }
    get ShowConditionId()
    {
        return this.showconditionid()
    }
    get IsSpecial()
    {
        return this.isspecial()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolShopGoods(t, i)
    {
        return (i || new SolarSchoolShopGoods).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    itemid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    price()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    discount()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 1e3
    }
    buylimit()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showconditionid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isspecial()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SolarSchoolShopGoods = SolarSchoolShopGoods;
//# sourceMappingURL=SolarSchoolShopGoods.js.map
