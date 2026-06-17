"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PayShopOrnamentItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ShopRoleOrnamentData_1 = require("../../../Ornament/ShopRoleOrnamentData"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class PayShopOrnamentItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UISprite],
            [9, UE.UIItem]
        ]
    }
    Refresh(t, e, r) {
        var t = ShopRoleOrnamentData_1.ShopRoleOrnamentData.Create(t),
            s = t.GetRoleOrnamentData(),
            s = (this.SetTextureByPath(s.GetPreviewTextureInPop(), this.GetTexture(0)), t.GetIfDirect()),
            s = (this.GetTexture(1)
                .SetUIActive(!s), s ? (s = t.GetDirectPriceText(), this.GetText(2)
                    .SetText(s), this.GetText(3)
                    .SetText("")) : (s = t.GetPriceData(), this.SetItemIcon(this.GetTexture(1), s.CurrencyId),
                    t = s.NowPrice, this.GetText(2)
                    .SetText(t.toString()), (t = s.OriginalPrice) ? (this.GetText(3)
                        .SetUIActive(!0), this.GetText(3)
                        .SetText(`<s>${t.toString()}</s>`)) : this.GetText(3)
                    .SetUIActive(!1)), this.GetSprite(8)
                ?.SetUIActive(!1), this.GetItem(9)
                ?.SetUIActive(!1), this.GetItem(6)
                .SetUIActive(!1), this.GetItem(7)
                .SetUIActive(!1), ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_ShopSkinBg")
                );
        this.SetTextureByPath(s, this.GetTexture(5))
    }
}
exports.PayShopOrnamentItem = PayShopOrnamentItem;
//# sourceMappingURL=PayShopOrnamentItem.js.map
