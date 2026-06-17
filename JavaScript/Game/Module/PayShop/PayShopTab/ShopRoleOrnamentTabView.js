"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ShopRoleOrnamentTabView = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ShopRoleOrnamentData_1 = require("../../Ornament/ShopRoleOrnamentData"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class ShopRoleOrnamentTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this._3i = 0, this.bD = 0, this.eGe = void 0, this.oWi = () =>
            new RoleOrnamentItemContent
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this._3i = this.ExtraParams, this.bD = this.Params, this.eGe = new GenericLayout_1.GenericLayout(this
            .GetHorizontalLayout(0), this.oWi)
    }
    OnBeforeShow() {
        this.v4e()
    }
    v4e() {
        var t = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(this._3i, this.bD),
            e = new Array;
        for (const r of t) {
            var i = new SkinItemContentData,
                s = ShopRoleOrnamentData_1.ShopRoleOrnamentData.Create(r);
            i.ShopRoleOrnamentData = s, i.AllData = t, e.push(i)
        }
        this.eGe.RefreshByData(e, void 0, !0)
    }
    RefreshView(t) {}
}
exports.ShopRoleOrnamentTabView = ShopRoleOrnamentTabView;
class SkinItemContentData {
    constructor() {
        this.ShopRoleOrnamentData = void 0, this.AllData = []
    }
}
class RoleOrnamentItemContent extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.$8i = void 0, this.zSl = () => {
            (this.$8i?.GetPayShopGoods())
            ?.SaveRemindState(TimeUtil_1.TimeUtil.GetServerTime()), this.$8i && this.HEl(this.$8i), this
                .$8i && UiManager_1.UiManager.OpenView("RoleOrnamentShowView", {
                    OrnamentId: this.$8i.GetItemId(),
                    BuyDetailData: this.$8i
                })
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIText],
            [10, UE.UITexture],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UITexture],
            [15, UE.UITexture],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIText],
            [20, UE.UITexture],
            [21, UE.UIItem],
            [22, UE.UITexture],
            [23, UE.UIText],
            [24, UE.UIItem],
            [25, UE.UIItem],
            [26, UE.UIItem],
            [27, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.zSl]
        ]
    }
    Refresh(t, e, i) {
        t = t.ShopRoleOrnamentData;
        this.$8i = t, this.Zke(t), this.eyl(t), this.tyl(t), this.iyl(t), this.ryl(t), this.oyl(t), this.nyl(t),
            this.syl(t), this.FEl(t), this.VEl(t), this.HEl(t), this.JSl(t), this.nbl(t), this.f7l(t), this.CK1(
                t), this.KWt(t), this.Jvp(t)
    }
    KWt(t) {
        var e, i = this.GetItem(21);
        (t = t && (0 < (t = t.GetOtherReward())
            .length ? t[0] : void 0)) ? (e = t[0].ItemId, t = t[1], this.GetItem(27)
            .SetUIActive(!0), i.SetUIActive(!0), this.SetItemIcon(this.GetTexture(22), e), e = "x" + t, this
            .GetText(23)
            .SetText(e)) : i.SetUIActive(!1)
    }
    f7l(t) {
        this.GetItem(17)
            .SetUIActive(!1), this.GetItem(16)
            .SetUIActive(!1)
    }
    HEl(t) {
        t = t.GetCurrentGoodsData()
            .GetIfNeedRemind();
        this.GetItem(13)
            .SetUIActive(t)
    }
    FEl(t) {
        t = t.GetIfCanBuy();
        this.GetItem(11)
            .SetUIActive(t)
    }
    VEl(t) {
        t = !t.GetIfCanBuy();
        this.GetItem(12)
            .SetUIActive(t)
    }
    Zke(t) {
        t = t.GetRoleOrnamentData()
            .GetPreviewTextureInPayShop();
        this.SetTextureByPath(t, this.GetTexture(1))
    }
    ryl(t) {
        t ? !t.GetIfDirect() && (t = t.GetPriceData()
                .OriginalPrice) ? (this.GetText(6)
                .SetUIActive(!0), this.GetText(6)
                .SetText(`<s>${t.toString()}</s>`)) : this.GetText(6)
            .SetUIActive(!1) : this.GetText(6)
            .SetText("")
    }
    iyl(t) {
        var e;
        t ? t.GetIfDirect() ? (e = t.GetDirectPriceText(), this.GetText(5)
                .SetText(e)) : (e = t.GetPriceData()
                .NowPrice, this.GetText(5)
                .SetText(e.toString())) : this.GetText(5)
            .SetText("")
    }
    syl(t) {
        var e;
        t ? (e = t.GetIfDirect(), this.GetTexture(10)
                .SetUIActive(!e), e || (e = t.GetPriceData(), this.SetItemIcon(this.GetTexture(10), e
                    .CurrencyId))) : this.GetTexture(10)
            .SetUIActive(!1)
    }
    eyl(t) {
        t = t.GetPayShopGoods()
            .GetShopTipsText();
        this.GetText(3)
            .SetText(t)
    }
    tyl(t) {
        t = t.GetRoleOrnamentData()
            .GetTitleName();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t)
    }
    oyl(t) {
        var e;
        (t = t && t.GetDiscountTimeData()) ? (this.GetItem(7)
            .SetUIActive(!0), e = this.GetText(9), "string" == typeof t ? e.SetText(t) : LguiUtil_1.LguiUtil
            .SetLocalText(e, t.TextId, t.TimeValue)) : this.GetItem(7)
            .SetUIActive(!1)
    }
    Jvp(t) {
        var e = this.GetText(9);
        t ? (t = t.GetCurrentGoodsData())
            .HasDiscount() || (t.InUnPermanentSellTime() ? (this.GetItem(24)
                .SetUIActive(!1), this.GetItem(7)
                .SetUIActive(!0), e.SetUIActive(!0), "string" == typeof (t = t.GetEndTimeRemainData()) ? e
                .SetText(t) : LguiUtil_1.LguiUtil.SetLocalText(e, t.TextId, t.TimeValue)) : e.SetUIActive(!
                1)) : e.SetUIActive(!1)
    }
    nyl(t) {
        t ? (t = t.GetDiscountText(), this.GetItem(7)
                .SetUIActive("" !== t), this.GetText(8)
                .SetText(t)) : this.GetItem(7)
            .SetUIActive(!1)
    }
    JSl(t) {
        t ? (t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_ShopRoleItemBg"), this
                .SetTextureByPath(t, this.GetTexture(14))) : this.GetTexture(14)
            .SetUIActive(!1)
    }
    nbl(t) {
        t ? (t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_ShopRoleItemTopBg"), this
                .SetTextureByPath(t, this.GetTexture(15))) : this.GetTexture(15)
            .SetUIActive(!1)
    }
    CK1(t) {
        var e;
        !t || void 0 === (e = t.GetCurrentGoodsData()
                .GetAvailableCouponItem()) ? this.GetItem(18)
            .SetUIActive(!1) : (this.GetItem(18)
                .SetUIActive(!0), t = t.GetCurrentGoodsData()
                .GetAvailableCouponDiscount(), this.GetText(19)
                .SetText("-" + t), this.SetTextureByPath(e.GetConfig()
                    .IconSmall, this.GetTexture(20)))
    }
}
//# sourceMappingURL=ShopRoleOrnamentTabView.js.map
