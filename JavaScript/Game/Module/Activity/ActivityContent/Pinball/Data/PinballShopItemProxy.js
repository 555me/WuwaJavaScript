"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballShopItemProxy = void 0;
const StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CommonGameplayShopItemProxy_1 = require(
        "../../../../../Module/PayShop/GameplayShop/Data/CommonGameplayShopItemProxy"),
    LguiUtil_1 = require("../../../../../Module/Util/LguiUtil"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    PinballShopExchangePopViewProxy_1 = require("./PinballShopExchangePopViewProxy");
class PinballShopItemProxy extends CommonGameplayShopItemProxy_1.CommonGameplayShopItemProxy {
    constructor() {
        super(...arguments), this.BigItemIconTexturePath = "", this.BigItemIconVisible = !1, this
            .ItemBgItemVisible = !0
    }
    UpdateQualityData() {
        var i;
        this.GoodsData && (i = this.GoodsData.GetItemData()) && (i = ModelManager_1.ModelManager.PayShopModel
            .GetPayShopItemQualitySpriteByItemIdAndQuality(i.ItemId, i.Quality), this.QualitySpritePath = i)
    }
    UpdateItemIconData() {
        this.GoodsData && (this.ItemId = this.GoodsData.GetGoodsData()
            .ItemId)
    }
    UpdateItemName() {
        if (this.GoodsData) {
            var i = this.GoodsData.GetGoodsData()
                ?.ItemId ?? 0;
            if (30 === ConfigManager_1.ConfigManager.InventoryConfig?.GetItemDataTypeByConfigId(i)) {
                i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballWeaponConfigById(i);
                if (i) return void this.ItemNameTextData.SetData(new LguiUtil_1.TableTextArgNew(i.Name))
            }
            super.UpdateItemName()
        }
    }
    UpdateBuyLimitCountText() {
        var i;
        this.GoodsData && ((i = this.GoodsData.GetShopTipsText()) && !StringUtils_1.StringUtils.IsEmpty(i) ? (
                this.BuyLimitCountTextVisible = !0, this.BuyLimitCountTextData.SetContent(i)) : this
            .BuyLimitCountTextVisible = !1)
    }
    UpdateLabel() {
        var i;
        this.GoodsData && (i = this.GoodsData.GetDiscountLabel(), this.LabelVisible = 0 < i && this.GoodsData
            .InLabelShowTime(), this.LabelVisible) && (i = ConfigManager_1.ConfigManager.PayShopConfig
            .GetShopDiscountLabel(i), this.LabelTextData.SetData(new LguiUtil_1.TableTextArgNew(i)))
    }
    UpdateRedDot() {
        var i;
        this.GoodsData && (i = this.GoodsData.GetIfNeedRemind(), this.RedDotVisible = i)
    }
    UpdateLeftTime() {
        var i, t;
        this.GoodsData && (i = (t = this.GoodsData.GetCountDownData())[0], t = t[1], this.LeftTimeItemVisible =
            void 0 !== t && 2 !== i, this.LeftTimeItemVisible) && ("string" == typeof t ? this
            .LeftTimeTextData.SetContent(t) : this.LeftTimeTextData.SetData(new LguiUtil_1.TableTextArgNew(t
                .TextId, t.TimeValue)))
    }
    UpdateReSell() {
        var i;
        this.GoodsData && (i = this.GoodsData.GetResellText(), this.ReSellItemVisible = void 0 !== i && !
            StringUtils_1.StringUtils.IsEmpty(i), this.ReSellItemVisible) && (i = ConfigManager_1
            .ConfigManager.TextConfig.GetTextById(i), this.ReSellTextData.SetContent(i))
    }
    OnBuyButtonClick() {
        var i;
        this.GoodsData && ((i = new PinballShopExchangePopViewProxy_1.PinballShopExchangePopViewProxy)
            .UpdateFromPayShopGoods(this.GoodsData), UiManager_1.UiManager.OpenView(
                "PinballExchangePopView", i))
    }
    UpdateFromPayShopGoods(i) {
        this.GoodsData = i, this.UpdatePriceData(), this.UpdateItemName(), this.UpdateDiscountData(), this
            .UpdateLockData(), this.UpdateSoldOutData(), this.UpdateQualityData(), this.UpdateItemIconData(),
            this.UpdateBuyLimitCountText(), this.UpdateRedDot(), this.UpdateLabel(), this.UpdateLeftTime(), this
            .UpdateReSell(), this.UpdateRaycastTarget(), this.UpdateBottomBgVisible()
    }
}
exports.PinballShopItemProxy = PinballShopItemProxy;
//# sourceMappingURL=PinballShopItemProxy.js.map
