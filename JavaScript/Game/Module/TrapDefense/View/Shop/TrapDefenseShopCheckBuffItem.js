"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseShopCheckBuffItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class TrapDefenseShopCheckBuffItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Jtd = () => {
            ModelManager_1.ModelManager.TrapDefenseModel.OpenViewBdSum()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UISprite],
            [7, UE.UISprite],
            [8, UE.UISprite]
        ], this.BtnBindInfo = [
            [3, this.Jtd]
        ]
    }
    async OnBeforeStartAsync() {
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconTowerDefense6");
        await this.SetSpriteAsync(e, this.GetSprite(7), !1)
    }
    OnStart() {
        this.GetItem(2)
            .SetUIActive(!1), this.GetTexture(0)
            .SetUIActive(!1), this.GetSprite(7)
            .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
                "TrapDefenseShopBuffViewEntry")
    }
}
exports.TrapDefenseShopCheckBuffItem = TrapDefenseShopCheckBuffItem;
//# sourceMappingURL=TrapDefenseShopCheckBuffItem.js.map
