"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballShopExchangePopViewProxy = void 0;
const MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../../Core/Net/Net"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    AbstractGameplayShopExchangePopViewProxy_1 = require(
        "../../../../../Module/PayShop/GameplayShop/Data/AbstractGameplayShopExchangePopViewProxy"),
    ScrollingTipsController_1 = require("../../../../../Module/ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../../../../Module/Util/LguiUtil"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    PinballShopItem_1 = require("../View/Shop/PinballShopItem"),
    PinballExchangeShopItemProxy_1 = require("./PinballExchangeShopItemProxy");
class PinballShopExchangePopViewProxy extends AbstractGameplayShopExchangePopViewProxy_1
    .AbstractGameplayShopExchangePopViewProxy {
        constructor() {
            super(...arguments), this.GoodsData = void 0, this.ShopItemProxy = void 0, this.ShopItem = void 0
        }
        UpdateShopItemData() {
            var t;
            this.GoodsData && ((t = new PinballExchangeShopItemProxy_1.PinballExchangeShopItemProxy)
                .UpdateFromPayShopGoods(this.GoodsData), this.ShopItemProxy = t)
        }
        UpdateShopItemResource() {
            this.ShopItemResource = "UiItem_CatapultStoryShopItem"
        }
        UpdateTipTitleItem() {
            var t;
            this.GoodsData && (t = this.GoodsData.GetBuyLimitText(), this.TipTitleItemVisible = !StringUtils_1
                .StringUtils.IsEmpty(t), this.TipTitleItemVisible) && this.LimitTextData.SetData(new LguiUtil_1
                .TableTextArgNew(t))
        }
        UpdateCurrency() {
            var t;
            this.GoodsData && (t = this.GoodsData.GetPriceData()
                .CurrencyId, this.CurrencyId = t, this.CurrencyIdList = [t], this.CurrencyItemResourceId =
                "UiItem_CostBtn")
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
                .AttributesDescription, this.DescribeTextData.SetData(new LguiUtil_1.TableTextArgNew(t)))
        }
        UpdateLeftTime() {
            this.LeftTimeItemVisible = !1, this.LeftTimeTextVisible = !1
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
        UpdateLimitTextData() {
            var t;
            this.GoodsData && (t = this.GoodsData.GetBuyLimitText(), this.LimitTextItemVisible = !StringUtils_1
                .StringUtils.IsEmpty(t), this.LimitTextItemVisible) && this.LimitTextData.SetContent(t)
        }
        UpdateFromPayShopGoods(t) {
            this.GoodsData = t, this.UpdateShopItemData(), this.UpdateShopItemResource(), this.UpdateTipTitleItem(),
                this.UpdateCurrency(), this.UpdatePrice(), this.UpdateDescribeText(), this.UpdateLeftTime(), this
                .UpdateLimitTextData(), this.UpdateLockData(), this.UpdateMaxBuyCount(), this
                .UpdateExchangeTableTextId()
        }
        OnConfirmButtonClick(i) {
            var t;
            this.GoodsData && (this.CheckMoneyEnough() ? this.SendBuyRequest((t, e) => {
                t && UiManager_1.UiManager.CloseViewById(i)
            }) : (t = this.GoodsData.GetGoodsData(), t = ConfigManager_1.ConfigManager.InventoryConfig
                .GetItemConfigData(t.Price.Id), t = new LguiUtil_1.TableTextArgNew(t.Name),
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("ShopResourceNotEnough", t)))
        }
        SendBuyRequest(i) {
            if (this.GoodsData) {
                const r = this.GoodsData.GetGoodsData();
                var t = Protocol_1.Aki.Protocol.hls.create();
                t.s5n = r.Id, t.m9n = this.BuyCount, t.K7n = ModelManager_1.ModelManager.PayShopModel.Version, Net_1
                    .Net.Call(21567, t, t => {
                        var e;
                        t ? t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager
                            .PayShopModel.UpdatePayShopGoodsCount(t.s5n, t.m9n), e = [{
                                s5n: t.s5n,
                                m9n: t.m9n
                            }], EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .ActivityPayShopGoodsBuy, r.ShopId, e, ModelManager_1.ModelManager
                                .PayShopModel.Version), EventSystem_1.EventSystem.Emit(EventDefine_1
                                .EEventName.PayShopGoodsBuy), i?.(!0)) : (ControllerHolder_1
                            .ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 26207), i?.(!
                                1)) : i?.(!1)
                    })
            }
        }
        CheckConfirmButtonCanInteract() {
            var t, e, i, r;
            return !!this.GoodsData && (t = this.GoodsData.IfCanBuy(), e = this.GoodsData.GetPriceData()
                .Enough, i = this.GoodsData.IsLocked(), r = this.GoodsData.IsSoldOut(), t) && e && !i && !r
        }
        ShopItemCreate() {
            return this.ShopItem = new PinballShopItem_1.PinballShopItem, this.ShopItem
        }
        ShopItemRefresh() {
            var t = this.ShopItem,
                e = this.ShopItemProxy;
            t && e && (t.RefreshByData(e), t.HideItemCost(), t.SetItemFrameVisible(!1))
        }
        CheckMoneyEnough() {
            var t, e;
            return !!this.GoodsData && (e = (t = this.GoodsData.GetGoodsData())
                .Price.Id, ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) >= t
                .GetNowPrice() * this.BuyCount)
        }
        OnResellTimeRefresh() {
            this.UpdateLeftTime(), this.UpdateLockData()
        }
        UpdateMaxBuyCount() {
            if (this.GoodsData) {
                var e = this.GoodsData.GetGoodsData();
                if (e) {
                    var i = e.Price.Id,
                        i = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(i),
                        i = Math.trunc(i / e.GetNowPrice());
                    let t = 0;
                    t = e.HasBuyLimit() ? Math.min(e.GetRemainingCount(), i) : i, e.HasOnceBuyLimit() && (t = Math
                        .min(t, e.OnceBuyLimit));
                    var i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e.ItemId),
                        r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e.ItemId);
                    i && 1 === r && i.ShowTypes.includes(30) && (t = 1), i.ShowTypes.includes(30) && (r =
                        ModelManager_1.ModelManager.RoleModel.GetResonantItemRoleId(e.ItemId), i = 0 === (i =
                            ModelManager_1.ModelManager.RoleModel.GetRoleLeftResonantCountWithInventoryItem(r[
                                0])) ? 1 : i, t = t > i ? i : t), this.MaxBuyCount = t
                }
            }
        }
        UpdateExchangeTableTextId() {
            this.ExchangeTableTextId = ""
        }
    }
exports.PinballShopExchangePopViewProxy = PinballShopExchangePopViewProxy;
//# sourceMappingURL=PinballShopExchangePopViewProxy.js.map
