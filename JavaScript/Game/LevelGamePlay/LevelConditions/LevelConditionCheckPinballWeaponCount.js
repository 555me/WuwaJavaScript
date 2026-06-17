"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckPinballWeaponCount = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckPinballWeaponCount extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, o) {
        var n, l, a;
        return e.LimitParams ? (l = e.LimitParams.get("Count")) ? (n = parseInt(l)) < 0 ? (Log_1.Log
        .CheckDebug() && Log_1.Log.Debug("LevelCondition", 95, "[Pinball] 武器数量检测返回false：Count非法", [
            "ConditionId", e.Id
        ], ["CountParam", l], ["ParsedCount", n]), !1) : ModelManager_1.ModelManager.PinballModel ? (a = (
                l = ModelManager_1.ModelManager.PinballModel.GetAllWeaponDataList())
            .length >= n, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 95,
                "[Pinball] 武器数量检测返回", ["ConditionId", e.Id], ["WeaponCount", l.length], ["CheckCount", n], [
                    "Result", a
                ]), a) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 95,
            "[Pinball] 武器数量检测返回false：PinballModel不存在", ["ConditionId", e.Id], ["CheckCount", n]), !1) : (
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 95,
                "[Pinball] 武器数量检测返回false：缺少Count参数", ["ConditionId", e.Id]), !1) : (Log_1.Log
        .CheckDebug() && Log_1.Log.Debug("LevelCondition", 95, "[Pinball] 武器数量检测返回false：LimitParams为空", [
                "ConditionId", e.Id
            ]), !1)
    }
}
exports.LevelConditionCheckPinballWeaponCount = LevelConditionCheckPinballWeaponCount;
//# sourceMappingURL=LevelConditionCheckPinballWeaponCount.js.map
