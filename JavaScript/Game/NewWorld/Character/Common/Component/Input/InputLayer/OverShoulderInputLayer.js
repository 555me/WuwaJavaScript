"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OverShoulderInputLayer = void 0;
const InputEnums_1 = require("../../../../../../Input/InputEnums");
InputLayer_1 = require("../../../../../../Input/InputLayer");
class OverShoulderInputLayer extends InputLayer_1.InputLayer
{

    constructor()
    {

        super(...arguments);
        this.InputComp = void 0
    }
    Init(e)
    {

        this.InputComp = e.GetComponent(69)
    }
    Clear()
    {

        this.InputComp = void 0
    }
    GetLayerType()
    {

        return 11
    }
    HandlePress(e, r)
    {

        if (e === InputEnums_1.EInputAction.闪避) return this.InputComp?.TrySwitchOverShoulderSprintMode();
        OverShoulderInputLayer.GetSwallowCommand()
    }
    HandleHold(e, r)
    {

        if (e === InputEnums_1.EInputAction.闪避) return OverShoulderInputLayer.GetSwallowCommand()
    }
    HandleRelease(e, r)
    {

        if (e === InputEnums_1.EInputAction.闪避) return OverShoulderInputLayer.GetSwallowCommand()
    }
}
exports.OverShoulderInputLayer = OverShoulderInputLayer;
//# sourceMappingURL=OverShoulderInputLayer.js.map
