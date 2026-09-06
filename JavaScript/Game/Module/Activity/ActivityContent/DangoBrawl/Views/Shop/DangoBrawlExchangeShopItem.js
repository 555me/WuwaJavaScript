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
        this.CVS = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [4, UE.UITexture], [5, UE.UIText], [6, UE.UIText], [7, UE.UIText], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIText], [12, UE.UIItem], [13, UE.UIItem]]
    }
    RefreshByData(e)
    {
        this.CVS = e;
        this.k3i();
        this.pVS();
        this.BOt();
        this.vVS();
        this.wke();
        this.yVS();
        this.SVS();
        this.U3i();
        this.MVS();
        this.EVS()
    }
    k3i()
    {
        var e, t;
        void 0 !== this.CVS && (e = this.GetTexture(0), (t = this.CVS.QualityTexturePath) ? (e.SetUIActive(!0); this.SetTextureByPath(t, e)) : e.SetUIActive(!1))
    }
    pVS()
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
        void 0 !== this.CVS && (e = this.GetTexture(1); t = this.CVS; e.SetUIActive(t.ItemTextureVisible), t.ItemTextureVisible) && (0 < t.ItemId ? this.SetItemIcon(e, t.ItemId) : this.SetTextureByPath(t.ItemTexturePath, e))
    }
    vVS()
    {
        void 0 !== this.CVS && GameplayShopUtil_1.GameplayShopUtil.SetText(this.GetText(3); this.CVS.ItemNameTextData)
    }
    yVS()
    {
        var e, t, i;
        void 0 !== this.CVS && (e = this.GetItem(9); t = this.CVS; e.SetUIActive(t.SoldOutItemVisible), t.SoldOutItemVisible) && void 0 !== t.SoldOutTextData && void 0 !== (i = this.I3p(e)) && GameplayShopUtil_1.GameplayShopUtil.SetText(i, t.SoldOutTextData)
    }
    I3p(e)
    {
        var t = e.GetOwner();
        if (void 0 !== t)
        {
            t = t.GetComponentByClass(UE.UIText.StaticClass());
            if (void 0 !== t) return t
        }
        return this.IVS(e)
    }
    IVS(t)
    {
        var i = t.GetAttachUIChildren().Num();
        for (let e = 0; e < i; e++)
        {
            var s = t.GetAttachUIChild(e);
            if (void 0 !== s)
            {
                var a = s.GetOwner()?.GetComponentByClass(UE.UIText.StaticClass());
                if (void 0 !== a) return a;
                a = this.IVS(s);
                if (void 0 !== a) return a
            }
        }
    }
    wke()
    {
        this.GetItem(10).SetUIActive(!1)
    }
    SVS()
    {
        this.GetText(2).SetUIActive(!1)
    }
    U3i()
    {
        var e, t, i;
        void 0 !== this.CVS && (e = this.GetItem(8); t = this.GetText(7); i = this.CVS; e.SetUIActive(i.DiscountItemVisible); t.SetUIActive(i.DiscountItemVisible), i.DiscountItemVisible) && void 0 !== i.DiscountTextData && GameplayShopUtil_1.GameplayShopUtil.SetText(t, i.DiscountTextData)
    }
    MVS()
    {
        var e;
        t = this.GetItem(12);
        void 0 === this.CVS || this.CVS.LockItemVisible || (e = this.CVS.GoodsData?.GetGoodsId() ?? 0) <= 0 ? t.SetUIActive(!1) : (e = ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked, e); t.SetUIActive(!e))
    }
    EVS()
    {
        var e = !0 === this.CVS?.RaycastTarget;
        this.RootItem?.SetRaycastTarget(e);
        this.GetItem(13)?.SetRaycastTarget(e)
    }
}
exports.DangoBrawlExchangeShopItem = DangoBrawlExchangeShopItem;
//# sourceMappingURL=DangoBrawlExchangeShopItem.js.map
