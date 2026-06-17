"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureShopExchangePopViewProxy = void 0;
const CommonGameplayShopExchangePopViewProxy_1 = require(
        "../../../PayShop/GameplayShop/Data/CommonGameplayShopExchangePopViewProxy"),
    FurnitureExchangeShopItem_1 = require("../View/FurnitureExchangeShopItem"),
    FurnitureShopExchangeItemProxy_1 = require("./FurnitureShopExchangeItemProxy");
class FurnitureShopExchangePopViewProxy extends CommonGameplayShopExchangePopViewProxy_1
    .CommonGameplayShopExchangePopViewProxy {
        UpdateShopItemData() {
            var e;
            this.GoodsData && ((e = new FurnitureShopExchangeItemProxy_1.FurnitureShopExchangeItemProxy)
                .UpdateFromPayShopGoods(this.GoodsData), this.ShopItemProxy = e)
        }
        UpdateShopItemResource() {
            this.ShopItemResource = "PnlDIYShopItem"
        }
        ShopItemCreate() {
            return this.ShopItem = new FurnitureExchangeShopItem_1.FurnitureExchangeShopItem, this.ShopItem
        }
        ShopItemRefresh() {
            var e = this.ShopItem;
            e && this.ShopItemProxy && e.RefreshByData(this.ShopItemProxy)
        }
        UpdateTipTitleItem() {
            this.TipTitleItemVisible = !1
        }
    }
exports.FurnitureShopExchangePopViewProxy = FurnitureShopExchangePopViewProxy;
//# sourceMappingURL=FurnitureShopExchangePopViewProxy.js.map
