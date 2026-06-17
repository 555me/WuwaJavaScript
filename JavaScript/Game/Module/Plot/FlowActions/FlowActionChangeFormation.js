"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlowActionChangeFormation = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
FlowActionServerAction_1 = require("./FlowActionServerAction");
class FlowActionChangeFormation extends FlowActionServerAction_1.FlowActionServerAction
{

    OnExecute()
    {

        ModelManager_1.ModelManager.PlotModel.IsInSequencePlot() && ModelManager_1.ModelManager.SequenceModel.IsPlaying ? (ControllerHolder_1.ControllerHolder.PlotController.ChangeFormation(); this.RequestServerAction(!1)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "禁止在非Seq剧情中使用切编队");
        this.FinishExecute(!0)
    }
    OnBackgroundExecute()
    {

        this.FinishExecute(!0)
    }
}
exports.FlowActionChangeFormation = FlowActionChangeFormation;
//# sourceMappingURL=FlowActionChangeFormation.js.map
