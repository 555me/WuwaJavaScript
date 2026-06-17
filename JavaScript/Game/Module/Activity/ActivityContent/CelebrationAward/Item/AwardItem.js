"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AwardItem = void 0;
const UE = require("ue"),
    PlayerHeadReById_1 = require("../../../../../../Core/Define/ConfigQuery/PlayerHeadReById"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class AwardItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UISprite]
        ]
    }
    Refresh(e, a) {
        var r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(a.Item1);
        if (r) {
            let e = r.Icon;
            12 === r.ItemDataType && (e = PlayerHeadReById_1.configPlayerHeadReById.GetConfig(a.Item1)
                    ?.RoleHeadIconCircle ?? e), this.SetTextureByPath(e, this.GetTexture(2)), this.GetText(3)
                .SetText(a.Item2.toString())
        }
    }
    RefreshState(e) {
        var a = 0 === e.RewardState,
            r = 1 === e.RewardState,
            e = 2 === e.RewardState;
        this.GetSprite(0)
            .SetUIActive(a), this.GetSprite(1)
            .SetUIActive(r), this.GetSprite(4)
            .SetUIActive(e), this.GetSprite(5)
            .SetUIActive(e)
    }
}
exports.AwardItem = AwardItem;
//# sourceMappingURL=AwardItem.js.map
