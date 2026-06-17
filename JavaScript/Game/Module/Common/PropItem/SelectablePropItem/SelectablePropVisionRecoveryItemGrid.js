"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SelectablePropVisionRecoveryItemGrid = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    CalabashDefine_1 = require("../../../Calabash/CalabashDefine"),
    SelectablePropMediumItemGrid_1 = require("./SelectablePropMediumItemGrid");
class SelectablePropVisionRecoveryItemGrid extends SelectablePropMediumItemGrid_1.SelectablePropMediumItemGrid {
    RefreshUi(e) {
        this.SelectablePropData = e;
        var a, i = ModelManager_1.ModelManager.InventoryModel,
            r = e.IncId,
            t = e.ItemId,
            o = e.ItemDataType,
            s = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t);
        let n = void 0;
        (n = 0 < r ? i.GetAttributeItemData(r) : i.GetCommonItemData(t)) && (i = this.SelectablePropData
            .SelectedCount, a = this.SelectablePropData.Count, e = {
                Type: 4,
                Data: e,
                ItemConfigId: t,
                StarLevel: s.QualityId,
                ReduceButtonInfo: {
                    IsVisible: 0 < i,
                    LongPressConfigId: 1
                }
            }, 3 === o ? (s = (t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(r))
                .GetPhantomLevel(), o = t.GetExp(), e.ItemConfigId = t.GetConfigId(!0), e.QualityId = t
                .GetQuality(), e.Level = t.GetCost(), e.IsLevelTextUseChangeColor = !0, e.BottomTextId =
                "VisionLevel", e.IsDisable = 1 < s || 0 < o || this.SelectablePropData.OnlyGold && t
                .GetQuality() < CalabashDefine_1.VISION_GOLD_QUALITY, e.BottomTextParameter = [t
                    .GetPhantomLevel()
                ], e.VisionFetterGroupId = t.GetFetterGroupId(), e.IsOmitBottomText = !0, e.IsLockVisible = t
                .GetIsLock(), e.IsDeprecate = t.GetIsDeprecated()) : 0 < i ? (e.BottomTextId =
                "Text_ItemEnoughText_Text", e.BottomTextParameter = [i, a]) : e.BottomText = a.toString(), this
            .Apply(e))
    }
}
exports.SelectablePropVisionRecoveryItemGrid = SelectablePropVisionRecoveryItemGrid;
//# sourceMappingURL=SelectablePropVisionRecoveryItemGrid.js.map
