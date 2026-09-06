"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantCollectItemGrid = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
GiantConfig_1 = require("../GiantConfig");
class GiantCollectItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{
    constructor()
    {
        super(...arguments);
        this.ETt = 0;
        this.Zqe = void 0
    }
    OnRefresh(e)
    {
        this.ETt = e.ItemId;
        this.Zqe = e.OnClick;
        e = {
            Type: 4,
            IsOmitBottomText: !0,
            BottomText: "" + ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.ETt),
            ItemConfigId: this.ETt,
            StarLevel: GiantConfig_1.GiantConfig.GetItemQuality(this.ETt),
            IsDisable: e.IsLocked || !0 === e.IsDelivered,
            IsLockVisible: e.IsLocked,
            IsCheckTick: !0 === e.IsDelivered
        };
        this.Apply(e)
    }
    OnCanExecuteChange()
    {
        return !1
    }
    OnExtendToggleClicked()
    {
        this.Zqe?.(this.ETt)
    }
}
exports.GiantCollectItemGrid = GiantCollectItemGrid;
//# sourceMappingURL=GiantCollectItemGrid.js.map
