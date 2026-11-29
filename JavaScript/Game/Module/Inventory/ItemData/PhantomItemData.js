"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomItemData = void 0;
const MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
AttributeItemData_1 = require("./AttributeItemData");
class PhantomItemData extends AttributeItemData_1.AttributeItemData
{
    constructor()
    {
        super(...arguments);
        this.HHa = 0;
        this.fwM = 1;
        this.eVC = 0
    }
    SetFetterGroupId(t)
    {
        this.HHa = t
    }
    SetStackCount(t)
    {
        this.fwM = t
    }
    GetStackCount()
    {
        return this.fwM
    }
    IsStack()
    {
        return 1 < this.fwM
    }
    SetAddTime(t)
    {
        this.eVC = t
    }
    GetAddTime()
    {
        return this.eVC
    }
    GetConfig()
    {
        return ConfigManager_1.ConfigManager.InventoryConfig.GetPhantomItemConfig(this.ConfigId)
    }
    GetMainType()
    {
        return 3
    }
    GetType()
    {
        return 9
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
    GetMaxStackCount()
    {
        return 1
    }
    OnSetFunctionValue(t)
    {
        var e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(this.UniqueId);
        e && e.OnFunctionValueChange(t)
    }
    GetDefaultDownText()
    {
        var t = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById("VisionLevel");
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t) ?? ""
    }
    GetRedDotDisableRule()
    {
        return this.GetConfig().RedDotDisableRule
    }
    GetFetterGroupConfig()
    {
        var t;
        return 0 !== this.HHa ? ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(this.HHa) : void 0 !== (t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(this.UniqueId)) ? t.GetFetterGroupConfig() : void 0
    }
    GetItemViewDataInfo(t)
    {
        var e, r;
        a = this.GetConfig();
        if (a) return e = ModelManager_1.ModelManager.InventoryModel;
        r = this.GetUniqueId(),
        {
            ConfigId: a.ItemId,
            Count: 1,
            QualityId: a.QualityId,
            IsLock: this.GetIsLock(),
            IsDeprecate: this.GetIsDeprecated(),
            IsNewItem: e.IsNewAttributeItem(r),
            ItemDataType: this.ItemDataType,
            ItemDataBase: this,
            HasRedDot: e.IsAttributeItemHasRedDot(r),
            ItemOperationMode: t,
            IsSelectOn: !1,
            SelectOnNum: 0,
            StackId: 0
        }
    }
}
exports.PhantomItemData = PhantomItemData;
//# sourceMappingURL=PhantomItemData.js.map
