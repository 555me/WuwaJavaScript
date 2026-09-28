"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoTemplatePart = void 0;
const PhotographController_1 = require("../PhotographController");
class PhotoTemplatePart
{
    constructor()
    {
        this.TemplateId = 0;
        this.TemplateDaPath = "";
        this.DefaultLens = void 0;
        this.DefaultDofMap = new Map
    }
    get HasDefaultState()
    {
        return void 0 !== this.DefaultLens
    }
    CaptureDefaultState()
    {
        var t = PhotographController_1.PhotographController.GetPhotoCameraComponent(0);
        t && (this.DefaultLens = t.GetLensState(), PhotographController_1.PhotographController.CaptureDepthOfField(this.DefaultDofMap))
    }
    ClearDefaultState()
    {
        this.DefaultLens = void 0;
        this.DefaultDofMap.clear()
    }
    Capture()
    {}
    Apply()
    {}
}
exports.PhotoTemplatePart = PhotoTemplatePart;
//# sourceMappingURL=PhotoTemplatePart.js.map
