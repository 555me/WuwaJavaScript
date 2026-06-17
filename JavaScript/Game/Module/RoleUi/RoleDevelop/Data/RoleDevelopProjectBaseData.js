"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevelopProjectBaseData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ItemDefines_1 = require("../../../Item/Data/ItemDefines");
RoleDevelopUtil_1 = require("../RoleDevelopUtil");
class RoleDevelopProjectBaseData
{

    constructor(e, t)
    {

        this.Id = void 0;
        this.DevelopRoleData = void 0;
        this.HandleItemJumpCallback = e =>
        {

            RoleDevelopUtil_1.RoleDevelopUtil.HandleItemJump(this.Id, e)
        };
        this.Id = e;
        this.DevelopRoleData = t
    }
    GetId()
    {

        return this.Id
    }
    GetSortedRoleExpItemList()
    {

        return ModelManager_1.ModelManager.RoleModel.GetExpItemInInventory().sort((e, t) =>
        {

            e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e.ItemId);
            t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t.ItemId);
            return (e?.QualityId ?? 0) - (t?.QualityId ?? 0)
        })
    }
    GetSortedWeaponExpItemList()
    {

        return ModelManager_1.ModelManager.WeaponModel.GetExpItemInInventory().sort((e, t) =>
        {

            e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e.ItemId);
            t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t.ItemId);
            return (e?.QualityId ?? 0) - (t?.QualityId ?? 0)
        })
    }
    IsShouldSkipItem(e)
    {

        return e === ItemDefines_1.EItemId.Gold
    }
}
exports.RoleDevelopProjectBaseData = RoleDevelopProjectBaseData;
//# sourceMappingURL=RoleDevelopProjectBaseData.js.map
