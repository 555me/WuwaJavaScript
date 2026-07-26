"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckTrialRole = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckTrialRole extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, r)
    {
        return ControllerHolder_1.ControllerHolder.RoleController.IsInRoleTrial()
    }
}
exports.LevelConditionCheckTrialRole = LevelConditionCheckTrialRole;
//# sourceMappingURL=LevelConditionCheckTrialRole.js.map
