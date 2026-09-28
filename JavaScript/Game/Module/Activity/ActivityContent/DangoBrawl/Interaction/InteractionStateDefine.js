"use strict";
var EInteractionState;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InteractionSnapshot = exports.InteractionPayload = exports.EInteractionState = void 0,
    function (t)
    {
        t[t.Idle = 0] = "Idle";
        t[t.Holding = 1] = "Holding";
        t[t.Sticky = 2] = "Sticky"
    }(EInteractionState = exports.EInteractionState || (exports.EInteractionState = {}));
class InteractionPayload
{
    constructor()
    {
        this.Adapter = void 0;
        this.Visual = void 0;
        this.SourceView = void 0;
        this.LastSucAnchor = void 0;
        this.LastTarget = void 0
    }
}
exports.InteractionPayload = InteractionPayload;
class InteractionSnapshot
{
    constructor()
    {
        this.State = void 0;
        this.PayLoad = void 0
    }
}
exports.InteractionSnapshot = InteractionSnapshot;
//# sourceMappingURL=InteractionStateDefine.js.map
