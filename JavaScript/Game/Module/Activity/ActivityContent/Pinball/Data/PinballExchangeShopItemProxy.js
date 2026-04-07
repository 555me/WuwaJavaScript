"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballExchangeShopItemProxy = void 0;
const ModelManager_1 = require("./../../../../../Manager/ModelManager"),
    CommonGameplayShopItemProxy_1 = require("./../../../../PayShop/GameplayShop/Data/CommonGameplayShopItemProxy");
class PinballExchangeShopItemProxy extends CommonGameplayShopItemProxy_1.CommonGameplayShopItemProxy {
    UpdateFromPayShopGoods(t) {
        this.GoodsData = t, this.UpdateBottomBgVisible(), this.UpdateRaycastTarget(), this.UpdateRedDot(), this.UpdatePriceData(), this.UpdateItemName(), this.UpdateQualityData(), this.UpdateItemIconData(), this.UpdateSoldOutData(), this.UpdateBuyLimitCountText(), this.UpdateDiscountData()
    }
    UpdateBottomBgVisible() {
        this.BottomBgVisible = !1
    }
    UpdateRaycastTarget() {
        this.RaycastTarget = !1
    }
    UpdateRedDot() {
        this.RedDotVisible = !1
    }
    UpdatePriceData() {
        this.PriceItemVisible = !1
    }
    UpdateQualityData() {
        var t;
        this.GoodsData && (t = this.GoodsData.GetItemData()) && (t = ModelManager_1.ModelManager.PayShopModel.GetPayShopItemQualitySpriteByItemIdAndQuality(t.ItemId, t.Quality), this.QualitySpritePath = t)
    }
    UpdateItemIconData() {
        this.GoodsData && (this.ItemId = this.GoodsData.GetGoodsData().ItemId)
    }
}
exports.PinballExchangeShopItemProxy = PinballExchangeShopItemProxy;
//# sourceMappingURL=PinballExchangeShopItemProxy.js.map