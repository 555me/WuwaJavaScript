"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotRoleOrnamentTab = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../../RedDotBase");
class RedDotRoleOrnamentTab extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.RoleOrnamentRedDotRefresh]
    }
    OnCheck(e) {
        return ModelManager_1.ModelManager.RoleOrnamentModel.CheckNewlyAddedOrnamentHasRedDotByRoleId(e) ||
            ModelManager_1.ModelManager.RoleOrnamentModel.CheckNewlyAcquiredOrnamentHasRedDotByRoleId(e)
    }
}
exports.RedDotRoleOrnamentTab = RedDotRoleOrnamentTab;
//# sourceMappingURL=RedDotRoleOrnamentTab.js.map
