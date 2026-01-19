"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteAssemblyGridItem = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../RedDot/RedDotController"),
    LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    MediumItemGridRedDotComponent_1 = require("../../Common/MediumItemGrid/MediumItemGridComponent/MediumItemGridRedDotComponent"),
    gridRedDotInfoList = [{
        Id: 1007,
        RedDotName: "RedDotPhantomInteractRouletteGrid"
    }];
class RouletteAssemblyGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.Data = void 0, this.CurrentRedDotName = void 0, this.RedDotItem = void 0, this.CurrentShowNew = !1, this.CurrentShowRedDot = !1
    }
    OnStart() {
        this.SetUseFixedAsync(!0)
    }
    OnRefresh(t, e, i) {
        var s = {
                Type: 4,
                QualityType: "MediumItemGridQualitySpritePath",
                Data: t,
                IsOmitBottomText: !1
            },
            o = (this.JLf(t.Id), 2 === t.GridType ? s.QualityId = t.QualityId : s.QualityId = 1, 0 !== t.RelativeIndex);
        switch (o && (s.SortIndex = t.RelativeIndex), t.GridType) {
            case 0:
                var r = t;
                s.SpriteIconPath = r.IconPath, s.BottomTextId = r.Name, s.IsNewVisible = r.HasNew, this.CurrentShowNew = r.HasNew;
                break;
            case 1:
                r = t;
                r.IconPath.includes("Atlas") ? s.SpriteIconPath = r.IconPath : s.IconPath = r.IconPath, s.BottomTextId = t.Name;
                break;
            case 2:
                var r = t,
                    r = (s.ItemConfigId = r.Id, s.BottomText = r.ItemNum.toString(), ModelManager_1.ModelManager.InventoryModel.GetCommonItemData(t.Id));
                r && (r = r.GetConfig(), s.BuffIconType = r.ItemBuffType)
        }
        this.Apply(s), this.Data.Index = i, this.SetSelected(e), this.RefreshNewAndRedDot()
    }
    RefreshNewAndRedDot() {
        var t;
        0 === this.Data.GridType && (t = this.Data, this.CurrentShowNew = t.HasNew, this.SetNewVisible(t.HasNew), this.RedDotItem?.SetUIActive(this.CurrentShowRedDot && !this.CurrentShowNew), t = t?.RelativeIndex) && 0 !== t && (this.CurrentShowRedDot ? this.SetSortIndex(void 0) : this.SetSortIndex(t))
    }
    OnSelected(t) {
        this.GetItemGridExtendToggle().SetToggleState(1, t)
    }
    OnDeselected(t) {
        this.GetItemGridExtendToggle().SetToggleState(0, t)
    }
    async JLf(e) {
        var t, i = gridRedDotInfoList.find(t => t.Id === e);
        !this.CurrentRedDotName || i && this.CurrentRedDotName === i.RedDotName || (RedDotController_1.RedDotController.UnBindGivenUi(this.CurrentRedDotName, this.RedDotItem), this.RedDotItem?.SetUIActive(!1), this.CurrentRedDotName = void 0, this.CurrentShowRedDot = !1, this.RefreshNewAndRedDot()), i && this.CurrentRedDotName !== i?.RedDotName && (this.CurrentRedDotName = i.RedDotName, void 0 === this.RedDotItem && (this.SetUseFixedAsync(!0), this.SetRedDotVisible(!0), this.SetRedDotVisible(!1), t = await this.GetItemGridComponent(MediumItemGridRedDotComponent_1.MediumItemGridRedDotComponent)?.GetAsync(), this.RedDotItem = t?.GetRootItem()), RedDotController_1.RedDotController.BindRedDot(i.RedDotName, this.RedDotItem, t => {
            this.CurrentShowRedDot = t, this.RefreshNewAndRedDot()
        }))
    }
}
exports.RouletteAssemblyGridItem = RouletteAssemblyGridItem;
//# sourceMappingURL=RouletteAssemblyGridItem.js.map