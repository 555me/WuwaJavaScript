"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangobrawlJumpShopComponent = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
DangobrawlHotKeyComponentBase_1 = require("./DangobrawlHotKeyComponentBase");
class DangobrawlJumpShopComponent extends DangobrawlHotKeyComponentBase_1.DangobrawlHotKeyComponentBase
{
    ShouldShow()
    {
        var o = this.Registry?.GetBackpackView()?.GetShopHitItem();
        return void 0 !== o && o.IsValid()
    }
    OnRelease(o)
    {
        var e = this.Registry?.GetBackpackView()?.GetShopHitItem();
        e?.IsValid() && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationMousePositionForView(e)
    }
}
exports.DangobrawlJumpShopComponent = DangobrawlJumpShopComponent;
//# sourceMappingURL=DangobrawlJumpShopComponent.js.map
