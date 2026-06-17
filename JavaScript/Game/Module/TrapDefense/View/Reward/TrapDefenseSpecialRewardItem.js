"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseSpecialRewardItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class TrapDefenseSpecialRewardItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.sft = void 0, this.s9u = () => {
            ControllerHolder_1.ControllerHolder.TrapDefenseController.RequestTrapDefenseSpecialRewardClaim(
                this.Pe.Id)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UISprite],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [9, this.s9u]
        ]
    }
    async OnBeforeStartAsync() {
        this.sft = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, await this.sft
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())
    }
    Refresh(e) {
        var i;
        this.Pe = e, this.Pe && (this.GetButton(6)
            .GetRootComponent()
            .SetUIActive(!1), this.GetButton(9)
            .GetRootComponent()
            .SetUIActive(3 === e.State), this.GetText(1)
            .SetUIActive(3 !== e.State && 1 !== e.State), this.GetItem(8)
            .SetUIActive(1 === e.State), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.Desc), i = e
            .ItemList[0], i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(i[0].ItemId),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i?.Name ?? ""), this.sft.Refresh(e
                .ItemList[0]), this.GetText(4)
            .SetText(e.CurrentProgress + "/" + e.TotalProgress), this.GetSprite(5)
            .SetFillAmount(e.CurrentProgress / (e.TotalProgress || 1)), this.GetItem(7)
            .SetUIActive(!1))
    }
}
exports.TrapDefenseSpecialRewardItem = TrapDefenseSpecialRewardItem;
//# sourceMappingURL=TrapDefenseSpecialRewardItem.js.map
