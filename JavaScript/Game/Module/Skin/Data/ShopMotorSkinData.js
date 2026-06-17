"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ShopMotorSkinData = void 0;
const StringUtils_1 = require("../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../Manager/ConfigManager");
MotorSkinData_1 = require("./MotorSkinData");
class ShopMotorSkinData
{

    constructor()
    {

        this.vFi = void 0;
        this.O7f = new Map;
        this.G7f = 0;
        this.F7f = void 0
    }
    static Create(t)
    {

        var r = new ShopMotorSkinData;
        return r.InitData(t), r
    }
    InitData(t)
    {

        this.vFi = t;
        this.O7f.clear();
        var r = ConfigManager_1.ConfigManager.GiftPackageConfig.GetGiftPackageConfig(t.GetPackageRewardId());
        if (r)
        {

            this.G7f = t.GetPackageRewardId();
            var e = ConfigManager_1.ConfigManager.SkinConfig.GetMotorSkinShowConfig(this.G7f);
            if (e)
                for (const a of r.Content)
                {

                    var i = a[0];
                    i === e.FreeItem ? this.F7f = {

                        ItemId: i,
                        Count: a[1]
                    } : this.O7f.set(i, a[1])
                }
        }
    }
    GetIfCanBuy()
    {

        return !(!this.GetPayShopGoods().IfCanBuy() || this.GetPayShopGoods().GetGoodsData()?.HasBuyLimit() && 0 === this.GetPayShopGoods().GetGoodsData()?.GetRemainingCount())
    }
    GetCurrentGoodsData()
    {

        return this.vFi
    }
    GetItemId()
    {

        return this.vFi.GetPackageRewardId()
    }
    GetAllReward()
    {

        var t = [];
        return t.push(...this.GetMainReward());
        this.F7f && t.push([
            {

                ItemId: this.F7f.ItemId,
                IncId: 0
};
this.F7f.Count]), t
    }
    GetMainReward()
    {

        var t, r;
        e = [];
        for ([t, r] of this.O7f)
        {

            var i = [
            {

                IncId: 0,
                ItemId: t
}, r];
            e.push(i)
        }
        return e
    }
    GetOtherReward()
    {

        if (this.F7f) return [
            {

                ItemId: this.F7f.ItemId,
                IncId: 0
};
this.F7f.Count]
    }
    GetPayShopGoods()
    {

        return this.vFi
    }
    GetDiscountText()
    {

        var t = this.GetCurrentGoodsData();
        return t.HasDiscount() && 0 < (t = t.GetDiscount()) ? StringUtils_1.StringUtils.Format("-{

            0
        } % ",t.toString()):"
        "
    }
    GetDiscountTimeData()
    {

        var t = this.GetCurrentGoodsData();
        return t.HasDiscount() && 1 === (t = t.GetCountDownData())[0] ? t[1] : void 0
    }
    GetPriceData()
    {

        return this.GetCurrentGoodsData().GetPriceData()
    }
    GetIfDirect()
    {

        return this.GetCurrentGoodsData().IsDirect()
    }
    GetDirectPriceText()
    {

        return this.GetCurrentGoodsData().GetDirectPriceText()
    }
    GetMotorSkinData()
    {

        return new MotorSkinData_1.MotorSkinData(this.G7f)
    }
}
exports.ShopMotorSkinData = ShopMotorSkinData;
//# sourceMappingURL=ShopMotorSkinData.js.map
