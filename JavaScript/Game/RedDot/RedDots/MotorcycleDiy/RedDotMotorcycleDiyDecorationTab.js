"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotMotorcycleDiyDecorationTab = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotMotorcycleDiyDecorationTab extends RedDotBase_1.RedDotBase {
    IsMultiple() {
        return !0
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.MotorDiyInfoUpdate, EventDefine_1.EEventName.MotorDiyInfoRedDotUpdate]
    }
    OnCheck() {
        return !ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotIsPreviewInAnyPart(3) && ModelManager_1
            .ModelManager.MotorcycleDiyModel.RedDotHasNewDecorationByAnyPart()
    }
}
exports.RedDotMotorcycleDiyDecorationTab = RedDotMotorcycleDiyDecorationTab;
//# sourceMappingURL=RedDotMotorcycleDiyDecorationTab.js.map
