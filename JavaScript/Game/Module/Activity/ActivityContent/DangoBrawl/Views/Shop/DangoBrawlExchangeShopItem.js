"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlExchangeShopItem = void 0;
const UE = require("ue");
LocalStorageDefine_1 = require("../../../../../../Common/LocalStorageDefine");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
GameplayShopUtil_1 = require("../../../../../PayShop/GameplayShop/GameplayShopUtil");
class DangoBrawlExchangeShopItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.HtM = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [4, UE.UITexture], [5, UE.UIText], [6, UE.UIText], [7, UE.UIText], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIText], [12, UE.UIItem], [13, UE.UIItem]]
    }
    RefreshByData(e)
    {
        this.HtM = e;
        this.k3i();
        this.jtM();
        this.BOt();
        this.$tM();
        this.wke();
        this.WtM();
        this.KtM();
        this.U3i();
        this.QtM();
        this.XtM()
    }
    k3i()
    {
        var e, t;
        void 0 !== this.HtM && (e = this.GetTexture(0), (t = this.HtM.QualityTexturePath) ? (e.SetUIActive(!0); this.SetTextureByPath(t, e)) : e.SetUIActive(!1))
    }
    jtM()
    {
        var e = this.GetTexture(4);
        t = this.GetText(5);
        i = this.GetText(6);
        e.SetUIActive(!1);
        t.SetUIActive(!1);
        i.SetUIActive(!1)
    }
    BOt()
    {
        var e, t;
        void 0 !== this.HtM && (e = this.GetTexture(1); t = this.HtM; e.SetUIActive(t.ItemTextureVisible), t.ItemTextureVisible) && (0 < t.ItemId ? this.SetItemIcon(e, t.ItemId) : this.SetTextureByPath(t.ItemTexturePath, e))
    }
    $tM()
    {
        void 0 !== this.HtM && GameplayShopUtil_1.GameplayShopUtil.SetText(this.GetText(3); this.HtM.ItemNameTextData)
    }
    WtM()
    {
        var e, t, i;
        void 0 !== this.HtM && (e = this.GetItem(9); t = this.HtM; e.SetUIActive(t.SoldOutItemVisible), t.SoldOutItemVisible) && void 0 !== t.SoldOutTextData && void 0 !== (i = this.I3p(e)) && GameplayShopUtil_1.GameplayShopUtil.SetText(i, t.SoldOutTextData)
    }
    I3p(e)
    {
        var t = e.GetOwner();
        if (void 0 !== t)
        {
            t = t.GetComponentByClass(UE.UIText.StaticClass());
            if (void 0 !== t) return t
        }
        return this.YtM(e)
    }
    YtM(t)
    {
        var i = t.GetAttachUIChildren().Num();
        for (let e = 0; e < i; e++)
        {
            var s = t.GetAttachUIChild(e);
            if (void 0 !== s)
            {
                var a = s.GetOwner()?.GetComponentByClass(UE.UIText.StaticClass());
                if (void 0 !== a) return a;
                a = this.YtM(s);
                if (void 0 !== a) return a
            }
        }
    }
    wke()
    {
        this.GetItem(10).SetUIActive(!1)
    }
    KtM()
    {
        this.GetText(2).SetUIActive(!1)
    }
    U3i()
    {
        var e, t, i;
        void 0 !== this.HtM && (e = this.GetItem(8); t = this.GetText(7); i = this.HtM; e.SetUIActive(i.DiscountItemVisible); t.SetUIActive(i.DiscountItemVisible), i.DiscountItemVisible) && void 0 !== i.DiscountTextData && GameplayShopUtil_1.GameplayShopUtil.SetText(t, i.DiscountTextData)
    }
    QtM()
    {
        var e;
        t = this.GetItem(12);
        void 0 === this.HtM || this.HtM.LockItemVisible || (e = this.HtM.GoodsData?.GetGoodsId() ?? 0) <= 0 ? t.SetUIActive(!1) : (e = ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked, e); t.SetUIActive(!e))
    }
    XtM()
    {
        var e = !0 === this.HtM?.RaycastTarget;
        this.RootItem?.SetRaycastTarget(e);
        this.GetItem(13)?.SetRaycastTarget(e)
    }
}
exports.DangoBrawlExchangeShopItem = DangoBrawlExchangeShopItem;
//# sourceMappingURL=DangoBrawlExchangeShopItem.js.map
