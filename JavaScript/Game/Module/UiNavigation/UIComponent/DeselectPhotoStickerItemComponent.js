"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DeselectPhotoStickerItemComponent = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
HotKeyComponent_1 = require("./HotKeyComponent");
class DeselectPhotoStickerItemComponent extends HotKeyComponent_1.HotKeyComponent
{
    OnPress()
    {
        ControllerHolder_1.ControllerHolder.PhotographController.RequestDeselectSticker()
    }
    OnRefreshSelfHotKeyState(e)
    {
        this.SetVisibleMode(2, !0)
    }
}
exports.DeselectPhotoStickerItemComponent = DeselectPhotoStickerItemComponent;
//# sourceMappingURL=DeselectPhotoStickerItemComponent.js.map
