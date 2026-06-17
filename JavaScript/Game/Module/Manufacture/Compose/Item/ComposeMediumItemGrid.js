"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ComposeMediumItemGrid = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    ComposeController_1 = require("../ComposeController");
class ComposeMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    OnSelected(e) {
        this.SetSelected(!0)
    }
    OnDeselected(e) {
        this.SetSelected(!1)
    }
    sov(e) {
        var o = e.ConfigId;
        let r = 0,
            a = !0;
        switch (e.MainType) {
            case 1:
                var t = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaById(e.ConfigId),
                    t = (r = t?.ItemId ?? 0, e);
                35 !== t.SubType && (a = ComposeController_1.ComposeController.CheckCanReagentProduction(o));
                break;
            case 2:
                t = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaById(e.ConfigId);
                r = t?.ItemId ?? 0, a = ComposeController_1.ComposeController.CheckCanStructure(o);
                break;
            case 3:
                t = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaById(e.ConfigId);
                r = t?.ItemId ?? 0, a = 0 !== ModelManager_1.ModelManager.ComposeModel.GetPurificationDataById(
                        o)
                    .IsUnlock && ComposeController_1.ComposeController.CheckCanPurification(o);
                break;
            case 5:
                t = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaById(e.ConfigId);
                r = t?.ItemId ?? 0, a = 0 !== ModelManager_1.ModelManager.ComposeModel.GetCollectDataById(o)
                    .IsUnlock && ComposeController_1.ComposeController.CheckCanCollect(o);
                break;
            case 4:
                r = e.ConfigId, a = 0 !== ModelManager_1.ModelManager.ComposeModel.GetExchangeDataById(o)
                    .IsUnlock && ComposeController_1.ComposeController.CheckCanExchange(o)
        }
        return {
            ItemConfigId: r,
            IsEnable: a
        }
    }
    OnRefresh(e, o, r) {
        var a, t, i = 0 < e.IsUnlock,
            {
                ItemConfigId: n,
                IsEnable: s
            } = this.sov(e),
            l = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(n);
        l && (t = e.IsLimitForever, a = {
            IsLimitTimeItem: (a = 0 < e.TotalMakeCountInLimitTime) && t,
            IsRefreshItem: a && !t,
            BuffItem: l.ItemBuffType
        }, t = {
            Type: 4,
            Data: e,
            ItemConfigId: n,
            StarLevel: l.QualityId,
            BottomTextId: l.Name,
            IsProhibit: !i,
            IsNewVisible: e.IsNew,
            IsDisable: i && !s,
            IsOmitBottomText: !0,
            ComposeIconTag: i ? a : void 0
        }, this.Apply(t), this.SetSelected(o))
    }
}
exports.ComposeMediumItemGrid = ComposeMediumItemGrid;
//# sourceMappingURL=ComposeMediumItemGrid.js.map
