"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballLevelInfoScoreItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class PinballLevelInfoScoreItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Xkt = 0, this.Rlp = () => {
            this.Xkt && ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.Xkt)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UISprite],
            [6, UE.UITexture]
        ], this.BtnBindInfo = [
            [4, this.Rlp]
        ]
    }
    Refresh(e) {
        var r = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e.ConfigDropId)[0],
            s = r[0].ItemId,
            r = r[1],
            s = (this.Xkt = s, ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(s));
        this.SetTextureByPath(s.Icon, this.GetTexture(6)), this.GetItem(0)
            .SetUIActive(e.CurScore >= e.ConfigScore), this.GetSprite(5)
            .SetUIActive(e.CurScore >= e.ConfigScore), this.GetText(1)
            .SetText(r.toString()), this.GetText(2)
            .SetText(e.ConfigScore.toString()), this.GetText(3)
            .SetText(e.ConfigScore.toString())
    }
}
exports.PinballLevelInfoScoreItem = PinballLevelInfoScoreItem;
//# sourceMappingURL=PinballLevelInfoScoreItem.js.map
