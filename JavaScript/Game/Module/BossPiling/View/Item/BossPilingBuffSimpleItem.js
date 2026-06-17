"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingBuffSimpleItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class BossPilingBuffSimpleItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIExtendToggle],
            [8, UE.UISprite],
            [9, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetSprite(4)
            ?.SetUIActive(!1), this.GetText(3)
            ?.SetUIActive(!1), this.GetExtendToggle(7)
            ?.SetSelfInteractive(!1)
    }
    Refresh(e, t, i) {
        e = ConfigManager_1.ConfigManager.BossPilingConfig.GetBuffInfo(e);
        this.SetQualityIconById(this.GetSprite(0), e.Quality), this.SetTextureByPath(e.Icon, this.GetTexture(1))
    }
}
exports.BossPilingBuffSimpleItem = BossPilingBuffSimpleItem;
//# sourceMappingURL=BossPilingBuffSimpleItem.js.map
