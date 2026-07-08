"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckIsInMotorcycleAutoPilot = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckIsInMotorcycleAutoPilot extends LevelGeneralBase_1.LevelConditionBase
{
    CheckNew(e, o, r)
    {
        var l;
        return !!e && (l = ModelManager_1.ModelManager.AutoPilotModel?.GetIsInAutoPilot() ?? !1; e.IsInMotorcycleCruise === l)
    }
}
exports.LevelConditionCheckIsInMotorcycleAutoPilot = LevelConditionCheckIsInMotorcycleAutoPilot;
//# sourceMappingURL=LevelConditionCheckIsInMotorcycleAutoPilot.js.map
