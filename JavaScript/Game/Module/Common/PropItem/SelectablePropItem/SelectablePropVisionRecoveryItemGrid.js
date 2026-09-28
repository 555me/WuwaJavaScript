"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SelectablePropVisionRecoveryItemGrid = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
CalabashDefine_1 = require("../../../Calabash/CalabashDefine");
PhantomItemData_1 = require("../../../Inventory/ItemData/PhantomItemData");
PhantomStackUtil_1 = require("../../../Inventory/PhantomStackUtil");
SelectablePropMediumItemGrid_1 = require("./SelectablePropMediumItemGrid");
class SelectablePropVisionRecoveryItemGrid extends SelectablePropMediumItemGrid_1.SelectablePropMediumItemGrid
{
    RefreshCostCount()
    {
        this.SelectablePropData && this.RefreshUi(this.SelectablePropData)
    }
    RefreshUi(e)
    {
        this.SelectablePropData = e;
        var t;
        a = ModelManager_1.ModelManager.InventoryModel;
        i = e.IncId;
        o = e.ItemId;
        r = e.ItemDataType;
        n = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(o);
        let s = void 0;
        (s = 0 < i ? a.GetAttributeItemData(i) : a.GetCommonItemData(o)) && (a = this.SelectablePropData.SelectedCount; t = this.SelectablePropData.Count; e = {
            Type: 4,
            Data: e,
            ItemConfigId: o,
            StarLevel: n.QualityId,
            ReduceButtonInfo:
            {
                IsVisible: 0 < a,
                LongPressConfigId: 1
            }
        }; 3 === r ? (n = (o = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(i)).GetPhantomLevel(); r = o.GetExp(); e.ItemConfigId = o.GetConfigId(!0); e.QualityId = o.GetQuality(); e.Level = o.GetCost(); e.IsLevelTextUseChangeColor = !0; e.BottomTextId = "VisionLevel"; e.IsDisable = 1 < n || 0 < r || this.SelectablePropData.OnlyGold && o.GetQuality() < CalabashDefine_1.VISION_GOLD_QUALITY; e.BottomTextParameter = [o.GetPhantomLevel()]; e.VisionFetterGroupId = o.GetFetterGroupId(); e.IsOmitBottomText = !0; e.IsLockVisible = o.GetIsLock(); e.IsDeprecate = o.GetIsDeprecated(), s instanceof PhantomItemData_1.PhantomItemData && (e.StackDisplayInfo = {
            StackCount: s.GetStackCount(),
            SelectedCount: a,
            AlwaysShowSelected: !1,
            CanStack: PhantomStackUtil_1.PhantomStackUtil.CanStackWithSameSpec(o)
        })) : 0 < a ? (e.BottomTextId = "Text_ItemEnoughText_Text"; e.BottomTextParameter = [a, t]) : e.BottomText = t.toString(); this.Apply(e))
    }
}
exports.SelectablePropVisionRecoveryItemGrid = SelectablePropVisionRecoveryItemGrid;
//# sourceMappingURL=SelectablePropVisionRecoveryItemGrid.js.map
