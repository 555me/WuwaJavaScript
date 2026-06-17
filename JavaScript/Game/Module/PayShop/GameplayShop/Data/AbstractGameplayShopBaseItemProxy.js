"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AbstractGameplayShopBaseItemProxy = void 0;
const GameplayShopTextData_1 = require("./GameplayShopTextData");
class AbstractGameplayShopBaseItemProxy
{

    constructor()
    {

        this.CurrencyId = 0;
        this.ItemId = 0;
        this.QualitySpritePath = "";
        this.ItemTexturePath = "";
        this.ItemTextureVisible = !0;
        this.BigItemIconTexturePath = "";
        this.BigItemIconVisible = !1;
        this.ItemNameTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.TipsButtonVisible = !1;
        this.BottomBgVisible = !0;
        this.BuyLimitCountTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.BuyLimitCountTextVisible = !1;
        this.PriceItemVisible = !0;
        this.CurrencyIconVisible = !0;
        this.NowPriceTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.NowPriceTextColor = "000000FF";
        this.OriginalPriceTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.OriginalPriceVisible = !1;
        this.PriceTipsTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.PriceTipsTextVisible = !1;
        this.RedDotVisible = !1;
        this.ItemBgItemVisible = !0;
        this.RaycastTarget = !0
    }
    OnTipsButtonClick()
    {}
}
exports.AbstractGameplayShopBaseItemProxy = AbstractGameplayShopBaseItemProxy;
//# sourceMappingURL=AbstractGameplayShopBaseItemProxy.js.map
