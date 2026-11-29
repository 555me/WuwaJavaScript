"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BubbleBarrierInputLayer = void 0;
const InputEnums_1 = require("../../Input/InputEnums");
InputLayer_1 = require("../../Input/InputLayer");
class BubbleBarrierInputLayer extends InputLayer_1.InputLayer
{
    constructor()
    {
        super(...arguments);
        this.frS = void 0
    }
    Init(e)
    {
        this.frS = e
    }
    Clear()
    {
        this.frS = void 0
    }
    GetLayerType()
    {
        return 98
    }
    HandlePress(e, r)
    {
        if (e === InputEnums_1.EInputAction.攻击) return this.frS?.(), InputLayer_1.InputLayer.GetSwallowCommand()
    }
    HandleRelease(e, r)
    {
        if (e === InputEnums_1.EInputAction.攻击) return InputLayer_1.InputLayer.GetSwallowCommand()
    }
    HandleHold(e, r)
    {
        if (e === InputEnums_1.EInputAction.攻击) return InputLayer_1.InputLayer.GetSwallowCommand()
    }
}
exports.BubbleBarrierInputLayer = BubbleBarrierInputLayer;
//# sourceMappingURL=BubbleBarrierInputLayer.js.map
