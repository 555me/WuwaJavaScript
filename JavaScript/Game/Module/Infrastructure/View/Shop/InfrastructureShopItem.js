"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrastructureShopItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    InfrastructureDefine_1 = require("../../InfrastructureDefine");
class InfrastructureShopItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.P6m = () => {
            this.Pe.IfCanBuy() ? ControllerHolder_1.ControllerHolder.PayShopController.OpenBuyViewByGoodsId(
                this.Pe) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "JijianTask_Rewardsunlocked")
        }
    }
    get A6m() {
        return this.Pe?.ConvertToPayShopBaseSt()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UITexture],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.P6m]
        ]
    }
    Refresh(e) {
        this.Pe = e, this.Aqe(), this.k3i(), this.F3i(), this.iFi(), this.B3i()
    }
    Aqe() {
        var e = this.Pe.ConvertToPayShopBaseSt(),
            r = this.GetTexture(1);
        e.IfRechargeItem ? this.SetTextureByPath(e.StageImage, r) : "" !== e.ShowStageImage ? this
            .SetTextureByPath(e.ShowStageImage, r) : this.SetItemIcon(r, e.ItemId)
    }
    k3i() {
        var e = ConfigManager_1.ConfigManager.InfrastructureConfig.GetItemQualityColor(this.A6m.Quality);
        this.GetSprite(2)
            .SetColor(UE.Color.FromHex(e))
    }
    F3i() {
        this.GetText(4)
            .SetText(this.A6m.ItemName)
    }
    iFi() {
        var e, r, t = this.GetTexture(5);
        this.A6m.IsDirect || 0 === (e = this.A6m.PriceData)
            .NowPrice ? t.SetUIActive(!1) : (t.SetUIActive(!0), this.SetItemIcon(t, e.CurrencyId), (t = this
                    .GetText(6))
                .SetText(e.NowPrice.toString()), r = ModelManager_1.ModelManager.InventoryModel
                .GetItemCountByConfigId(InfrastructureDefine_1.INFR_SHOP_CURRENCY_ID), t.SetChangeColor(r < e
                    .NowPrice, t.changeColor))
    }
    B3i() {
        var e = !this.Pe.IfCanBuy();
        this.GetItem(7)
            .SetUIActive(e), this.GetItem(9)
            .SetUIActive(!1), e ? this.GetText(8)
            .SetText(this.Pe.GetConditionLimitText()) : this.Pe.IsSoldOut() && this.GetItem(9)
            .SetUIActive(!0), this.GetText(11)
            .SetText(this.Pe.GetBuyLimitText())
    }
}
exports.InfrastructureShopItem = InfrastructureShopItem;
//# sourceMappingURL=InfrastructureShopItem.js.map
