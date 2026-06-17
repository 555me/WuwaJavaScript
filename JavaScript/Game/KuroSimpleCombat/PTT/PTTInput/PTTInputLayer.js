"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PotatoInputLayer = void 0;
const InputLayer_1 = require("../../../Input/InputLayer");
class PotatoInputLayer extends InputLayer_1.InputLayer
{

    GetLayerType()
    {

        return 12
    }
    HandlePress(e, t)
    {

        return PotatoInputLayer.GetSwallowCommand()
    }
    HandleRelease(e, t)
    {

        return PotatoInputLayer.GetSwallowCommand()
    }
    HandleHold(e, t)
    {

        return PotatoInputLayer.GetSwallowCommand()
    }
}
exports.PotatoInputLayer = PotatoInputLayer;
//# sourceMappingURL=PTTInputLayer.js.map
