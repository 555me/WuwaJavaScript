"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventGiantToggleModel = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventGiantToggleModel extends LevelGeneralBase_1.LevelEventBase
{
    ExecuteNew(e, l)
    {
        e ? (ControllerHolder_1.ControllerHolder.GiantController.SetBodyVisible(e.IsEnabled); this.FinishExecute(!0)) : this.FinishExecute(!1)
    }
}
exports.LevelEventGiantToggleModel = LevelEventGiantToggleModel;
//# sourceMappingURL=LevelEventGiantToggleModel.js.map
