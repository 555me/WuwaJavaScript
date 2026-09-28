"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SwallowInputLayer = void 0;
const InputLayer_1 = require("../../../../../../Input/InputLayer");
class SwallowInputLayer extends InputLayer_1.InputLayer
{
    GetLayerType()
    {
        return 100
    }
    HandlePress(e, r)
    {
        return InputLayer_1.InputLayer.GetSwallowCommand()
    }
    HandleRelease(e, r)
    {
        return InputLayer_1.InputLayer.GetSwallowCommand()
    }
    HandleHold(e, r)
    {
        return InputLayer_1.InputLayer.GetSwallowCommand()
    }
}
exports.SwallowInputLayer = SwallowInputLayer;
//# sourceMappingURL=SwallowInputLayer.js.map
