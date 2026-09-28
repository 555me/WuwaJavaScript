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
        ControllerHolder_1.ControllerHolder.PhotographController.RequestOpenLastDetailPanel()
    }
    OnRefreshSelfHotKeyState(e)
    {
        this.SetVisibleMode(2, !0)
    }
}
exports.PhotoMenuComponent = PhotoMenuComponent;
//# sourceMappingURL=PhotoMenuComponent.js.map
