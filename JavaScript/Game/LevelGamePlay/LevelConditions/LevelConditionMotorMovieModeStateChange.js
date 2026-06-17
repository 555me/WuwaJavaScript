"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionMotorMovieModeStateChange = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionMotorMovieModeStateChange extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, o, ...t) {
        var r = e?.LimitParams?.get("State");
        return r ? ([t] = t, (t ? 1 : 0) === Number(r)) : (Log_1.Log.CheckError() && Log_1.Log.Error(
            "LevelCondition", 95, "条件：检查摩托车状态 需要配置状态作为参数", ["condition id", e?.Id]), !1)
    }
}
exports.LevelConditionMotorMovieModeStateChange = LevelConditionMotorMovieModeStateChange;
//# sourceMappingURL=LevelConditionMotorMovieModeStateChange.js.map
