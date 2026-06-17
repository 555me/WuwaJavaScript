"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteAssemblyGridItem = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    gridRedDotInfoList = [{
        Id: 1007,
        CheckFunction: e => ModelManager_1.ModelManager.PhantomInteractModel.CheckAnyPhantomInteractUnlockRedDot()
    }, {
        Id: 6008,
        CheckFunction: e => ModelManager_1.ModelManager.PhantomInteractModel.CheckAnyPhantomInteractUnlockRedDot()
    }];
class RouletteAssemblyGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.Data = void 0
    }
    OnStart() {
        this.SetUseFixedAsync(!0)
    }
    OnRefresh(t, e, r) {
        var o = {
                Type: 4,
                QualityType: "MediumItemGridQualitySpritePath",
                Data: t,
                IsOmitBottomText: !1,
                IsNewOverRedDot: !0
            },
            i = (2 === t.GridType ? o.QualityId = t.QualityId : o.QualityId = 1, 0 !== t.RelativeIndex),
            i = (i && (o.SortIndex = t.RelativeIndex), gridRedDotInfoList.find(e => e.Id === t.Id));
        switch (i && (o.IsRedDotVisible = i.CheckFunction(t)), t.GridType) {
            case 0:
                var s = t;
                o.SpriteIconPath = s.IconPath, o.BottomTextId = s.Name, o.IsNewVisible = s.HasNew;
                break;
            case 1:
                s = t;
                s.IconPath.includes("Atlas") ? o.SpriteIconPath = s.IconPath : o.IconPath = s.IconPath, o
                    .BottomTextId = t.Name;
                break;
            case 2:
                var s = t,
                    s = (o.ItemConfigId = s.Id, o.BottomText = s.ItemNum.toString(), ModelManager_1.ModelManager
                        .InventoryModel.GetCommonItemData(t.Id));
                s && (s = s.GetConfig(), o.BuffIconType = s.ItemBuffType)
        }
        this.Apply(o), this.Data.Index = r, this.SetSelected(e)
    }
    OnSelected(e) {
        this.GetItemGridExtendToggle()
            .SetToggleState(1, e)
    }
    OnDeselected(e) {
        this.GetItemGridExtendToggle()
            .SetToggleState(0, e)
    }
}
exports.RouletteAssemblyGridItem = RouletteAssemblyGridItem;
//# sourceMappingURL=RouletteAssemblyGridItem.js.map
