"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballShopItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("./../../../../../../Ui/Base/UiPanelBase"),
    GameplayShopUtil_1 = require("./../../../../../PayShop/GameplayShop/GameplayShopUtil"),
    PinballShopBaseItem_1 = require("./PinballShopBaseItem");
class PinballShopItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ItemProxy = void 0, this.ItemBase = void 0, this.WJC = t => {
            var i = this.GetExtendToggle(1);
            i && i.SetToggleState(1, !1)
        }, this.KJC = t => {
            var i = this.GetExtendToggle(1);
            i && i.SetToggleState(0, !1)
        }, this.fQC = t => {
            this.ItemProxy && this.ItemProxy.RaycastTarget && this.ItemProxy.OnBuyButtonClick()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIExtendToggle],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.fQC]
        ]
    }
    OnStart() {
        this.ItemBase = new PinballShopBaseItem_1.PinballShopBaseItem;
        var t, i = this.GetExtendToggle(1);
        i && ((t = i.GetOwner()) && this.ItemBase.CreateThenShowByActorAsync(t), i.bToggleOnSelect = !1, i.bCheckToggleSelected = !1, i.OnPointEnterCallBack.Bind(this.WJC), i.OnPointExitCallBack.Bind(this.KJC))
    }
    RefreshByData(t) {
        (this.ItemProxy = t) && (this.ItemBase?.RefreshByData(t), this.RefreshQualitySprite(), this.RefreshItemCost(), this.RefreshItemIcon(), this.RefreshPriceInfo(), this.RefreshSoldOutState(), this.RefreshLockState(), this.RefreshTips(), this.RefreshPurchaseLimit(), this.RefreshDiscount())
    }
    RefreshQualitySprite() {
        var t, i;
        this.ItemProxy && (t = this.GetSprite(0), (i = this.ItemProxy).QualitySpritePath) && this.SetSpriteByPath(i.QualitySpritePath, t, !1)
    }
    RefreshItemCost() {
        this.ItemProxy && this.GetItem(2).SetUIActive(!0)
    }
    HideItemCost() {
        var t = this.GetItem(2);
        t && t.SetUIActive(!1)
    }
    SetItemFrameVisible(t) {
        var i = this.GetExtendToggle(1);
        i && (i.SetSelfInteractive(t), t || (i.SetToggleState(0, !1), i.SetSelectionState(0)))
    }
    RefreshItemIcon() {
        var t, i;
        this.ItemProxy && (t = this.GetTexture(3), 0 < (i = this.ItemProxy).CurrencyId) && this.SetItemIcon(t, i.CurrencyId)
    }
    RefreshPriceInfo() {
        var t, i;
        this.ItemProxy && (t = this.ItemProxy, i = this.GetText(4), t.NowPriceTextData && GameplayShopUtil_1.GameplayShopUtil.SetText(i, t.NowPriceTextData), i = this.GetText(5), t.OriginalPriceTextData) && (GameplayShopUtil_1.GameplayShopUtil.SetText(i, t.OriginalPriceTextData), i.SetUIActive(t.OriginalPriceVisible))
    }
    RefreshSoldOutState() {
        var t, i;
        this.ItemProxy && (i = this.GetItem(6), t = this.ItemProxy, i.SetUIActive(t.SoldOutItemVisible), t.SoldOutItemVisible) && t.SoldOutTextData && (i = this.GetText(8), GameplayShopUtil_1.GameplayShopUtil.SetText(i, t.SoldOutTextData))
    }
    RefreshLockState() {
        var t, i;
        this.ItemProxy && (i = this.GetItem(7), t = this.ItemProxy, i.SetUIActive(t.LockItemVisible), t.LockItemVisible) && t.LockTextData && (i = this.GetText(8), GameplayShopUtil_1.GameplayShopUtil.SetText(i, t.LockTextData))
    }
    RefreshTips() {
        var t, i;
        this.ItemProxy && (t = this.GetText(8), (i = this.ItemProxy).PriceTipsTextData) && (GameplayShopUtil_1.GameplayShopUtil.SetText(t, i.PriceTipsTextData), t.SetUIActive(i.PriceTipsTextVisible))
    }
    RefreshPurchaseLimit() {
        var t, i, s;
        this.ItemProxy && (t = this.GetItem(9), i = this.GetText(10), s = this.ItemProxy, t.SetUIActive(s.BuyLimitCountTextVisible), i.SetUIActive(s.BuyLimitCountTextVisible), s.BuyLimitCountTextVisible) && s.BuyLimitCountTextData && GameplayShopUtil_1.GameplayShopUtil.SetText(i, s.BuyLimitCountTextData)
    }
    RefreshDiscount() {
        var t, i, s;
        this.ItemProxy && (t = this.GetItem(11), i = this.GetText(12), s = this.ItemProxy, t.SetUIActive(s.DiscountItemVisible), i.SetUIActive(s.DiscountItemVisible), s.DiscountItemVisible) && s.DiscountTextData && GameplayShopUtil_1.GameplayShopUtil.SetText(i, s.DiscountTextData)
    }
}
exports.PinballShopItem = PinballShopItem;
//# sourceMappingURL=PinballShopItem.js.map