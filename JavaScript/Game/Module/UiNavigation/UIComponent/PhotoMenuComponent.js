"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoMenuComponent = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
HotKeyComponent_1 = require("./HotKeyComponent");
class PhotoMenuComponent extends HotKeyComponent_1.HotKeyComponent
{
    OnPress()
    {
        ControllerHolder_1.ControllerHolder.PhotographController.RequestOpenLastDetailPanel();
        this.JumpToNextGroupListener()
    }
    OnRefreshSelfHotKeyState(e)
    {
        this.SetVisibleMode(2, !0)
    }
    JumpToNextGroupListener()
    {
        var e = this.GetHotKeyConfig()?.BindButtonTag;
        void 0 !== e && ControllerHolder_1.ControllerHolder.UiNavigationNewController.JumpNavigationGroupByTag(e)
    }
}
exports.PhotoMenuComponent = PhotoMenuComponent;
//# sourceMappingURL=PhotoMenuComponent.js.map
