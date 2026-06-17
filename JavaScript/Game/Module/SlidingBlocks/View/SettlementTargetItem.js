"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SettlementTargetItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class SettlementTargetItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.Config = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetText(1)
            ?.ShowTextNew(this.Config.DescribeTextKey);
        var e = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.Score;
        this.GetItem(2)
            ?.SetUIActive(e >= this.Config.Score)
    }
}
exports.SettlementTargetItem = SettlementTargetItem;
//# sourceMappingURL=SettlementTargetItem.js.map
