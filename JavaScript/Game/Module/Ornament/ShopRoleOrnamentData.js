"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ShopRoleOrnamentData = void 0;
const StringUtils_1 = require("../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
class ShopRoleOrnamentData
{

    constructor()
    {

        this.vFi = void 0;
        this.$XC = 0;
        this.pyl = new Map
    }
    static Create(t)
    {

        var e = new ShopRoleOrnamentData;
        return e.InitData(t), e
    }
    InitData(t)
    {

        if (this.vFi = t; this.pyl.clear(); this.$XC = t.GetRewardOrnamentId(), 0 !== this.$XC)
        {

            var e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(t.GetGoodsData().ItemId);
            if (28 !== e)
            {

                e = t.GetPackageRewardId();
                if (0 !== e)
                {

                    t = ConfigManager_1.ConfigManager.GiftPackageConfig.GetGiftPackageConfig(e);
                    if (t)
                        for (const i of t.Content)
                        {

                            var r = i[0];
                            a = i[1];
                            28 !== ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(r) && this.pyl.set(r, a)
                        }
                }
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
    GetPayShopGoods()
    {

        return this.vFi
    }
    GetItemId()
    {

        return this.$XC
    }
    GetAllReward()
    {

        var t = [];
        e = {

            IncId: 0,
            ItemId: this.GetItemId()
        };
        return t.push([e, 1]), t.push(...this.GetOtherReward()), t
    }
    GetOtherReward()
    {

        var t, e;
        r = [];
        for ([t, e] of this.pyl)
        {

            var a = {

                IncId: 0,
                ItemId: t
            };
            r.push([a, e])
        }
        return r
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
    GetRoleOrnamentData()
    {

        return ModelManager_1.ModelManager.RoleOrnamentModel.GetRoleOrnamentData(this.GetItemId())
    }
}
exports.ShopRoleOrnamentData = ShopRoleOrnamentData;
//# sourceMappingURL=ShopRoleOrnamentData.js.map
