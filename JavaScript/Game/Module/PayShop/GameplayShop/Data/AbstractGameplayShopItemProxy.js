"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AbstractGameplayShopItemProxy = void 0;
const AbstractGameplayShopBaseItemProxy_1 = require("./AbstractGameplayShopBaseItemProxy");
GameplayShopTextData_1 = require("./GameplayShopTextData");
class AbstractGameplayShopItemProxy extends AbstractGameplayShopBaseItemProxy_1.AbstractGameplayShopBaseItemProxy
{

    constructor()
    {

        super(...arguments);
        this.DiscountTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.DiscountItemVisible = !1;
        this.LabelTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.LabelVisible = !1;
        this.LeftTimeTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.LeftTimeItemVisible = !1;
        this.ReSellTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.ReSellItemVisible = !1;
        this.SoldOutTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.SoldOutItemVisible = !1;
        this.LockTextData = new GameplayShopTextData_1.GameplayShopTextData;
        this.LockItemVisible = !1;
        this.TagNewItemVisible = !1
    }
    OnBuyButtonClick()
    {}
}
exports.AbstractGameplayShopItemProxy = AbstractGameplayShopItemProxy;
//# sourceMappingURL=AbstractGameplayShopItemProxy.js.map
