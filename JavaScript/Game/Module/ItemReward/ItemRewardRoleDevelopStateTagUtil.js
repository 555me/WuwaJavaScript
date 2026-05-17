"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ItemRewardRoleDevelopStateTagUtil = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager");
class ItemRewardRoleDevelopStateTagUtil {
    static Q8p(e) {
        return ModelManager_1.ModelManager.RoleDevelopModel?.GetDevelopUpgradeState?.(e)
    }
    static X8p(e) {
        var a = ModelManager_1.ModelManager.RoleDevelopModel,
            t = ConfigManager_1.ConfigManager.RoleDevConfig;
        if (a && t && a.DevTargetRoleId) {
            e = e.ConfigId;
            if (a.IsDevelopRoleNeedItem(e)) return 1 === (t = t.GetItemJumpGroupConfig(e)?.ItemType) || 2 === t ? ItemRewardRoleDevelopStateTagUtil.Q8p(e) : (t = a.GetDevelopRoleNeedItemCount(e)) <= 0 ? void 0 : t <= ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) ? 3 : a.IsDevelopRoleNeedItemCanBeSupplemented(e) ? 2 : 1
        }
    }
    static FillRewardRoleDevelopStateTagType(e) {
        var a = ModelManager_1.ModelManager.RoleDevelopModel;
        if (a && a.DevTargetRoleId)
            for (const t of e) t.SetRoleDevelopStateTagType(ItemRewardRoleDevelopStateTagUtil.X8p(t))
    }
}
exports.ItemRewardRoleDevelopStateTagUtil = ItemRewardRoleDevelopStateTagUtil;
//# sourceMappingURL=ItemRewardRoleDevelopStateTagUtil.js.map