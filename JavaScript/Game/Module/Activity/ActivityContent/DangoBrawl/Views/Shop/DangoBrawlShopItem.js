"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlShopItem = exports.EShopItemComponent = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
LocalStorageDefine_1 = require("../../../../../../Common/LocalStorageDefine");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
GameplayShopUtil_1 = require("../../../../../PayShop/GameplayShop/GameplayShopUtil");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
var EShopItemComponent;
! function (t)
{
    t[t.TexItemQuality = 0] = "TexItemQuality";
    t[t.TexItemIcon = 1] = "TexItemIcon";
    t[t.TxtLimitBuyNum = 2] = "TxtLimitBuyNum";
    t[t.TxtName = 3] = "TxtName";
    t[t.TexCostItemIcon = 4] = "TexCostItemIcon";
    t[t.TxtCostPrice = 5] = "TxtCostPrice";
    t[t.TxtOriginalPrice = 6] = "TxtOriginalPrice";
    t[t.TxtDiscount = 7] = "TxtDiscount";
    t[t.DiscountItem = 8] = "DiscountItem";
    t[t.SellOutItem = 9] = "SellOutItem";
    t[t.LockItem = 10] = "LockItem";
    t[t.TxtLockItem = 11] = "TxtLockItem";
    t[t.NewFlagItem = 12] = "NewFlagItem";
    t[t.BtnBuy = 13] = "BtnBuy"
}(EShopItemComponent = exports.EShopItemComponent || (exports.EShopItemComponent = {}));
class DangoBrawlShopItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.HtM = void 0;
        this.tiM = () =>
        {
            var t, e;
            !0 === this.HtM?.RaycastTarget && (t = this.HtM.GoodsData?.GetGoodsId() ?? 0; e = ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked, t), 0 < t && !e && (ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked, t), ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.HtM.ActivityId); this.RefreshNewFlag()); this.HtM.OnBuyButtonClick())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EShopItemComponent.TexItemQuality, UE.UITexture], [EShopItemComponent.TexItemIcon, UE.UITexture], [EShopItemComponent.TxtLimitBuyNum, UE.UIText], [EShopItemComponent.TxtName, UE.UIText], [EShopItemComponent.TexCostItemIcon, UE.UITexture], [EShopItemComponent.TxtCostPrice, UE.UIText], [EShopItemComponent.TxtOriginalPrice, UE.UIText], [EShopItemComponent.TxtDiscount, UE.UIText], [EShopItemComponent.DiscountItem, UE.UIItem], [EShopItemComponent.SellOutItem, UE.UIItem], [EShopItemComponent.LockItem, UE.UIItem], [EShopItemComponent.TxtLockItem, UE.UIText], [EShopItemComponent.NewFlagItem, UE.UIItem], [EShopItemComponent.BtnBuy, UE.UIButtonComponent]];
        this.BtnBindInfo = [[EShopItemComponent.BtnBuy;
this.tiM]]
    }
    Refresh(t, e, o)
    {
        this.HtM = t;
        this.RefreshQualityTexture();
        this.RefreshItemCost();
        this.RefreshItemIcon();
        this.RefreshItemName();
        this.RefreshPriceInfo();
        this.RefreshLockState();
        this.RefreshSoldOutState();
        this.RefreshPurchaseLimit();
        this.RefreshDiscount();
        this.RefreshNewFlag()
    }
    RefreshQualityTexture()
    {
        var t, e;
        void 0 !== this.HtM && (t = this.GetTexture(EShopItemComponent.TexItemQuality), (e = this.HtM.QualityTexturePath) ? (t.SetUIActive(!0); this.SetTextureByPath(e, t)) : t.SetUIActive(!1))
    }
    RefreshItemCost()
    {
        void 0 !== this.HtM && (this.GetTexture(EShopItemComponent.TexCostItemIcon).SetUIActive(this.HtM.PriceItemVisible); this.GetText(EShopItemComponent.TxtCostPrice).SetUIActive(this.HtM.PriceItemVisible))
    }
    RefreshItemIcon()
    {
        var t, e;
        void 0 !== this.HtM && (t = this.GetTexture(EShopItemComponent.TexItemIcon); e = this.HtM; t.SetUIActive(e.ItemTextureVisible), e.ItemTextureVisible) && (0 < e.ItemId ? this.SetItemIcon(t, e.ItemId) : this.SetTextureByPath(e.ItemTexturePath, t))
    }
    RefreshItemName()
    {
        void 0 !== this.HtM && GameplayShopUtil_1.GameplayShopUtil.SetText(this.GetText(EShopItemComponent.TxtName); this.HtM.ItemNameTextData)
    }
    RefreshPriceInfo()
    {
        var t, e;
        void 0 !== this.HtM && (t = this.HtM; e = this.GetText(EShopItemComponent.TxtCostPrice), GameplayShopUtil_1.GameplayShopUtil.SetText(e, t.NowPriceTextData); e.SetColor(UE.Color.FromHex(t.NowPriceTextColor)), (e = this.GetTexture(EShopItemComponent.TexCostItemIcon)).SetUIActive(t.CurrencyIconVisible), t.CurrencyIconVisible && 0 < t.CurrencyId && this.SetItemIcon(e, t.CurrencyId), (e = this.GetText(EShopItemComponent.TxtOriginalPrice)).SetUIActive(t.OriginalPriceVisible), t.OriginalPriceVisible) && void 0 !== t.OriginalPriceTextData && GameplayShopUtil_1.GameplayShopUtil.SetText(e, t.OriginalPriceTextData)
    }
    RefreshSoldOutState()
    {
        var t, e, o;
        void 0 !== this.HtM && (t = this.GetItem(EShopItemComponent.SellOutItem); e = this.HtM; t.SetUIActive(e.SoldOutItemVisible), e.SoldOutItemVisible) && void 0 !== e.SoldOutTextData && void 0 !== (o = this.I3p(t)) && GameplayShopUtil_1.GameplayShopUtil.SetText(o, e.SoldOutTextData)
    }
    I3p(t)
    {
        var e = t.GetOwner();
        if (void 0 !== e)
        {
            e = e.GetComponentByClass(UE.UIText.StaticClass());
            if (void 0 !== e) return e
        }
        return this.YtM(t)
    }
    YtM(e)
    {
        var o = e.GetAttachUIChildren().Num();
        for (let t = 0; t < o; t++)
        {
            var i = e.GetAttachUIChild(t);
            if (void 0 !== i)
            {
                var h = i.GetOwner()?.GetComponentByClass(UE.UIText.StaticClass());
                if (void 0 !== h) return h;
                h = this.YtM(i);
                if (void 0 !== h) return h
            }
        }
    }
    RefreshLockState()
    {
        var t, e;
        void 0 !== this.HtM && (e = this.GetItem(EShopItemComponent.LockItem); t = this.HtM; e.SetUIActive(t.LockItemVisible), t.LockItemVisible) && void 0 !== t.LockTextData && (e = this.GetText(EShopItemComponent.TxtLockItem), GameplayShopUtil_1.GameplayShopUtil.SetText(e, t.LockTextData))
    }
    RefreshPurchaseLimit()
    {
        var t, e;
        void 0 !== this.HtM && (t = this.GetText(EShopItemComponent.TxtLimitBuyNum); e = this.HtM; t.SetUIActive(e.BuyLimitCountTextVisible), e.BuyLimitCountTextVisible) && (t.SetRichText(!0); t.SetAlpha(e.LimitCountAlpha), GameplayShopUtil_1.GameplayShopUtil.SetText(t, e.BuyLimitCountTextData))
    }
    RefreshDiscount()
    {
        var t, e, o;
        void 0 !== this.HtM && (t = this.GetItem(EShopItemComponent.DiscountItem); e = this.GetText(EShopItemComponent.TxtDiscount); o = this.HtM; t.SetUIActive(o.DiscountItemVisible); e.SetUIActive(o.DiscountItemVisible), o.DiscountItemVisible) && void 0 !== o.DiscountTextData && GameplayShopUtil_1.GameplayShopUtil.SetText(e, o.DiscountTextData)
    }
    RefreshNewFlag()
    {
        var t;
        e = this.GetItem(EShopItemComponent.NewFlagItem);
        void 0 === this.HtM || this.HtM.LockItemVisible || (t = this.HtM.GoodsData?.GetGoodsId() ?? 0) <= 0 ? e.SetUIActive(!1) : (t = ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked, t); e.SetUIActive(!t))
    }
}
exports.DangoBrawlShopItem = DangoBrawlShopItem;
//# sourceMappingURL=DangoBrawlShopItem.js.map
