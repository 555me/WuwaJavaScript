"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AbstractGameplayShopExchangePopViewProxy = void 0;
const GameplayShopTextData_1 = require("./GameplayShopTextData");
class AbstractGameplayShopExchangePopViewProxy
{

    constructor()
    {

        this.CurrencyId = 0;
        this.CurrencyIdList = [];
        this.CurrencyItemResourceId = void 0;
        this.Price = 0;
        this.DescribeTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.TipTitleItemVisible = !1;
        this.LeftTimeItemVisible = !1;
        this.LeftTimeTextVisible = !1;
        this.LeftTimeDescTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.LeftTimeTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.LimitTextItemVisible = !1;
        this.LimitTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.LockItemVisible = !1;
        this.LockTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.ReSellTime = 0;
        this.BuyCount = 1;
        this.MaxBuyCount = 0;
        this.ExchangeTableTextId = "";
        this.ShopItemResource = ""
    }
}
exports.AbstractGameplayShopExchangePopViewProxy = AbstractGameplayShopExchangePopViewProxy;
//# sourceMappingURL=AbstractGameplayShopExchangePopViewProxy.js.map
