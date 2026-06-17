"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckPopIsTargetOrEmpty = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    UiLayerType_1 = require("../../Ui/Define/UiLayerType"),
    UiModel_1 = require("../../Ui/UiModel"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckPopIsTargetOrEmpty extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, o) {
        var i = e.LimitParams.get("UIName"),
            r = UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Pop),
            t = r?.Info?.Name;
        if (!i) {
            const n = !r;
            return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 95, "[Pop检查] 参数为空，检查Pop层是否无View", [
                "ConditionId", e.Id
            ], ["TopViewName", t ?? "None"], ["Result", n]), n
        }
        const n = t === i;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 95, "[Pop检查] 检查Pop层栈顶是否为目标View", [
            "ConditionId", e.Id
        ], ["TargetUIName", i], ["TopViewName", t ?? "None"], ["Result", n]), n
    }
}
exports.LevelConditionCheckPopIsTargetOrEmpty = LevelConditionCheckPopIsTargetOrEmpty;
//# sourceMappingURL=LevelConditionCheckPopIsTargetOrEmpty.js.map
