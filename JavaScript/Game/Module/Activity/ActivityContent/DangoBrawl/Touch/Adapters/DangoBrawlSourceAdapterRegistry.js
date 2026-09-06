"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlSourceAdapterRegistry = void 0;
const BagSourceAdapter_1 = require("./BagSourceAdapter");
BenchSourceAdapter_1 = require("./BenchSourceAdapter");
ShopSourceAdapter_1 = require("./ShopSourceAdapter");
class DangoBrawlSourceAdapterRegistry
{
    constructor(e, r, t)
    {
        this.hQv = new Map;
        for (const o of [new BagSourceAdapter_1.BagSourceAdapter(e, r, t), new BenchSourceAdapter_1.BenchSourceAdapter(e, r, t), new ShopSourceAdapter_1.ShopSourceAdapter(e, r, t)]) this.hQv.set(o.Kind, o)
    }
    Get(e)
    {
        return this.hQv.get(e)
    }
}
exports.DangoBrawlSourceAdapterRegistry = DangoBrawlSourceAdapterRegistry;
//# sourceMappingURL=DangoBrawlSourceAdapterRegistry.js.map
