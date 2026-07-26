"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckOperationRestrict = void 0;
const LevelEventLockInputState_1 = require("../LevelEventLockInputState");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckOperationRestrict extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, t)
    {
        return LevelEventLockInputState_1.LevelEventLockInputState.IsLockInput()
    }
}
exports.LevelConditionCheckOperationRestrict = LevelConditionCheckOperationRestrict;
//# sourceMappingURL=LevelConditionCheckOperationRestrict.js.map
