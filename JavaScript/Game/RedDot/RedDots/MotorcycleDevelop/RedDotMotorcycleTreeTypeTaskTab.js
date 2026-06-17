"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotMotorcycleTreeTypeTaskTab = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotMotorcycleTreeTypeTaskTab extends RedDotBase_1.RedDotBase {
    IsMultiple() {
        return !0
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.MotorDevelopInfoUpdate, EventDefine_1.EEventName
            .MotorDevelopTaskUpdate]
    }
    OnCheck(e) {
        return ModelManager_1.ModelManager.MotorcycleDevelopModel.RedDotCanGetTaskReward(e)
    }
}
exports.RedDotMotorcycleTreeTypeTaskTab = RedDotMotorcycleTreeTypeTaskTab;
//# sourceMappingURL=RedDotMotorcycleTreeTypeTaskTab.js.map
