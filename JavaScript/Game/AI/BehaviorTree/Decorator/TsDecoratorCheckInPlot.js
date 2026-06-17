"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const UE = require("ue");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
class TsDecoratorCheckInPlot extends UE.BTDecorator_BlueprintBase
{

    constructor()
    {

        super(...arguments);
        this.PlotName = ""
    }
    Constructor()
    {}
    PerformConditionCheckAI(r, e)
    {

        var o;
        t = (this.PlotName ?? "").trim();
        return !t || !!(o = ControllerHolder_1.ControllerHolder.FlowController?.GetFlowName()) && o === t
    }
}
exports.default = TsDecoratorCheckInPlot;
//# sourceMappingURL=TsDecoratorCheckInPlot.js.map
