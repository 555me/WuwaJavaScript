"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballShopItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    LocalStorageDefine_1 = require("../../../../../../Common/LocalStorageDefine"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    PinballItemView_1 = require("../Item/PinballItemView"),
    UiPanelBase_1 = require("./../../../../../../Ui/Base/UiPanelBase"),
    GameplayShopUtil_1 = require("./../../../../../PayShop/GameplayShop/GameplayShopUtil"),
    qualityUtilityColorMap = new Map([
        [1, "76A291FF"],
        [2, "729FCAFF"],
        [3, "946EBAFF"],
        [4, "D6AD49FF"],
        [5, "CB5877FF"]
    ]);
class PinballShopItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ItemProxy = void 0, this.ItemBase = void 0, this.N2p = void 0, this.V2p = !1,
            this.Gsp = t => {
                var e = this.GetExtendToggle(1);
                e && e.SetToggleState(1, !1)
            }, this.Osp = t => {
                var e = this.GetExtendToggle(1);
                e && e.SetToggleState(0, !1)
            }, this.otp = t => {
                var e;
                this.ItemProxy?.RaycastTarget && ((e = this.ItemProxy.GoodsData) && 0 < (e = e.GetGoodsId()) &&
                    !ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1
                        .ELocalStoragePlayerKey.PayShopTabItemChecked, e) && (ModelManager_1.ModelManager
                        .NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey
                            .PayShopTabItemChecked, e), ModelManager_1.ModelManager.NewFlagModel
                        .SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey
                            .PayShopTabItemChecked), 0 < (e = ModelManager_1.ModelManager.PinballModel
                            ?.ActivityData?.Id ?? 0) && EventSystem_1.EventSystem.Emit(EventDefine_1
                            .EEventName.RefreshCommonActivityRedDot, e), this.H2p()), this.ItemProxy
                    .OnBuyButtonClick())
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
            [12, UE.UIText],
            [13, UE.UISprite]
        ], this.BtnBindInfo = [
            [1, this.otp]
        ]
    }
    OnStart() {
        this.ItemBase = new PinballItemView_1.PinballItemView;
        var t, e = this.GetExtendToggle(1);
        e && ((t = e.GetOwner()) && this.ItemBase.CreateThenShowByActorAsync(t)
            .then(() => {
                this.V2p = !0, this.H2p()
            }), e.bToggleOnSelect = !1, e.bCheckToggleSelected = !1, e.OnPointEnterCallBack.Bind(this.Gsp),
            e.OnPointExitCallBack.Bind(this.Osp))
    }
    OnBeforeDestroy() {
        this.N2p = void 0, this.V2p = !1
    }
    RefreshByData(t) {
        (this.ItemProxy = t) && (this.N2p = t, this.H2p(), this.RefreshQualitySprite(), this
            .RefreshUtilityColor(), this.RefreshItemCost(), this.RefreshItemIcon(), this.RefreshPriceInfo(),
            this.RefreshTips(), this.RefreshLockState(), this.RefreshSoldOutState(), this
        .RefreshPurchaseLimit(), this.RefreshDiscount())
    }
    H2p() {
        this.V2p && this.ItemBase && this.N2p && this.ItemBase.RefreshByShopData(this.N2p)
    }
    RefreshQualitySprite() {
        var t, e;
        this.ItemProxy && (t = this.GetSprite(0), e = this.ItemProxy.GoodsData?.GetItemData()
            ?.Quality) && (e = qualityUtilityColorMap.get(e)) && t.SetColor(UE.Color.FromHex(e))
    }
    RefreshUtilityColor() {
        var t, e;
        this.ItemProxy && (t = this.GetSprite(13)) && (e = this.ItemProxy.GoodsData?.GetItemData()
            ?.Quality) && (e = qualityUtilityColorMap.get(e)) && t.SetColor(UE.Color.FromHex(e))
    }
    RefreshItemCost() {
        this.ItemProxy && this.GetItem(2)
            .SetUIActive(!0)
    }
    HideItemCost() {
        var t = this.GetItem(2);
        t && t.SetUIActive(!1)
    }
    SetItemFrameVisible(t) {
        var e = this.GetExtendToggle(1);
        e && (e.SetSelfInteractive(t), t || (e.SetToggleState(0, !1), e.SetSelectionState(0)))
    }
    RefreshItemIcon() {
        var t, e;
        this.ItemProxy && (t = this.GetTexture(3), 0 < (e = this.ItemProxy)
            .CurrencyId) && this.SetItemIcon(t, e.CurrencyId)
    }
    RefreshPriceInfo() {
        var t, e, i, s;
        this.ItemProxy && (t = this.ItemProxy, s = this.GetText(4), GameplayShopUtil_1.GameplayShopUtil.SetText(
                s, t.NowPriceTextData), e = !!(e = t.GoodsData?.GetPriceData()) && e.OwnNumber() < e
            .NowPrice, i = s.changeColor, s.SetChangeColor(e, i), s = this.GetText(5), t
            .OriginalPriceTextData) && (GameplayShopUtil_1.GameplayShopUtil.SetText(s, t
            .OriginalPriceTextData), s.SetUIActive(t.OriginalPriceVisible))
    }
    RefreshSoldOutState() {
        var t, e;
        this.ItemProxy && (e = this.GetItem(6), t = this.ItemProxy, e.SetUIActive(t.SoldOutItemVisible), t
                .SoldOutItemVisible) && t.SoldOutTextData && (e = this.y3p(e)) && GameplayShopUtil_1
            .GameplayShopUtil.SetText(e, t.SoldOutTextData)
    }
    y3p(t) {
        var e = t.GetOwner();
        if (e) {
            e = e.GetComponentByClass(UE.UIText.StaticClass());
            if (e) return e
        }
        const a = e => {
            var i = e.GetAttachUIChildren()
                .Num();
            for (let t = 0; t < i; t++) {
                var s = e.GetAttachUIChild(t);
                if (s) {
                    var h = s.GetOwner()
                        ?.GetComponentByClass(UE.UIText.StaticClass());
                    if (h) return h;
                    h = a(s);
                    if (h) return h
                }
            }
        };
        return a(t)
    }
    RefreshLockState() {
        var t, e;
        this.ItemProxy && (e = this.GetItem(7), t = this.ItemProxy, e.SetUIActive(t.LockItemVisible), t
            .LockItemVisible) && t.LockTextData && (e = this.GetText(8), GameplayShopUtil_1.GameplayShopUtil
            .SetText(e, t.LockTextData))
    }
    RefreshTips() {
        var t, e;
        this.ItemProxy && (t = this.GetText(8), (e = this.ItemProxy)
            .SoldOutItemVisible || e.LockItemVisible || (t.SetUIActive(e.PriceTipsTextVisible), e
                .PriceTipsTextVisible && GameplayShopUtil_1.GameplayShopUtil.SetText(t, e.PriceTipsTextData)
                ))
    }
    RefreshPurchaseLimit() {
        var t, e, i;
        this.ItemProxy && (t = this.GetItem(9), e = this.GetText(10), i = this.ItemProxy, t.SetUIActive(i
                    .BuyLimitCountTextVisible), e.SetUIActive(i.BuyLimitCountTextVisible), i
                .BuyLimitCountTextVisible) && i.BuyLimitCountTextData && GameplayShopUtil_1.GameplayShopUtil
            .SetText(e, i.BuyLimitCountTextData)
    }
    RefreshDiscount() {
        var t, e, i;
        this.ItemProxy && (t = this.GetItem(11), e = this.GetText(12), i = this.ItemProxy, t.SetUIActive(i
                .DiscountItemVisible), e.SetUIActive(i.DiscountItemVisible), i.DiscountItemVisible) && i
            .DiscountTextData && GameplayShopUtil_1.GameplayShopUtil.SetText(e, i.DiscountTextData)
    }
}
exports.PinballShopItem = PinballShopItem;
//# sourceMappingURL=PinballShopItem.js.map
