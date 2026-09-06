"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FlowActionGiantTriggerResponse = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
FlowActionBase_1 = require("./FlowActionBase");
class FlowActionGiantTriggerResponse extends FlowActionBase_1.FlowActionBase
{
    OnExecute()
    {
        var e = this.ActionInfo.Params;
        e ? (e = e.ResponseFunctions ?? [], ControllerHolder_1.ControllerHolder.GiantController.TriggerResponseFunctions(e); this.FinishExecute(!0)) : this.FinishExecute(!1)
    }
    OnBackgroundExecute()
    {
        var e = this.ActionInfo.Params;
        e && ControllerHolder_1.ControllerHolder.GiantController.TriggerResponseFunctions(e.ResponseFunctions ?? []);
        this.FinishExecute(!0)
    }
}
exports.FlowActionGiantTriggerResponse = FlowActionGiantTriggerResponse;
//# sourceMappingURL=FlowActionGiantTriggerResponse.js.map
