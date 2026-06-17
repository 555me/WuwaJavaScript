"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrastructureRewardItem = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LoopScrollSmallItemGrid_1 = require("../../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class InfrastructureRewardItem extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid {
    constructor() {
        super(...arguments), this.GetRolePositionFunc = void 0, this.IsHighlightIndex = void 0, this.ETt = 0
    }
    OnRefresh(r, e, o) {
        if (this.ETt = r[0].ItemId, ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.ETt)) {
            var t = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.ETt);
            let e = "";
            t = {
                Type: 4,
                Data: r,
                BottomText: e = t < r[1] ? `<color=#9d2437>${t}</color>/` + r[1] :
                    `<color=#ffd12f>${t}</color>/` + r[1],
                ItemConfigId: this.ETt
            };
            this.Apply(t)
        }
    }
    OnCanExecuteChange() {
        return !1
    }
    OnExtendToggleClicked() {
        ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.ETt)
    }
}
exports.InfrastructureRewardItem = InfrastructureRewardItem;
//# sourceMappingURL=InfrastructureRewardItem.js.map
