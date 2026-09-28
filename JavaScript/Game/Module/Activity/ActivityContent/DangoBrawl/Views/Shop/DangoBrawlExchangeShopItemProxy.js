"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlExchangeShopItemProxy = void 0;
const DangoBrawlShopItemProxy_1 = require("./DangoBrawlShopItemProxy");
class DangoBrawlExchangeShopItemProxy extends DangoBrawlShopItemProxy_1.DangoBrawlShopItemProxy
{
    UpdateFromPayShopGoods(o)
    {
        super.UpdateFromPayShopGoods(o);
        this.RaycastTarget = !1;
        this.RedDotVisible = !1
    }
}
exports.DangoBrawlExchangeShopItemProxy = DangoBrawlExchangeShopItemProxy;
//# sourceMappingURL=DangoBrawlExchangeShopItemProxy.js.map
