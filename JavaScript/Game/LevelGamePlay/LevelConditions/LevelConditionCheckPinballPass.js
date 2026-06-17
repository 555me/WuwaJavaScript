"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckPinballPass = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckPinballPass extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, o) {
        var l, n;
        return e.LimitParams ? (n = e.LimitParams.get("LevelId")) ? (l = parseInt(n)) <= 0 ? (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("LevelCondition", 95, "[Pinball] 检测返回false：LevelId非法", [
                    "ConditionId", e.Id
                ], ["LevelIdParam", n], ["ParsedLevelId", l]), !1) : ModelManager_1.ModelManager.PinballModel ?
            (n = ModelManager_1.ModelManager.PinballModel.ActivityData.IsLevelPassed(l), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("LevelCondition", 95, "[Pinball] 检测返回", ["ConditionId", e.Id], [
                    "LevelId", l
                ], ["Result", n]), n) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 95,
                "[Pinball] 检测返回false：PinballModel不存在", ["ConditionId", e.Id], ["LevelId", l]), !1) : (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("LevelCondition", 95, "[Pinball] 检测返回false：缺少LevelId", [
                    "ConditionId", e.Id
                ]), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 95,
                "[Pinball] 检测返回false：LimitParams为空", ["ConditionId", e.Id]), !1)
    }
}
exports.LevelConditionCheckPinballPass = LevelConditionCheckPinballPass;
//# sourceMappingURL=LevelConditionCheckPinballPass.js.map
