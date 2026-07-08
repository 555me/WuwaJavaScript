"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventSetSeasonState = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSetSeasonState extends LevelGeneralBase_1.LevelEventBase
{
    ExecuteNew(e, t)
    {
        e ? ControllerHolder_1.ControllerHolder.SeasonController.ApplyConfig(e.VolumeId, e.Config; e =>
        {
            this.FinishExecute(e)
        }) : this.FinishExecute(!1)
    }
}
exports.LevelEventSetSeasonState = LevelEventSetSeasonState;
//# sourceMappingURL=LevelEventSetSeasonState.js.map
