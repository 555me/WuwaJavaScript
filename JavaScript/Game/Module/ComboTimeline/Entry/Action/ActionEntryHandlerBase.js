"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActionEntryHandlerBase = void 0;
class ActionEntryHandlerBase
{
    constructor()
    {
        this.Context = void 0
    }
    StartCapture(t)
    {
        this.Context = t;
        this.OnStartCapture()
    }
    StopCapture()
    {
        this.OnStopCapture();
        this.Context = void 0
    }
    IsMainControl(t)
    {
        var s = this.Context?.GetMainControlEntityId();
        return void 0 !== s && t === s
    }
}
exports.ActionEntryHandlerBase = ActionEntryHandlerBase;
//# sourceMappingURL=ActionEntryHandlerBase.js.map
