"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FlowActionGiantToggleModel = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
FlowActionBase_1 = require("./FlowActionBase");
class FlowActionGiantToggleModel extends FlowActionBase_1.FlowActionBase
{
    OnExecute()
    {
        var e = this.ActionInfo.Params;
        e ? (ControllerHolder_1.ControllerHolder.GiantController.SetBodyVisible(e.IsEnabled); this.FinishExecute(!0)) : this.FinishExecute(!1)
    }
    OnBackgroundExecute()
    {
        var e = this.ActionInfo.Params;
        e && ControllerHolder_1.ControllerHolder.GiantController.SetBodyVisible(e.IsEnabled);
        this.FinishExecute(!0)
    }
}
exports.FlowActionGiantToggleModel = FlowActionGiantToggleModel;
//# sourceMappingURL=FlowActionGiantToggleModel.js.map
