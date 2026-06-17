"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonGameplayShopExchangePopViewProxy = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GameplayShopItem_1 = require("../ShopItem/GameplayShopItem"),
    AbstractGameplayShopExchangePopViewProxy_1 = require("./AbstractGameplayShopExchangePopViewProxy"),
    CommonGameplayExchangeShopItemProxy_1 = require("./CommonGameplayExchangeShopItemProxy");
class CommonGameplayShopExchangePopViewProxy extends AbstractGameplayShopExchangePopViewProxy_1
    .AbstractGameplayShopExchangePopViewProxy {
        constructor() {
            super(...arguments), this.GoodsData = void 0, this.ShopItemProxy = void 0, this.ShopItem = void 0
        }
        UpdateShopItemData() {
            var t;
            this.GoodsData && ((t = new CommonGameplayExchangeShopItemProxy_1.CommonGameplayExchangeShopItemProxy)
                .UpdateFromPayShopGoods(this.GoodsData), this.ShopItemProxy = t)
        }
        UpdateShopItemResource() {
            this.ShopItemResource = "UiItem_ShopItem"
        }
        UpdateTipTitleItem() {
            var t;
            this.GoodsData && (t = this.GoodsData.GetBuyLimitText(), this.TipTitleItemVisible = !StringUtils_1
                .StringUtils.IsEmpty(t))
        }
        UpdateCurrency() {
            var t;
            this.GoodsData && (t = this.GoodsData.GetPriceData()
                .CurrencyId, this.CurrencyId = t, this.CurrencyIdList = [t])
        }
        UpdatePrice() {
            var t;
            this.GoodsData && (t = this.GoodsData.GetGoodsData()
                .GetNowPrice(), this.Price = t)
        }
        UpdateDescribeText() {
            var t;
            this.GoodsData && (t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.GoodsData
                    .GetGoodsData()
                    .ItemId)
                .AttributesDescription, t = new LguiUtil_1.TableTextArgNew(t), this.DescribeTextData.SetData(t))
        }
        UpdateLeftTime() {
            var t;
            this.GoodsData && (0 === (t = this.GoodsData.GetCountDownData())[2] ? this.LeftTimeItemVisible = !1 : (
                this.LeftTimeTextVisible = 3 === t[0], this.LeftTimeTextVisible && this.LeftTimeTextData
                .SetData(new LguiUtil_1.TableTextArgNew("DownShopItem")), t = t[1], (this
                    .LeftTimeItemVisible = void 0 !== t) && ("string" == typeof t ? this.LeftTimeTextData
                    .SetContent(t) : this.LeftTimeTextData.SetData(new LguiUtil_1.TableTextArgNew(t.TextId,
                        t.TimeValue)))))
        }
        UpdateLockData() {
            var t;
            if (this.GoodsData)
                if (this.GoodsData.GetIfNeedExtraLimitText())(t = this.GoodsData.GetExtraLimitText()) ? (this
                        .LockItemVisible = !0, this.LockTextData.SetData(new LguiUtil_1.TableTextArgNew(t))) : this
                    .LockItemVisible = !1;
                else if (this.CheckMoneyEnough())
                if (this.GoodsData.GetCountDownData()[1]) {
                    const e = this.GoodsData.GetExchangePopViewResellText();
                    StringUtils_1.StringUtils.IsEmpty(e) ? this.LockItemVisible = !1 : (this.LockItemVisible = !0,
                        this.LockTextData.SetData(new LguiUtil_1.TableTextArgNew(e)))
                } else this.LockItemVisible = !1;
            else {
                this.LockItemVisible = !0;
                const e = this.GoodsData.GetExchangePopViewResellText();
                void(StringUtils_1.StringUtils.IsEmpty(e) ? (t = this.$Dg(), this.LockTextData.SetData(
                    new LguiUtil_1.TableTextArgNew("CurrencyNotEnough", t))) : this.LockTextData.SetData(
                    new LguiUtil_1.TableTextArgNew(e)))
            }
        }
        $Dg() {
            var t;
            return this.GoodsData ? (t = this.GoodsData.GetPriceData()
                .CurrencyId, t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t),
                MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name) ?? "") : ""
        }
        UpdateFromPayShopGoods(t) {
            this.GoodsData = t, this.UpdateShopItemData(), this.UpdateShopItemResource(), this.UpdateTipTitleItem(),
                this.UpdateCurrency(), this.UpdatePrice(), this.UpdateDescribeText(), this.UpdateLeftTime(), this
                .UpdateLockData()
        }
        OnConfirmButtonClick(i) {
            var t;
            this.GoodsData && (this.CheckMoneyEnough() ? this.SendBuyRequest((t, e) => {
                t && UiManager_1.UiManager.CloseViewById(i)
            }) : (t = this.GoodsData.GetGoodsData(), t = ConfigManager_1.ConfigManager.InventoryConfig
                .GetItemConfigData(t.Price.Id), t = new LguiUtil_1.TableTextArgNew(t.Name),
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("ShopResourceNotEnough", t)))
        }
        SendBuyRequest(t) {
            var e, i;
            this.GoodsData && (e = this.GoodsData.GetGoodsData(), (i = new Array)
                .push(new Protocol_1.Aki.Protocol.IIg({
                    s5n: e.Id,
                    m9n: this.BuyCount
                })), ControllerHolder_1.ControllerHolder.PayShopController.ActivityPayShopBuyRequest(i, t))
        }
        CheckConfirmButtonCanInteract() {
            var t, e, i, r;
            return !!this.GoodsData && (t = this.GoodsData.IfCanBuy(), e = this.GoodsData.GetPriceData()
                .Enough, i = this.GoodsData.IsLocked(), r = this.GoodsData.IsSoldOut(), t) && e && !i && !r
        }
        ShopItemCreate() {
            return this.ShopItem = new GameplayShopItem_1.GameplayShopItem, this.ShopItem
        }
        ShopItemRefresh() {
            var t = this.ShopItem,
                e = this.ShopItemProxy;
            t && e && t.RefreshByData(e)
        }
        CheckMoneyEnough() {
            var t, e;
            return !!this.GoodsData && (e = (t = this.GoodsData.GetGoodsData())
                .Price.Id, ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) >= t
                .GetNowPrice() * this.BuyCount)
        }
        OnResellTimeRefresh() {}
    }
exports.CommonGameplayShopExchangePopViewProxy = CommonGameplayShopExchangePopViewProxy;
//# sourceMappingURL=CommonGameplayShopExchangePopViewProxy.js.map
