"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SelectPhotoStickerItemComponent = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
HotKeyComponent_1 = require("./HotKeyComponent");
class SelectPhotoStickerItemComponent extends HotKeyComponent_1.HotKeyComponent
{
    OnPress()
    {
        ControllerHolder_1.ControllerHolder.PhotographController.RequestSelectSticker()
    }
    OnRefreshSelfHotKeyState(e)
    {
        var o = ControllerHolder_1.ControllerHolder.PhotographController.CurrentJoystickOwner;
        o = void 0 !== o && 2 === o.Current;
        this.SetVisibleMode(2, !o)
    }
}
exports.SelectPhotoStickerItemComponent = SelectPhotoStickerItemComponent;
//# sourceMappingURL=SelectPhotoStickerItemComponent.js.map
