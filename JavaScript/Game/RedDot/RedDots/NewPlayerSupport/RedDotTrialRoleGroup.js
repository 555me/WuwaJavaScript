"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotTrialRoleGroup = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RoleUtils_1 = require("../../../Module/RoleUi/RoleUtils"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotTrialRoleGroup extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnGroupTrialRoleRedDotUpdate, EventDefine_1.EEventName
            .CurWorldLevelChange, EventDefine_1.EEventName.OnGroupTrialRoleChanged
        ]
    }
    IsAllEventParamAsUId() {
        return !1
    }
    IsMultiple() {
        return !0
    }
    OnCheck(e) {
        var r;
        return !(!e || !RoleUtils_1.RoleUtils.IsTrialRole(e)) && (r = ModelManager_1.ModelManager.TrialRoleModel
            .GetTrialRoleUnlockRedDotById(e), e = ModelManager_1.ModelManager.TrialRoleModel
            .GetUpgradeRedDotById(e), r || e)
    }
}
exports.RedDotTrialRoleGroup = RedDotTrialRoleGroup;
//# sourceMappingURL=RedDotTrialRoleGroup.js.map
