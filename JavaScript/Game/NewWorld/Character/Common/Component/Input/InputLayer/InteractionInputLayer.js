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
        this.sny = void 0;
        this.qOi = void 0;
        this.lG = void 0;
        this.hny = InputEnums_1.EInputAction.None
    }
    Init(t, n, e)
    {
        this.sny = t;
        this.qOi = n;
        this.lG = e
    }
    Clear()
    {
        this.sny = void 0;
        this.qOi = void 0;
        this.lG = void 0;
        this.hny = InputEnums_1.EInputAction.None
    }
    GetLayerType()
    {
        return 5
    }
    lny(t)
    {
        return t !== InputEnums_1.EInputAction.None && this.sny?.() === t
    }
    HandlePress(t, n)
    {
        if (this.lny(t)) return this.hny = t;
        this.qOi?.();
        InteractionInputLayer.GetSwallowCommand()
    }
    HandleRelease(t, n)
    {
        if (this.hny !== InputEnums_1.EInputAction.None && t === this.hny) return this.hny = InputEnums_1.EInputAction.None;
        this.lG?.();
        InteractionInputLayer.GetSwallowCommand()
    }
    HandleHold(t, n)
    {
        if (this.hny !== InputEnums_1.EInputAction.None && t === this.hny) return InteractionInputLayer.GetSwallowCommand()
    }
}
exports.InteractionInputLayer = InteractionInputLayer;
//# sourceMappingURL=InteractionInputLayer.js.map
