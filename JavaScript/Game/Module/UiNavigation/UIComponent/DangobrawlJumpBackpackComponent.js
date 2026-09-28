"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangobrawlJumpBackpackComponent = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
HotKeyComponent_1 = require("./HotKeyComponent");
class DangobrawlJumpBackpackComponent extends HotKeyComponent_1.HotKeyComponent
{
    OnRelease(e)
    {
        var o = ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry()?.GetBackpackView()?.GetBagHitItem();
        o?.IsValid() && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationMousePositionForView(o)
    }
    OnRefreshSelfHotKeyState(e)
    {
        this.SetVisibleMode(2, !0)
    }
}
exports.DangobrawlJumpBackpackComponent = DangobrawlJumpBackpackComponent;
//# sourceMappingURL=DangobrawlJumpBackpackComponent.js.map
