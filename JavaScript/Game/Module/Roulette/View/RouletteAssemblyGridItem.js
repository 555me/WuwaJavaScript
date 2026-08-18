"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RouletteAssemblyGridItem = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
gridRedDotInfoList = [
{
    Id: 1007,
    CheckFunction: e => ModelManager_1.ModelManager.PhantomInteractModel.CheckAnyPhantomInteractUnlockRedDot()
},
{
    Id: 6008,
    CheckFunction: e => ModelManager_1.ModelManager.PhantomInteractModel.CheckAnyPhantomInteractUnlockRedDot()
}];
class RouletteAssemblyGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0
    }
    OnStart()
    {
        this.GetItemGridExtendToggle().bLockStateOnSelect = !0;
        this.SetUseFixedAsync(!0)
    }
    OnRefresh(t, e, r)
    {
        var i = {
            Type: 4,
            QualityType: "MediumItemGridQualitySpritePath",
            Data: t,
            IsOmitBottomText: !1,
            IsNewOverRedDot: !0
        };
        o = (2 === t.GridType ? i.QualityId = t.QualityId : i.QualityId = 1, 0 !== t.RelativeIndex);
        o = (o && (i.SortIndex = t.RelativeIndex), gridRedDotInfoList.find(e => e.Id === t.Id));
        switch (o && (i.IsRedDotVisible = o.CheckFunction(t)), t.GridType)
        {
            case 0:
                var s = t;
                i.SpriteIconPath = s.IconPath;
                i.BottomTextId = s.Name;
                i.IsNewVisible = s.HasNew;
                break;
            case 1:
                s = t;
                s.IconPath.includes("Atlas") ? i.SpriteIconPath = s.IconPath : i.IconPath = s.IconPath;
                i.BottomTextId = t.Name;
                break;
            case 2:
                var s = t;
                s = (i.ItemConfigId = s.Id; i.BottomText = s.ItemNum.toString(), ModelManager_1.ModelManager.InventoryModel.GetCommonItemData(t.Id));
                s && (s = s.GetConfig(); i.BuffIconType = s.ItemBuffType)
        }
        this.Apply(i);
        this.Data.Index = r;
        this.SetSelected(e)
    }
    OnSelected(e)
    {
        this.GetItemGridExtendToggle().SetToggleState(1, e)
    }
    OnDeselected(e)
    {
        this.GetItemGridExtendToggle().SetToggleState(0, e)
    }
}
exports.RouletteAssemblyGridItem = RouletteAssemblyGridItem;
//# sourceMappingURL=RouletteAssemblyGridItem.js.map
