"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotMotorcycleDiyDecorationPartTab = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotMotorcycleDiyDecorationPartTab extends RedDotBase_1.RedDotBase {
    IsMultiple() {
        return !0
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.MotorDiyInfoUpdate, EventDefine_1.EEventName.MotorDiyInfoRedDotUpdate]
    }
    OnCheck(e) {
        return !ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotIsPreview(3, e) && ModelManager_1
            .ModelManager.MotorcycleDiyModel.RedDotHasNewDecorationByPart(e)
    }
}
exports.RedDotMotorcycleDiyDecorationPartTab = RedDotMotorcycleDiyDecorationPartTab;
//# sourceMappingURL=RedDotMotorcycleDiyDecorationPartTab.js.map
