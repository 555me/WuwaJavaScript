"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ItemRewardRoleDevelopStateTagUtil = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
class ItemRewardRoleDevelopStateTagUtil
{
    static LQp(e)
    {
        return ModelManager_1.ModelManager.RoleDevelopModel?.GetExpItemRequirementState?.(e)
    }
    static Nu0(e)
    {
        switch (e)
        {
            case 0:
                return 3;
            case 1:
                return 2;
            case 2:
                return 1;
            default:
                return
        }
    }
    static wQp(e)
    {
        var a = ModelManager_1.ModelManager.RoleDevelopModel;
        t = ConfigManager_1.ConfigManager.RoleDevConfig;
        if (a && t && a.DevTargetRoleId)
        {
            e = e.ConfigId;
            if (a.IsDevelopRoleNeedItem(e))
            {
                t = t.GetItemJumpGroupConfig(e)?.ItemType;
                if (1 === t || 2 === t)
                {
                    t = ItemRewardRoleDevelopStateTagUtil.LQp(e);
                    t = ItemRewardRoleDevelopStateTagUtil.Nu0(t);
                    if (void 0 !== t) return t
                }
                t = a.GetDevelopRoleNeedItemCount(e);
                if (!(t <= 0)) return t <= ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) ? 3 : a.IsDevelopRoleNeedItemCanBeSupplemented(e) ? 2 : 1
            }
        }
    }
    static FillRewardRoleDevelopStateTagType(e)
    {
        var a = ModelManager_1.ModelManager.RoleDevelopModel;
        if (a && a.DevTargetRoleId)
            for (const r of e)
            {
                var t = ItemRewardRoleDevelopStateTagUtil.wQp(r);
                void 0 !== t && r.SetRoleDevelopStateTagType(t)
            }
    }
}
exports.ItemRewardRoleDevelopStateTagUtil = ItemRewardRoleDevelopStateTagUtil;
//# sourceMappingURL=ItemRewardRoleDevelopStateTagUtil.js.map
