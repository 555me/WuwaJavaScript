"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CalabashSkinGridItem = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LoopScrollSmallItemGrid_1 = require("../../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class CalabashSkinGridItem extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid {
    OnSelected(e) {
        e && this.SetSelected(!0, !0);
        e = this.Data;
        e.IsNew && (ModelManager_1.ModelManager.CalabashSkinModel.RemoveCalabashSkinRedDot(e.SkinId), this
            .SetNewFlagVisible(!1))
    }
    OnDeselected(e) {
        this.SetSelected(!1, !0)
    }
    OnRefresh(e, i, a) {
        var t = {
            Type: 4,
            Data: this.Data = e,
            IconPath: e.IsEmptyData ? ConfigManager_1.ConfigManager.SkinConfig
                .GetDefaultCalabashSkinIconPath() : void 0,
            ItemConfigId: e.IsEmptyData ? void 0 : e.SkinId,
            IsNewVisible: e.IsNew,
            QualityId: e.IsEmptyData ? 5 : void 0
        };
        this.Apply(t), this.SetSelected(i), this.SetLockBlackVisible(e.GetIsLock()), this.RefreshVisible(), e
            .IsEmptyData && (this.SetSkinQualityByParameters(t), this.RefreshSkinByDefault(t.QualityId, 18))
    }
    RefreshVisible() {
        var e = this.Data;
        this.SetSelectVisible(e.IsCurrentEquipSkinId())
    }
}
exports.CalabashSkinGridItem = CalabashSkinGridItem;
//# sourceMappingURL=CalabashSkinGridItem.js.map
