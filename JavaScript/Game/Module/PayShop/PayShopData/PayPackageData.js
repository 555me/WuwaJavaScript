"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PayPackageData = void 0;
const Log_1 = require("../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
PlatformSdkManagerNew_1 = require("../../../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
PayShopGoods_1 = require("./PayShopGoods");
PayShopGoodsData_1 = require("./PayShopGoodsData");
DEFAULTCURRENCYKEY = "Default";
class PayPackageData
{
    constructor()
    {
        this.he = "";
        this.vFi = void 0;
        this.Id = 0;
        this.PayId = 0;
        this.ItemId = 0;
        this.ItemCount = 0;
        this.Sort = 0;
        this.BuyLimit = 0;
        this.BoughtCount = 0;
        this.StageImage = "";
        this.ShowStageImage = "";
        this.BeginTime = 0;
        this.EndTime = 0;
        this.UpdateTime = 0;
        this.UpdateType = 0;
        this.ProductId = "";
        this.Amount = "";
        this.TabId = 0;
        this.Type = 3;
        this.IsLock = !1;
        this.IsCanBuy = !0;
        this.IsRemind = !1;
        this.VersionGroupId = 0;
        this.BuyCondition = 0;
        this.CloudGameTime = 0;
        this.CloudGameIcon = "";
        this.CloudGameDesc = "";
        this.LabelId = 0;
        this.LastUpdateTime = 0;
        this.PromotionShow = 0;
        this.CurrencyDiscountTags = new Map;
        this.DisclaimerText = "";
        this.ShopId = 3;
        this.NeedConsoleRulePrompt = !1
    }
    Phrase(t)
    {
        this.Id = t.s5n ?? 0;
        this.PayId = t.sBs ?? 0;
        this.ItemId = t.L8n ?? 0;
        this.ItemCount = t.n9n ?? 0;
        this.Sort = t.cBs ?? 0;
        this.BuyLimit = t.dBs ?? 0;
        this.BoughtCount = t.X7n ?? 0;
        this.StageImage = t._Bs ?? "";
        this.ShowStageImage = t.h2u ?? "";
        this.BeginTime = Number(MathUtils_1.MathUtils.LongToBigInt(t.cps));
        this.EndTime = Number(MathUtils_1.MathUtils.LongToBigInt(t.dps));
        this.UpdateTime = Number(MathUtils_1.MathUtils.LongToBigInt(t.Lxs));
        this.LastUpdateTime = Number(MathUtils_1.MathUtils.LongToBigInt(t.JT_));
        this.UpdateType = Number(t.OAs);
        this.ProductId = t.uBs ?? "";
        this.Amount = t.$6n ?? "";
        this.TabId = t.mBs ?? 0;
        this.Type = t.h5n ?? 3;
        this.IsLock = t.pBs ?? !1;
        this.IsCanBuy = t.Yb_ ?? !0;
        this.IsRemind = t.zb_ ?? !1;
        this.VersionGroupId = t.WT0 ?? 0;
        this.BuyCondition = t.Jb_ ?? [];
        this.CloudGameTime = t.b2_ ?? 0;
        this.CloudGameIcon = t.L2_ ?? "";
        this.CloudGameDesc = t.gxs ?? "";
        this.LabelId = t.uLu ?? 0;
        this.PromotionShow = t.cLu ?? 0;
        this.NeedConsoleRulePrompt = t.DOv ?? !1;
        this.CurrencyDiscountTags.clear();
        for (const s of Object.keys(t.rTd))
        {
            var i = t.rTd[s];
            this.CurrencyDiscountTags.set(s, i)
        }
        this.DisclaimerText = t.Wzd;
        this.ShopId = this.u80(t.tjn);
        this.MFi(), void 0 === this.vFi ? this.vFi = new PayShopGoods_1.PayShopGoods(this.ShopId) : this.vFi.SetPayShopId(this.ShopId);
        this.vFi.SetGoodsData(this.pql());
        this.vFi.SetPayGiftId(this.Id);
        this.ShowInSkinTab() && this.vFi.GetGoodsData()?.SetShowAfterSoldOut(!0)
    }
    u80(t)
    {
        if (void 0 !== t && 0 !== t)
        {
            if (3 === t || 7 === t) return t;
            Log_1.Log.CheckError() && Log_1.Log.Error("Shop", 96, "[礼包商店区分] PayPackageData unknown Proto_ShopId, fallback to GiftBag", ["Id";
this.Id], ["tjn", t])
        }
        return 3
    }
    MFi()
    {
        var t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.ItemId);
        this.he = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name), 1 < this.ItemCount && (t = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById("GoodsName"); t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t); this.he = StringUtils_1.StringUtils.Format(t; this.he; this.ItemCount.toString()))
    }
    ShowInShop()
    {
        return 2 !== this.Type && !this.ShowInSkinTab() && 6 !== this.Type && 7 !== this.Type
    }
    ShowInSkinTab()
    {
        var t = this.vFi;
        return !!t && 8 !== this.Type && (t.CheckIfRoleSkinGoods() || t.CheckIfFlySkinGoods() || t.CheckIfMotorSkinGoods() || t.CheckIfOrnamentGoods())
    }
    GetName()
    {
        return this.he
    }
    GetPayShopGoods()
    {
        return this.vFi
    }
    GetDiscount()
    {
        var t = ModelManager_1.ModelManager.KuroSdkModel.GetQueryProductCurrency(this.PayId.toString());
        return this.CurrencyDiscountTags.has(t) ? this.CurrencyDiscountTags.get(t) : this.CurrencyDiscountTags.has(DEFAULTCURRENCYKEY) ? this.CurrencyDiscountTags.get(DEFAULTCURRENCYKEY) : 0
    }
    HasDiscount()
    {
        return 0 < this.GetDiscount()
    }
    pql()
    {
        var t = new PayShopGoodsData_1.PayShopGoodsData;
        return t.PhraseFromPayPackageData(this), t
    }
    CanShowInShopTab()
    {
        var t = PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()?.NeedConfirmSdkProductInfo();
        if (t && !ModelManager_1.ModelManager.PayItemModel.GetProductInfoByGoodsId(this.ProductId)) return !1;
        return !0
    }
}
exports.PayPackageData = PayPackageData;
//# sourceMappingURL=PayPackageData.js.map
