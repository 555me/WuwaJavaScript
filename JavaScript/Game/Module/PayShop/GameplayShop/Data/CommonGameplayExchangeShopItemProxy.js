"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommonGameplayExchangeShopItemProxy = void 0;
const LanguageSystem_1 = require("../../../../../Core/Common/LanguageSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
LguiUtil_1 = require("../../../Util/LguiUtil");
AbstractGameplayShopItemProxy_1 = require("./AbstractGameplayShopItemProxy");
class CommonGameplayExchangeShopItemProxy extends AbstractGameplayShopItemProxy_1.AbstractGameplayShopItemProxy
{

    constructor()
    {

        super(...arguments);
        this.GoodsData = void 0
    }
    UpdateFromPayShopGoods(t)
    {

        this.GoodsData = t;
        this.UpdateBottomBgVisible();
        this.UpdateRaycastTarget();
        this.UpdateRedDot();
        this.UpdatePriceData();
        this.UpdateItemName();
        this.UpdateQualityData();
        this.UpdateItemIconData();
        this.UpdateSoldOutData()
    }
    UpdateBottomBgVisible()
    {

        this.BottomBgVisible = !1
    }
    UpdateRaycastTarget()
    {

        this.RaycastTarget = !1
    }
    UpdateRedDot()
    {

        this.RedDotVisible = !1
    }
    UpdatePriceData()
    {

        this.PriceItemVisible = !1
    }
    UpdateItemName()
    {

        this.GoodsData && this.ItemNameTextData.SetContent(this.GoodsData.GetGoodsData().GetGoodsName(LanguageSystem_1.LanguageSystem.PackageLanguage))
    }
    UpdateQualityData()
    {

        var t;
        this.GoodsData && (t = this.GoodsData.GetItemData()) && (t = ModelManager_1.ModelManager.PayShopModel.GetPayShopItemQualitySpriteByItemIdAndQuality(t.ItemId, t.Quality); this.QualitySpritePath = t)
    }
    UpdateItemIconData()
    {

        this.GoodsData && (this.ItemId = this.GoodsData.GetGoodsData().ItemId)
    }
    UpdateSoldOutData()
    {

        this.GoodsData && (this.SoldOutItemVisible = this.GoodsData.IsLimitGoods() && this.GoodsData.IsSoldOut(); this.SoldOutItemVisible) && (this.GoodsData.CheckIfMonthCardItem() ? this.SoldOutTextData.SetData(new LguiUtil_1.TableTextArgNew("MonthlyCardMax")) : this.SoldOutTextData.SetData(new LguiUtil_1.TableTextArgNew("SoldOut")))
    }
}
exports.CommonGameplayExchangeShopItemProxy = CommonGameplayExchangeShopItemProxy;
//# sourceMappingURL=CommonGameplayExchangeShopItemProxy.js.map
