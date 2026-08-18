"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckOperationRestrict = void 0;
const Log_1 = require("../../../Core/Common/Log");
LevelEventLockInputState_1 = require("../LevelEventLockInputState");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckOperationRestrict extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, t)
    {
        var o = LevelEventLockInputState_1.LevelEventLockInputState.IsLockInput();
        return o && Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 88, "[CheckOperationRestrict]条件满足: 输入锁定中", ["条件Id", e.Id]), o
    }
}
exports.LevelConditionCheckOperationRestrict = LevelConditionCheckOperationRestrict;
//# sourceMappingURL=LevelConditionCheckOperationRestrict.js.map
