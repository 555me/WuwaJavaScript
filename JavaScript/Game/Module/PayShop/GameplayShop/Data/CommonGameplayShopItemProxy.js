"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonGameplayShopItemProxy = void 0;
const LanguageSystem_1 = require("../../../../../Core/Common/LanguageSystem"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GameplayShopUtil_1 = require("../GameplayShopUtil"),
    AbstractGameplayShopItemProxy_1 = require("./AbstractGameplayShopItemProxy"),
    NORMALCOLOR = "FFEF6FFF",
    REDCOLOR = "F55E66FF";
class CommonGameplayShopItemProxy extends AbstractGameplayShopItemProxy_1.AbstractGameplayShopItemProxy {
    constructor() {
        super(...arguments), this.GoodsData = void 0
    }
    UpdatePriceData() {
        if (this.GoodsData) {
            var i = this.GoodsData.GetPriceData();
            this.CurrencyId = i.CurrencyId;
            let t = NORMALCOLOR;
            i.OwnNumber() < i.NowPrice && (t = REDCOLOR), this.NowPriceTextColor = t, 0 === i.NowPrice ? (this
                .CurrencyIconVisible = !1, this.NowPriceTextData.SetData(new LguiUtil_1.TableTextArgNew(
                    "ShopDiscountLabel_4"))) : (this.CurrencyIconVisible = !0, this.NowPriceTextData
                .SetContent(i.NowPrice.toString()));
            var s = i.OriginalPrice;
            this.OriginalPriceVisible = void 0 !== s && i.InDiscountTime, this.OriginalPriceVisible && this
                .OriginalPriceTextData.SetContent(`<s>${s.toString()}</s>`)
        }
    }
    UpdateItemName() {
        this.GoodsData && this.ItemNameTextData.SetContent(this.GoodsData.GetGoodsData()
            .GetGoodsName(LanguageSystem_1.LanguageSystem.PackageLanguage))
    }
    UpdateDiscountData() {
        this.GoodsData && (this.DiscountItemVisible = this.GoodsData.HasDiscount(), this.DiscountItemVisible) &&
            this.DiscountTextData.SetContent(StringUtils_1.StringUtils.Format("-{0}%", this.GoodsData
                .GetDiscount()
                .toString()))
    }
    UpdateLockData() {
        this.GoodsData && (this.LockItemVisible = !this.GoodsData.IfCanBuy(), this.LockItemVisible) && this
            .LockTextData.SetData(new LguiUtil_1.TableTextArgNew(this.GoodsData.GetConditionTextId()))
    }
    UpdateSoldOutData() {
        this.GoodsData && (this.SoldOutItemVisible = this.GoodsData.IsLimitGoods() && this.GoodsData
        .IsSoldOut(), this.SoldOutItemVisible) && (this.GoodsData.CheckIfMonthCardItem() ? this
            .SoldOutTextData.SetData(new LguiUtil_1.TableTextArgNew("MonthlyCardMax")) : this
            .SoldOutTextData.SetData(new LguiUtil_1.TableTextArgNew("SoldOut")))
    }
    UpdateQualityData() {
        var t;
        this.GoodsData && (t = this.GoodsData.GetItemData()) && (t = ModelManager_1.ModelManager.PayShopModel
            .GetPayShopItemQualitySpriteByItemIdAndQuality(t.ItemId, t.Quality), this.QualitySpritePath = t)
    }
    UpdateItemIconData() {
        this.GoodsData && (this.ItemId = this.GoodsData.GetGoodsData()
            .ItemId)
    }
    UpdateBuyLimitCountText() {
        var t;
        this.GoodsData && ((t = this.GoodsData.GetShopTipsText()) && !StringUtils_1.StringUtils.IsEmpty(t) ? (
                this.BuyLimitCountTextVisible = !0, this.BuyLimitCountTextData.SetContent(t)) : this
            .BuyLimitCountTextVisible = !1)
    }
    UpdateRedDot() {
        this.GoodsData && (this.RedDotVisible = this.GoodsData.GetIfNeedRemind())
    }
    UpdateLabel() {
        var t;
        this.GoodsData && (t = this.GoodsData.GetDiscountLabel(), this.LabelVisible = 0 < t && this.GoodsData
            .InLabelShowTime(), this.LabelVisible) && (t = ConfigManager_1.ConfigManager.PayShopConfig
            .GetShopDiscountLabel(t), this.LabelTextData.SetData(new LguiUtil_1.TableTextArgNew(t)))
    }
    UpdateLeftTime() {
        var t, i;
        this.GoodsData && (t = (i = this.GoodsData.GetCountDownData())[0], i = i[1], this.LeftTimeItemVisible =
            void 0 !== i && 2 !== t, this.LeftTimeItemVisible) && ("string" == typeof i ? this
            .LeftTimeTextData.SetContent(i) : this.LeftTimeTextData.SetData(new LguiUtil_1.TableTextArgNew(i
                .TextId, i.TimeValue)))
    }
    UpdateReSell() {
        var t;
        this.GoodsData && (t = this.GoodsData.GetResellText(), this.ReSellItemVisible = void 0 !== t && !
            StringUtils_1.StringUtils.IsEmpty(t), this.ReSellItemVisible) && (t = ConfigManager_1
            .ConfigManager.TextConfig.GetTextById(t), this.ReSellTextData.SetContent(t))
    }
    UpdateRaycastTarget() {
        this.RaycastTarget = !0
    }
    UpdateBottomBgVisible() {
        this.BottomBgVisible = !0
    }
    OnBuyButtonClick() {
        this.GoodsData && GameplayShopUtil_1.GameplayShopUtil.OpenExchangePopView(this.GoodsData)
    }
    UpdateFromPayShopGoods(t) {
        this.GoodsData = t, this.UpdatePriceData(), this.UpdateItemName(), this.UpdateDiscountData(), this
            .UpdateLockData(), this.UpdateSoldOutData(), this.UpdateQualityData(), this.UpdateItemIconData(),
            this.UpdateBuyLimitCountText(), this.UpdateRedDot(), this.UpdateLabel(), this.UpdateLeftTime(), this
            .UpdateReSell(), this.UpdateRaycastTarget(), this.UpdateBottomBgVisible()
    }
}
exports.CommonGameplayShopItemProxy = CommonGameplayShopItemProxy;
//# sourceMappingURL=CommonGameplayShopItemProxy.js.map
