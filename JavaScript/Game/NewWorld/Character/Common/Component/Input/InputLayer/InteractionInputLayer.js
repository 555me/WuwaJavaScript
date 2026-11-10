"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InteractionInputLayer = void 0;
const InputEnums_1 = require("../../../../../../Input/InputEnums");
InputLayer_1 = require("../../../../../../Input/InputLayer");
class InteractionInputLayer extends InputLayer_1.InputLayer
{
    constructor()
    {
        super(...arguments);
        this.ray = void 0;
        this.qOi = void 0;
        this.lG = void 0;
        this.oay = InputEnums_1.EInputAction.None
    }
    Init(t, n, e)
    {
        this.ray = t;
        this.qOi = n;
        this.lG = e
    }
    Clear()
    {
        this.ray = void 0;
        this.qOi = void 0;
        this.lG = void 0;
        this.oay = InputEnums_1.EInputAction.None
    }
    GetLayerType()
    {
        return 5
    }
    nay(t)
    {
        return t !== InputEnums_1.EInputAction.None && this.ray?.() === t
    }
    HandlePress(t, n)
    {
        if (this.nay(t)) return this.oay = t;
        this.qOi?.();
        InteractionInputLayer.GetSwallowCommand()
    }
    HandleRelease(t, n)
    {
        if (this.oay !== InputEnums_1.EInputAction.None && t === this.oay) return this.oay = InputEnums_1.EInputAction.None;
        this.lG?.();
        InteractionInputLayer.GetSwallowCommand()
    }
    HandleHold(t, n)
    {
        if (this.oay !== InputEnums_1.EInputAction.None && t === this.oay) return InteractionInputLayer.GetSwallowCommand()
    }
}
exports.InteractionInputLayer = InteractionInputLayer;
//# sourceMappingURL=InteractionInputLayer.js.map
