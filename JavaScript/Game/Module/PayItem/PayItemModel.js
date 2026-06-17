"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PayItemModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
PayItemDefine_1 = require("./PayItemDefine");
class PayItemModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.YOi = [];
        this.JOi = new Map;
        this.Version = "";
        this.zOi = void 0;
        this.cFa = new Map
    }
    UpdateProductInfoMap(e)
    {

        e.forEach(e =>
        {

            this.cFa.set(e.GoodId, e)
        }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Pay", 16, "PayItemModel UpdateProductInfoMap:", ["ProductInfoMap";
this.cFa])
    }
    GetProductLabelByGoodsId(e)
    {

        return this.cFa.get(e)?.GoodLabel
    }
    GetProductChannelGoodsIdByGoodsId(e)
    {

        return this.cFa.get(e)?.ChannelGoodId
    }
    GetProductInfoByGoodsId(e)
    {

        return this.cFa.get(e)
    }
    GetProductCurrencyByGoodsId(e)
    {

        var e = this.cFa.get(e);
        e = e && e.Price ? e.Price : void 0;
        return (e = e && /[a-zA-Z]+$/.exec(e)) ? e[0] : void 0
    }
    GetProductPriceByGoodsId(e)
    {

        var e = this.cFa.get(e);
        e = e && e.Price ? e.Price : void 0;
        return (e = e && /^[\d,.]+/.exec(e)) ? e[0] : void 0
    }
    GetDataList()
    {

        return this.YOi
    }
    GetPayingItemName()
    {

        return this.zOi
    }
    CleanPayingItemName()
    {

        this.zOi = void 0
    }
    ConvertPayItemDataToPayShopItemBaseSt(e)
    {

        return e.ConvertPayItemDataToPayShopItemBaseSt()
    }
    UpdatePayingItemName(e)
    {

        e = ConfigManager_1.ConfigManager.PayItemConfig.GetPayItem(e);
        e = ConfigManager_1.ConfigManager.ItemConfig.GetItemName(e.ItemId);
        this.zOi = e
    }
    ResetSpecialBonus(e)
    {

        for (const r of e)
        {

            var t = this.JOi.get(r);
            t && (t.CanSpecialBonus = !0)
        }
    }
    InitDataListByServer(e)
    {

        0 !== this.YOi.length && 0 !== e.length && (this.YOi.length = 0);
        for (const r of e)
        {

            var t = new PayItemDefine_1.PayItemData;
            t.Phrase(r);
            this.YOi.push(t);
            this.JOi.set(r.s5n, t)
        }
    }
    OnClear()
    {

        return this.YOi.length = 0;
        this.YOi = void 0;
        this.JOi.clear();
        this.Version = "", !(this.zOi = void 0)
    }
    CreateSdkPayment(e, t, r)
    {

        var e = ConfigManager_1.ConfigManager.PayItemConfig.GetPayItem(e);
        o = ConfigManager_1.ConfigManager.ItemConfig.GetItemName(e.ItemId);
        a = ConfigManager_1.ConfigManager.ItemConfig.GetItemDesc(e.ItemId);
        i = e.PayId;
        n = ModelManager_1.ModelManager.RechargeModel.GetPayIdAmount(i);
        return {

            product_id: ModelManager_1.ModelManager.RechargeModel.GetPayIdProductId(i),
            cpOrderId: t,
            price: n,
            goodsName: "" + o + e.ItemCount,
            goodsDesc: "" + a + e.ItemCount,
            extraParams: " ",
            callbackUrl: r,
            currency: ""
        }
    }
    HasBonusData()
    {

        if (0 !== this.YOi.length)
            for (const e of this.YOi)
                if (e.CanSpecialBonus) return !0;
        return !1
    }
}
exports.PayItemModel = PayItemModel;
//# sourceMappingURL=PayItemModel.js.map
