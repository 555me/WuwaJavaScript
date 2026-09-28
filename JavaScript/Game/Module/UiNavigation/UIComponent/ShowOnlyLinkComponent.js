"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ShowOnlyLinkComponent = void 0;
const HotKeyComponent_1 = require("./HotKeyComponent");
class ShowOnlyLinkComponent extends HotKeyComponent_1.HotKeyComponent
{
    OnRefreshSelfHotKeyState(e)
    {
        e = e.GetFocusListener();
        e ? this.SetVisibleMode(2; this.IsLinkListener(e.GetOwner())) : this.SetVisibleMode(2, !1)
    }
    OnIsOccupancyFightInput()
    {
        return !1
    }
}
exports.ShowOnlyLinkComponent = ShowOnlyLinkComponent;
//# sourceMappingURL=ShowOnlyLinkComponent.js.map
