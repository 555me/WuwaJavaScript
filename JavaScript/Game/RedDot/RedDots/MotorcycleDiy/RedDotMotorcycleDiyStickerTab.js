"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotMotorcycleDiyStickerTab = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotMotorcycleDiyStickerTab extends RedDotBase_1.RedDotBase {
    IsMultiple() {
        return !0
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.MotorDiyInfoUpdate, EventDefine_1.EEventName.MotorDiyInfoRedDotUpdate]
    }
    OnCheck() {
        return !ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotIsPreviewInAnyPart(2) && ModelManager_1
            .ModelManager.MotorcycleDiyModel.RedDotHasNewStickerByAnyPart()
    }
}
exports.RedDotMotorcycleDiyStickerTab = RedDotMotorcycleDiyStickerTab;
//# sourceMappingURL=RedDotMotorcycleDiyStickerTab.js.map
