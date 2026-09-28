"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangobrawlCancelComponent = void 0;
const DangoBrawlDefine_1 = require("../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
DangobrawlHotKeyComponentBase_1 = require("./DangobrawlHotKeyComponentBase");
class DangobrawlCancelComponent extends DangobrawlHotKeyComponentBase_1.DangobrawlHotKeyComponentBase
{
    ShouldShow()
    {
        return this.InputPlatform === DangoBrawlDefine_1.EInputPlatform.Gamepad && (this.IsDragging || this.IsHolding || this.IsSticky)
    }
    OnRelease(e)
    {
        this.Touch?.CancelInteractionIfAny()
    }
}
exports.DangobrawlCancelComponent = DangobrawlCancelComponent;
//# sourceMappingURL=DangobrawlCancelComponent.js.map
