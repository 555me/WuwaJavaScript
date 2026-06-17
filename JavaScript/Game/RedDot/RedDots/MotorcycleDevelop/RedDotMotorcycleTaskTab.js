"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotMotorcycleTaskTab = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotMotorcycleTaskTab extends RedDotBase_1.RedDotBase {
    IsMultiple() {
        return !0
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.MotorDevelopInfoUpdate, EventDefine_1.EEventName
            .MotorDevelopTaskUpdate]
    }
    OnCheck() {
        return ModelManager_1.ModelManager.MotorcycleDevelopModel.RedDotCanGetAnyTaskReward()
    }
}
exports.RedDotMotorcycleTaskTab = RedDotMotorcycleTaskTab;
//# sourceMappingURL=RedDotMotorcycleTaskTab.js.map
