"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlShopExchangePopViewProxy = void 0;
const MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
CommonGameplayShopExchangePopViewProxy_1 = require("../../../../../PayShop/GameplayShop/Data/CommonGameplayShopExchangePopViewProxy");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlExchangeShopItem_1 = require("./DangoBrawlExchangeShopItem");
DangoBrawlExchangeShopItemProxy_1 = require("./DangoBrawlExchangeShopItemProxy");
class DangoBrawlShopExchangePopViewProxy extends CommonGameplayShopExchangePopViewProxy_1.CommonGameplayShopExchangePopViewProxy
{
    UpdateFromPayShopGoods(e)
    {
        super.UpdateFromPayShopGoods(e);
        this.UpdateMaxBuyCount();
        this.ZHM()
    }
    UpdateShopItemData()
    {
        var e;
        this.GoodsData && ((e = new DangoBrawlExchangeShopItemProxy_1.DangoBrawlExchangeShopItemProxy).UpdateFromPayShopGoods(this.GoodsData); this.ShopItemProxy = e; this.UpdateShopItemResource())
    }
    UpdateShopItemResource()
    {
        this.ShopItemResource = "UiItem_DangoBrawlActShopItem"
    }
    UpdateTipTitleItem()
    {
        var e, a, t;
        this.GoodsData?.IsLimitGoods() ? (a = (e = this.GoodsData.GetGoodsData()).BuyLimit - e.BoughtCount; t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(DangoBrawlDefine_1.EDangoBrawlTextKey.ActShopLimitBuy); t = StringUtils_1.StringUtils.Format(t, a.toString(), e.BuyLimit.toString()); this.TipTitleItemVisible = !StringUtils_1.StringUtils.IsEmpty(t); this.LimitTextItemVisible = this.TipTitleItemVisible; this.LimitTextItemVisible && this.LimitTextData.SetContent(t)) : (this.TipTitleItemVisible = !1; this.LimitTextItemVisible = !1)
    }
    ShopItemCreate()
    {
        return this.ShopItem = new DangoBrawlExchangeShopItem_1.DangoBrawlExchangeShopItem;
        this.ShopItem
    }
    ShopItemRefresh()
    {
        this.ShopItem instanceof DangoBrawlExchangeShopItem_1.DangoBrawlExchangeShopItem && this.ShopItemProxy instanceof DangoBrawlExchangeShopItemProxy_1.DangoBrawlExchangeShopItemProxy && this.ShopItem.RefreshByData(this.ShopItemProxy)
    }
    UpdateMaxBuyCount()
    {
        var a = this.GoodsData?.GetGoodsData();
        if (a)
        {
            var t = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(a.Price.Id);
            i = a.GetNowPrice();
            t = 0 < i ? Math.floor(t / i) : Number.MAX_SAFE_INTEGER;
            let e = a.HasBuyLimit() ? Math.min(a.GetRemainingCount(), t) : t;
            a.HasOnceBuyLimit() && (e = Math.min(e, a.OnceBuyLimit));
            var i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(a.ItemId);
            t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(a.ItemId);
            i && 1 === t && i.ShowTypes?.includes(4) && (e = 1), i?.ShowTypes?.includes(4) && (t = ModelManager_1.ModelManager.RoleModel.GetResonantItemRoleId(a.ItemId); i = 0 === (i = ModelManager_1.ModelManager.RoleModel.GetRoleLeftResonantCountWithInventoryItem(t[0])) ? 1 : i; e = Math.min(e, i));
            this.MaxBuyCount = e
        }
    }
    ZHM()
    {
        var e;
        this.LeftTimeItemVisible && (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime") ?? "", StringUtils_1.StringUtils.IsEmpty(e) || StringUtils_1.StringUtils.IsEmpty(this.LeftTimeTextData.Content) || (this.LeftTimeTextData.SetContent(StringUtils_1.StringUtils.Format(e; this.LeftTimeTextData.Content)); this.LeftTimeTextVisible = !0))
    }
}
exports.DangoBrawlShopExchangePopViewProxy = DangoBrawlShopExchangePopViewProxy;
//# sourceMappingURL=DangoBrawlShopExchangePopViewProxy.js.map
