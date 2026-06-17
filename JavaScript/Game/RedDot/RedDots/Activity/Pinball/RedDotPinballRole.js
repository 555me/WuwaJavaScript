"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotPinballRole = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../../RedDotBase");
class RedDotPinballRole extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.RefreshPinballRoleRedDot, EventDefine_1.EEventName
            .RefreshPinballWeaponRedDot
        ]
    }
    OnGetParentName() {
        return "RedDotPinballRoleFunction"
    }
    IsMultiple() {
        return !0
    }
    OnCheck(e = 0) {
        var n = ModelManager_1.ModelManager.PinballModel.ActivityData;
        return !!n && (ModelManager_1.ModelManager.PinballModel.GetRoleRedDot(n.Id, e) || ModelManager_1
            .ModelManager.PinballModel.GetWeaponRedDot(n.Id, e))
    }
}
exports.RedDotPinballRole = RedDotPinballRole;
//# sourceMappingURL=RedDotPinballRole.js.map
