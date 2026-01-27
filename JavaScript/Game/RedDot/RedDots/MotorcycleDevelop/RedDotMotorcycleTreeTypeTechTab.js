"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotMotorcycleTreeTypeTechTab = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotMotorcycleTreeTypeTechTab extends RedDotBase_1.RedDotBase {
    IsMultiple() {
        return !0
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.MotorDevelopInfoUpdate, EventDefine_1.EEventName.MotorDevelopTechTreeUpdate, EventDefine_1.EEventName.MotorDevelopTaskUpdate, EventDefine_1.EEventName.MotorDevelopTreeTypeRedDotUpdate]
    }
    OnCheck(e) {
        var t = ModelManager_1.ModelManager.MotorcycleDevelopModel.RedDotHasNewTechTree(e),
            e = ModelManager_1.ModelManager.MotorcycleDevelopModel.RedDotHasUpgradableTechNode(e);
        return t || e
    }
}
exports.RedDotMotorcycleTreeTypeTechTab = RedDotMotorcycleTreeTypeTechTab;
//# sourceMappingURL=RedDotMotorcycleTreeTypeTechTab.js.map