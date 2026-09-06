"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlShopItemProxy = void 0;
const StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiManager_1 = require("../../../../../../Ui/UiManager");
CommonGameplayShopItemProxy_1 = require("../../../../../PayShop/GameplayShop/Data/CommonGameplayShopItemProxy");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
class DangoBrawlShopItemProxy extends CommonGameplayShopItemProxy_1.CommonGameplayShopItemProxy
{
    constructor()
    {
        super(...arguments);
        this.LimitCountAlpha = .7;
        this.ActivityId = 0;
        this.QualityTexturePath = ""
    }
    UpdatePriceData()
    {
        var a;
        super.UpdatePriceData();
        this.GoodsData && (a = this.GoodsData.GetPriceData(); this.NowPriceTextColor = a.OwnNumber() < a.NowPrice ? DangoBrawlShopItemProxy.zYo : DangoBrawlShopItemProxy.Eye)
    }
    UpdateBuyLimitCountText()
    {
        var a, e, o;
        this.GoodsData && (this.GoodsData.IsLimitGoods() ? (e = (a = this.GoodsData.GetGoodsData()).BuyLimit - a.BoughtCount; o = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(DangoBrawlDefine_1.EDangoBrawlTextKey.ActShopLimitBuy); this.BuyLimitCountTextVisible = !0; this.BuyLimitCountTextData.SetContent(StringUtils_1.StringUtils.Format(o, e.toString(), a.BuyLimit.toString()))) : this.BuyLimitCountTextVisible = !1)
    }
    UpdateQualityData()
    {
        var a;
        this.GoodsData && (a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemQualityConfigById(this.GoodsData.GetItemData().Quality)) && (this.QualityTexturePath = a.ShopItemIcon)
    }
    OnBuyButtonClick()
    {
        this.GoodsData && Promise.resolve().then(() => require("./DangoBrawlShopExchangePopViewProxy")).then((
        {
            DangoBrawlShopExchangePopViewProxy: a
        }) =>
        {
            a = new a;
            a.UpdateFromPayShopGoods(this.GoodsData), UiManager_1.UiManager.OpenView("DangoBrawlShopExchangePopView", a)
        })
    }
}(exports.DangoBrawlShopItemProxy = DangoBrawlShopItemProxy).Eye = "3b3742";
DangoBrawlShopItemProxy.zYo = "9c4242";
//# sourceMappingURL=DangoBrawlShopItemProxy.js.map
