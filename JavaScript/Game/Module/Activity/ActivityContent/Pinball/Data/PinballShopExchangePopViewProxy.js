"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballShopExchangePopViewProxy = void 0;
const MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    AbstractGameplayShopExchangePopViewProxy_1 = require("../../../../../Module/PayShop/GameplayShop/Data/AbstractGameplayShopExchangePopViewProxy"),
    ScrollingTipsController_1 = require("../../../../../Module/ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../../../../Module/Util/LguiUtil"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    PinballShopItem_1 = require("../View/Shop/PinballShopItem"),
    PinballExchangeShopItemProxy_1 = require("./PinballExchangeShopItemProxy");
class PinballShopExchangePopViewProxy extends AbstractGameplayShopExchangePopViewProxy_1.AbstractGameplayShopExchangePopViewProxy {
    constructor() {
        super(...arguments), this.GoodsData = void 0, this.ShopItemProxy = void 0, this.ShopItem = void 0
    }
    UpdateShopItemData() {
        var t;
        this.GoodsData && ((t = new PinballExchangeShopItemProxy_1.PinballExchangeShopItemProxy).UpdateFromPayShopGoods(this.GoodsData), this.ShopItemProxy = t)
    }
    UpdateShopItemResource() {
        this.ShopItemResource = "UiItem_CatapultStoryShopItem"
    }
    UpdateTipTitleItem() {
        var t;
        this.GoodsData && (t = this.GoodsData.GetBuyLimitText(), this.TipTitleItemVisible = !StringUtils_1.StringUtils.IsEmpty(t), this.TipTitleItemVisible) && this.LimitTextData.SetData(new LguiUtil_1.TableTextArgNew(t))
    }
    UpdateCurrency() {
        var t;
        this.GoodsData && (t = this.GoodsData.GetPriceData().CurrencyId, this.CurrencyId = t, this.CurrencyIdList = [t])
    }
    UpdatePrice() {
        var t;
        this.GoodsData && (t = this.GoodsData.GetGoodsData().GetNowPrice(), this.Price = t)
    }
    UpdateDescribeText() {
        var t;
        this.GoodsData && (t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.GoodsData.GetGoodsData().ItemId).AttributesDescription, t = new LguiUtil_1.TableTextArgNew(t), this.DescribeTextData.SetData(t))
    }
    UpdateLeftTime() {
        this.LeftTimeItemVisible = !1, this.LeftTimeTextVisible = !1
    }
    UpdateLockData() {
        var t;
        if (this.GoodsData)
            if (this.GoodsData.GetIfNeedExtraLimitText())(t = this.GoodsData.GetExtraLimitText()) ? (this.LockItemVisible = !0, this.LockTextData.SetData(new LguiUtil_1.TableTextArgNew(t))) : this.LockItemVisible = !1;
            else if (this.CheckMoneyEnough())
            if (this.GoodsData.GetCountDownData()[1]) {
                const i = this.GoodsData.GetExchangePopViewResellText();
                StringUtils_1.StringUtils.IsEmpty(i) ? this.LockItemVisible = !1 : (this.LockItemVisible = !0, this.LockTextData.SetData(new LguiUtil_1.TableTextArgNew(i)))
            } else this.LockItemVisible = !1;
        else {
            this.LockItemVisible = !0;
            const i = this.GoodsData.GetExchangePopViewResellText();
            void(StringUtils_1.StringUtils.IsEmpty(i) ? (t = this.$Dg(), this.LockTextData.SetData(new LguiUtil_1.TableTextArgNew("CurrencyNotEnough", t))) : this.LockTextData.SetData(new LguiUtil_1.TableTextArgNew(i)))
        }
    }
    $Dg() {
        var t;
        return this.GoodsData ? (t = this.GoodsData.GetPriceData().CurrencyId, t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t), MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name) ?? "") : ""
    }
    UpdateLimitTextData() {
        var t;
        this.GoodsData && (t = this.GoodsData.GetBuyLimitText(), this.LimitTextItemVisible = !StringUtils_1.StringUtils.IsEmpty(t), this.LimitTextItemVisible) && this.LimitTextData.SetContent(t)
    }
    UpdateFromPayShopGoods(t) {
        this.GoodsData = t, this.UpdateShopItemData(), this.UpdateShopItemResource(), this.UpdateTipTitleItem(), this.UpdateCurrency(), this.UpdatePrice(), this.UpdateDescribeText(), this.UpdateLeftTime(), this.UpdateLimitTextData(), this.UpdateLockData(), this.UpdateMaxBuyCount(), this.UpdateExchangeTableTextId()
    }
    OnConfirmButtonClick(e) {
        var t;
        this.GoodsData && (this.CheckMoneyEnough() ? this.SendBuyRequest((t, i) => {
            t && UiManager_1.UiManager.CloseViewById(e)
        }) : (t = this.GoodsData.GetGoodsData(), t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t.Price.Id), t = new LguiUtil_1.TableTextArgNew(t.Name), ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("ShopResourceNotEnough", t)))
    }
    SendBuyRequest(t) {
        var i, e;
        this.GoodsData && (i = this.GoodsData.GetGoodsData(), (e = new Array).push(new Protocol_1.Aki.Protocol.IIg({
            s5n: i.Id,
            m9n: this.BuyCount
        })), ControllerHolder_1.ControllerHolder.PayShopController.ActivityPayShopBuyRequest(e, t))
    }
    CheckConfirmButtonCanInteract() {
        var t, i, e, r;
        return !!this.GoodsData && (t = this.GoodsData.IfCanBuy(), i = this.GoodsData.GetPriceData().Enough, e = this.GoodsData.IsLocked(), r = this.GoodsData.IsSoldOut(), t) && i && !e && !r
    }
    ShopItemCreate() {
        return this.ShopItem = new PinballShopItem_1.PinballShopItem, this.ShopItem
    }
    ShopItemRefresh() {
        var t = this.ShopItem,
            i = this.ShopItemProxy;
        t && i && (t.RefreshByData(i), t.HideItemCost(), t.SetItemFrameVisible(!1))
    }
    CheckMoneyEnough() {
        var t, i;
        return !!this.GoodsData && (i = (t = this.GoodsData.GetGoodsData()).Price.Id, ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(i) >= t.GetNowPrice() * this.BuyCount)
    }
    OnResellTimeRefresh() {
        this.UpdateLeftTime(), this.UpdateLockData()
    }
    UpdateMaxBuyCount() {
        var t;
        this.GoodsData && (t = this.GoodsData.GetGoodsData()) && (this.MaxBuyCount = t.GetRemainingCount())
    }
    UpdateExchangeTableTextId() {
        var t;
        this.GoodsData && (t = this.GoodsData.GetRemainingData(), this.ExchangeTableTextId = t ? t.TextId : "")
    }
}
exports.PinballShopExchangePopViewProxy = PinballShopExchangePopViewProxy;
//# sourceMappingURL=PinballShopExchangePopViewProxy.js.map