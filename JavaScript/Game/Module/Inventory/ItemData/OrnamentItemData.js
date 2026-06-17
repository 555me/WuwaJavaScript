"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OrnamentItemData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
ItemDataBase_1 = require("./ItemDataBase");
class OrnamentItemData extends ItemDataBase_1.ItemDataBase
{

    constructor(e, t, r)
    {

        super(e, t, r)
    }
    GetConfig()
    {

        return ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(this.ConfigId)
    }
    GetMainType()
    {

        return 7
    }
    GetType()
    {

        return 35
    }
    GetMaxStackCount()
    {

        return 1
    }
    GetQuality()
    {

        return this.GetConfig()?.QualityId
    }
    GetSortIndex()
    {

        return this.GetConfig()?.SortIndex
    }
    GetItemAccess()
    {

        return this.GetConfig()?.ItemAccess
    }
    GetUseCountLimit()
    {

        return 1
    }
    GetRedDotDisableRule()
    {

        return this.GetConfig().RedDotDisableRule
    }
    HasRedDot()
    {

        var e = this.GetConfigId();
        return ModelManager_1.ModelManager.InventoryModel.IsCommonItemHasRedDot(e)
    }
    IsValid()
    {

        return !0
    }
    GetIsShowUseButton()
    {

        return !!this.GetConfig().ShowUseButton && ModelManager_1.ModelManager.RoleOrnamentModel.IsOwnOrnament(this.ConfigId)
    }
    OnIsShowInInventory()
    {

        return !0
    }
    GetItemViewDataInfo(e)
    {

        var t, r;
        a = this.GetConfig();
        if (a) return t = ModelManager_1.ModelManager.InventoryModel;
        r = this.GetUniqueId(),
        {

            ConfigId: a.Id,
            Count: 1,
            QualityId: a.QualityId,
            IsLock: this.GetIsLock(),
            IsDeprecate: this.GetIsDeprecated(),
            IsNewItem: t.IsNewAttributeItem(r),
            ItemDataType: this.ItemDataType,
            ItemDataBase: this,
            HasRedDot: t.IsCommonItemHasRedDot(r),
            ItemOperationMode: e,
            IsSelectOn: !1,
            SelectOnNum: 0,
            StackId: 0
        }
    }
}
exports.OrnamentItemData = OrnamentItemData;
//# sourceMappingURL=OrnamentItemData.js.map
