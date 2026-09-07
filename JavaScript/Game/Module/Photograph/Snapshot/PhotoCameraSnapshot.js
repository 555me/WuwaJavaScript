"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraSnapshot = void 0;
const PhotoCharacterPart_1 = require("./PhotoCharacterPart");
PhotoLensPart_1 = require("./PhotoLensPart");
PhotoOptionPart_1 = require("./PhotoOptionPart");
PhotoTemplatePart_1 = require("./PhotoTemplatePart");
class PhotoCameraSnapshot
{
    constructor()
    {
        this.ModeId = 0;
        this.Lens = void 0;
        this.Options = void 0;
        this.Template = void 0;
        this.Character = void 0
    }
    static Create(t, o)
    {
        var e = new PhotoCameraSnapshot;
        return e.ModeId = t;
        e.Lens = 0 != (1 & o) ? new PhotoLensPart_1.PhotoLensPart : void 0;
        e.Options = 0 != (2 & o) ? new PhotoOptionPart_1.PhotoOptionPart : void 0;
        e.Template = 0 != (4 & o) ? new PhotoTemplatePart_1.PhotoTemplatePart : void 0;
        e.Character = 0 != (8 & o) ? new PhotoCharacterPart_1.PhotoCharacterPart : void 0, e
    }
    Capture()
    {
        this.Lens?.Capture();
        this.Options?.Capture();
        this.Template?.Capture();
        this.Character?.Capture()
    }
    Apply()
    {
        this.Template?.Apply();
        this.Character?.Apply()
    }
    GetPendingLens()
    {
        return this.Lens?.ToLensState()
    }
}
exports.PhotoCameraSnapshot = PhotoCameraSnapshot;
//# sourceMappingURL=PhotoCameraSnapshot.js.map
