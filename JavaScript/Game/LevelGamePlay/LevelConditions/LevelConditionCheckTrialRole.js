"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckTrialRole = void 0;
const Log_1 = require("../../../Core/Common/Log");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
RoleUtils_1 = require("../../Module/RoleUi/RoleUtils");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckTrialRole extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, o)
    {
        if (ControllerHolder_1.ControllerHolder.RoleController.IsInRoleTrial())
            for (const r of ModelManager_1.ModelManager.RoleModel.RoleTrialIdList)
                if (1 === RoleUtils_1.RoleUtils.GetTrialRoleType(r)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 88, "[CheckTrialRole]条件满足: 处于常规试用态", ["条件Id", e.Id], ["试用角色Id", r]), !0;
        return !1
    }
}
exports.LevelConditionCheckTrialRole = LevelConditionCheckTrialRole;
//# sourceMappingURL=LevelConditionCheckTrialRole.js.map
