"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotMotorcycleTreeTypeTechTabNew = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotMotorcycleTreeTypeTechTabNew extends RedDotBase_1.RedDotBase {
    IsMultiple() {
        return !0
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.MotorDevelopInfoUpdate, EventDefine_1.EEventName
            .MotorDevelopTechTreeUpdate, EventDefine_1.EEventName.MotorDevelopTreeTypeRedDotUpdate
        ]
    }
    OnCheck(e) {
        return ModelManager_1.ModelManager.MotorcycleDevelopModel.RedDotHasNewTechTree(e)
    }
}
exports.RedDotMotorcycleTreeTypeTechTabNew = RedDotMotorcycleTreeTypeTechTabNew;
//# sourceMappingURL=RedDotMotorcycleTreeTypeTechTabNew.js.map
