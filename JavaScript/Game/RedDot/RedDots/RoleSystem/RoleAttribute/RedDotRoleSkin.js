"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotRoleSkin = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../../RedDotBase");
class RedDotRoleSkin extends RedDotBase_1.RedDotBase {
    IsMultiple() {
        return !0
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.RoleSkinRedDotRefresh, EventDefine_1.EEventName
            .RoleOrnamentRedDotRefresh
        ]
    }
    OnCheck(e) {
        return ModelManager_1.ModelManager.RoleSkinModel.HasRoleSkinRedDotByRoleId(e) || ModelManager_1
            .ModelManager.FlySkinModel.CheckFlySkinHasRedDot() || ModelManager_1.ModelManager.CalabashSkinModel
            .CheckCalabashSkinHasRedDotByRoleId(e) || ModelManager_1.ModelManager.RoleOrnamentModel
            .CheckNewlyAddedOrnamentHasRedDotByRoleId(e) || ModelManager_1.ModelManager.RoleOrnamentModel
            .CheckNewlyAcquiredOrnamentHasRedDotByRoleId(e)
    }
}
exports.RedDotRoleSkin = RedDotRoleSkin;
//# sourceMappingURL=RedDotRoleSkin.js.map
