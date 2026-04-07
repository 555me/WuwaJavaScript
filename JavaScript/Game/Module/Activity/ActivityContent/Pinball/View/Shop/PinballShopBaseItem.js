"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballShopBaseItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    GameplayShopUtil_1 = require("../../../../../PayShop/GameplayShop/GameplayShopUtil");
class PinballShopBaseItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ItemProxy = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UITexture],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIText]
        ], this.BtnBindInfo = []
    }
    RefreshByData(e) {
        (this.ItemProxy = e) && (this.RefreshItemIcon(), this.RefreshItemName(), this.RefreshRainbowEffect(), this.RefreshContentText())
    }
    RefreshItemIcon() {
        var e, t;
        this.ItemProxy && (e = this.GetTexture(6), t = this.ItemProxy, e.SetUIActive(t.ItemTextureVisible), t.ItemTextureVisible) && (0 < t.ItemId ? this.SetItemIcon(e, t.ItemId) : t.ItemTexturePath && this.SetTextureByPath(t.ItemTexturePath, e))
    }
    RefreshItemName() {
        var e, t;
        this.ItemProxy && (e = this.GetText(7), t = this.ItemProxy, GameplayShopUtil_1.GameplayShopUtil.SetText(e, t.ItemNameTextData))
    }
    RefreshRainbowEffect() {
        var e = this.GetSprite(5);
        e && e.SetUIActive(!0)
    }
    RefreshContentText() {
        var e;
        this.ItemProxy && ((e = this.GetItem(8)) && e.SetUIActive(this.ItemProxy.BuyLimitCountTextVisible), e = this.GetText(9)) && (this.ItemProxy.BuyLimitCountTextData ? (GameplayShopUtil_1.GameplayShopUtil.SetText(e, this.ItemProxy.BuyLimitCountTextData), e.SetUIActive(this.ItemProxy.BuyLimitCountTextVisible)) : e.SetUIActive(!1))
    }
}
exports.PinballShopBaseItem = PinballShopBaseItem;
//# sourceMappingURL=PinballShopBaseItem.js.map