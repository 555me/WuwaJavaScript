"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureShopItemProxy = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    CommonGameplayShopItemProxy_1 = require("../../../PayShop/GameplayShop/Data/CommonGameplayShopItemProxy"),
    FurnitureShopExchangePopViewProxy_1 = require("./FurnitureShopExchangePopViewProxy");
class FurnitureShopItemProxy extends CommonGameplayShopItemProxy_1.CommonGameplayShopItemProxy {
    UpdateLeftTime() {
        this.LeftTimeItemVisible = !1
    }
    UpdateBuyLimitCountText() {
        this.BuyLimitCountTextVisible = !1
    }
    UpdateRedDot() {
        this.GoodsData && (this.RedDotVisible = ModelManager_1.ModelManager.FurnitureModel
            .CheckFurnitureShopItemRedDotByData(this.GoodsData))
    }
    OnBuyButtonClick() {
        var e;
        this.GoodsData && ((e = new FurnitureShopExchangePopViewProxy_1.FurnitureShopExchangePopViewProxy)
            .UpdateFromPayShopGoods(this.GoodsData), UiManager_1.UiManager.OpenView(
                "GameplayExchangePopView", e))
    }
}
exports.FurnitureShopItemProxy = FurnitureShopItemProxy;
//# sourceMappingURL=FurnitureShopItemProxy.js.map
