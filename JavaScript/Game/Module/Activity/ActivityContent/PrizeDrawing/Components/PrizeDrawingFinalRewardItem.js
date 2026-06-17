"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PrizeDrawingFinalRewardItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    PrizeDrawingRewardItem_1 = require("./PrizeDrawingRewardItem");
class PrizeDrawingFinalRewardItem extends UiPanelBase_1.UiPanelBase {
    constructor(e, i) {
        super(), this.ETt = e, this.t6 = i, this.n7d = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await this.aGe(this.ETt, this.t6)
    }
    async aGe(e, i) {
        var r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e);
        this.GetText(1)
            ?.ShowTextNew(r.Name), this.GetText(4)
            ?.SetText("x" + i), this.GetItem(2)
            ?.SetUIActive(!1), this.GetSprite(3)
            ?.SetUIActive(!1), this.n7d = new PrizeDrawingRewardItem_1.GotItem, await Promise.all([this.n7d
                ?.CreateThenShowByActorAsync(this.GetItem(5)
                    .GetOwner()), this.SetItemIconAsync(this.GetTexture(0), e)
            ])
    }
    Refresh(e, i = !1) {
        this.n7d?.RefreshGotState(e, i)
    }
}
exports.PrizeDrawingFinalRewardItem = PrizeDrawingFinalRewardItem;
//# sourceMappingURL=PrizeDrawingFinalRewardItem.js.map
