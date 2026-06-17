"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelEventStopMotorCruise = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventStopMotorCruise extends LevelGeneralBase_1.LevelEventBase
{

    ExecuteNew(e, r)
    {

        ControllerHolder_1.ControllerHolder.AutoPilotController.ExitAutoPilot("LevelEvent");
        this.FinishExecute(!0)
    }
    ExecuteInGm(e, r)
    {

        this.FinishExecute(!0)
    }
}
exports.LevelEventStopMotorCruise = LevelEventStopMotorCruise;
//# sourceMappingURL=LevelEventStopMotorCruise.js.map
