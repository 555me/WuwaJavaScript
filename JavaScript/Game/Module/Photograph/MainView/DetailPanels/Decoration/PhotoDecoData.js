"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoDecoData = void 0;
class PhotoDecoData
{
    constructor()
    {
        this.Id = 0;
        this.DecoType = 1;
        this.FrameConfig = void 0;
        this.StickerConfig = void 0
    }
    get RelativeItem()
    {
        return 1 === this.DecoType ? this.FrameConfig?.RelativeItem ?? 0 : this.StickerConfig?.RelativeItem ?? 0
    }
    get IsDefault()
    {
        return 1 === this.DecoType ? 0 === this.FrameConfig?.Mode : this.StickerConfig?.IsDefault ?? !1
    }
    static FromFrame(t)
    {
        var e = new PhotoDecoData;
        return e.DecoType = 1;
        e.Id = t.Id;
        e.FrameConfig = t, e
    }
    static FromSticker(t)
    {
        var e = new PhotoDecoData;
        return e.DecoType = 2;
        e.Id = t.Id;
        e.StickerConfig = t, e
    }
}
exports.PhotoDecoData = PhotoDecoData;
//# sourceMappingURL=PhotoDecoData.js.map
