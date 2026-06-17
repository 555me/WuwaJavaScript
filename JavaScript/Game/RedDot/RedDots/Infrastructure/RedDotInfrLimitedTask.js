"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotInfrLimitedTask = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotInfrLimitedTask extends RedDotBase_1.RedDotBase {
    OnGetParentName() {
        return "Infrastructure"
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.InfrastructureActivityTaskDataUpdate]
    }
    OnCheck() {
        return ModelManager_1.ModelManager.InfrastructureModel.GetActivityData()
            ?.GetLimitedTaskReadDot() ?? !1
    }
}
exports.RedDotInfrLimitedTask = RedDotInfrLimitedTask;
//# sourceMappingURL=RedDotInfrLimitedTask.js.map
