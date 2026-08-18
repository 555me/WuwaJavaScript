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
        this.o9v = void 0;
        this.qOi = void 0;
        this.lG = void 0;
        this.n9v = InputEnums_1.EInputAction.None
    }
    Init(t, n, e)
    {
        this.o9v = t;
        this.qOi = n;
        this.lG = e
    }
    Clear()
    {
        this.o9v = void 0;
        this.qOi = void 0;
        this.lG = void 0;
        this.n9v = InputEnums_1.EInputAction.None
    }
    GetLayerType()
    {
        return 5
    }
    s9v(t)
    {
        return t !== InputEnums_1.EInputAction.None && this.o9v?.() === t
    }
    HandlePress(t, n)
    {
        if (this.s9v(t)) return this.n9v = t;
        this.qOi?.();
        InteractionInputLayer.GetSwallowCommand()
    }
    HandleRelease(t, n)
    {
        if (this.n9v !== InputEnums_1.EInputAction.None && t === this.n9v) return this.n9v = InputEnums_1.EInputAction.None;
        this.lG?.();
        InteractionInputLayer.GetSwallowCommand()
    }
    HandleHold(t, n)
    {
        if (this.n9v !== InputEnums_1.EInputAction.None && t === this.n9v) return InteractionInputLayer.GetSwallowCommand()
    }
}
exports.InteractionInputLayer = InteractionInputLayer;
//# sourceMappingURL=InteractionInputLayer.js.map
