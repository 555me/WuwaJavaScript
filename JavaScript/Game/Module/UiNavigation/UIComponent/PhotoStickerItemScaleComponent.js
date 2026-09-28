"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoStickerItemScaleReduceComponent = exports.PhotoStickerItemScaleIncreaseComponent = exports.PhotoStickerItemScaleComponent = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
HotKeyComponent_1 = require("./HotKeyComponent");
DEAD_AREA = .4;
class PhotoStickerItemScaleComponent extends HotKeyComponent_1.HotKeyComponent
{
    ChangeScale(e)
    {
        ControllerHolder_1.ControllerHolder.PhotographController.RequestChangeStickerScale(e)
    }
    OnRefreshSelfHotKeyState(e)
    {
        this.SetVisibleMode(2, !0)
    }
}
class PhotoStickerItemScaleIncreaseComponent extends(exports.PhotoStickerItemScaleComponent = PhotoStickerItemScaleComponent)
{
    OnRelease()
    {
        this.ChangeScale(1)
    }
    OnInputAxis(e, t)
    {
        t >= -DEAD_AREA || this.ChangeScale(-t)
    }
}
exports.PhotoStickerItemScaleIncreaseComponent = PhotoStickerItemScaleIncreaseComponent;
class PhotoStickerItemScaleReduceComponent extends PhotoStickerItemScaleComponent
{
    OnRelease()
    {
        this.ChangeScale(-1)
    }
    OnInputAxis(e, t)
    {
        t <= DEAD_AREA || this.ChangeScale(-t)
    }
}
exports.PhotoStickerItemScaleReduceComponent = PhotoStickerItemScaleReduceComponent;
//# sourceMappingURL=PhotoStickerItemScaleComponent.js.map
