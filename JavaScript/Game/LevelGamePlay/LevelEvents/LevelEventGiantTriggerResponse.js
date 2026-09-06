"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventGiantTriggerResponse = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventGiantTriggerResponse extends LevelGeneralBase_1.LevelEventBase
{
    ExecuteNew(e, r)
    {
        e ? (e = e.ResponseFunctions ?? []; this.IsAsync ? (ControllerHolder_1.ControllerHolder.GiantController.TriggerResponseFunctions(e); this.FinishExecute(!0)) : ControllerHolder_1.ControllerHolder.GiantController.TriggerResponseFunctions(e).then(() =>
        {
            this.FinishExecute(!0)
        }).catch(() =>
        {
            this.FinishExecute(!1)
        })) : this.FinishExecute(!1)
    }
}
exports.LevelEventGiantTriggerResponse = LevelEventGiantTriggerResponse;
//# sourceMappingURL=LevelEventGiantTriggerResponse.js.map
