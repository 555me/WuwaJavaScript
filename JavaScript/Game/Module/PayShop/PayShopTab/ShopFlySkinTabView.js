"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ShopFlySkinTabView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    FlySkinBuyDetailViewData_1 = require("../../Skin/Data/FlySkinBuyDetailViewData"),
    ShopFlySkinData_1 = require("../../Skin/Data/ShopFlySkinData"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class ShopFlySkinTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this._3i = 0, this.bD = 0, this.eGe = void 0, this.oWi = () =>
            new FlySkinItemContent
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
        var e = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(this._3i, this.bD),
            t = new Array;
        for (const s of e) {
            var i = new FlySkinItemContentData,
                r = ShopFlySkinData_1.ShopFlySkinData.Create(s);
            i.ShopFlySkinData = r, i.AllData = e, t.push(i)
        }
        this.eGe.RefreshByData(t, void 0, !0)
    }
    RefreshView(e) {}
}
exports.ShopFlySkinTabView = ShopFlySkinTabView;
class FlySkinItemContentData {
    constructor() {
        this.ShopFlySkinData = void 0, this.AllData = []
    }
}
class FlySkinItemContent extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.g31 = void 0, this.NOe = 0, this.zSl = () => {
            var e = this.g31.AllData,
                t = new Array;
            for (const h of e) {
                var i = ShopFlySkinData_1.ShopFlySkinData.Create(h);
                t.push(i)
            }
            var e = FlySkinBuyDetailViewData_1.FlySkinBuyDetailViewData.Create(t),
                r = (e.SetIndex(this.NOe), e.SetPreviewTitle("FlySkinShopTitle_Text"), t[this.NOe]
                    .GetPayShopGoods()),
                s = new LogReportDefine_1.OnClickPayShopItemLogEvent;
            s.i_id = r.GetGoodsId(), s.i_shop_id = r.PayShopId, s.i_tab_id = r.GetGoodsData()
                .TabId, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(s), UiManager_1
                .UiManager.OpenView("FlySkinBuyDetailView", e)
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
            [21, UE.UIItem],
            [22, UE.UITexture],
            [23, UE.UIText],
            [25, UE.UIItem],
            [26, UE.UITexture],
            [27, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.zSl]
        ]
    }
    Refresh(e, t, i) {
        var r = e.ShopFlySkinData;
        this.g31 = e, this.NOe = i, this.Zke(r), this.ZSl(), this.eyl(r), this.tyl(r), this.iyl(r), this.ryl(r),
            this.oyl(r), this.nyl(r), this.syl(r), this.FEl(r), this.VEl(r), this.HEl(r), this.JSl(r), this.nbl(
                r), this.f7l(r), this.KWt(r)
    }
    f7l(e) {
        e = 1 === e.GetFlySkinData()
            .GetSkinGrade();
        this.GetItem(17)
            .SetUIActive(e), this.GetItem(16)
            .SetUIActive(e)
    }
    HEl(e) {
        e = e.GetCurrentGoodsData()
            .GetIfNeedRemind();
        this.GetItem(13)
            .SetUIActive(e)
    }
    FEl(e) {
        e = e.GetIfCanBuy();
        this.GetItem(11)
            .SetUIActive(e)
    }
    VEl(e) {
        e = !e.GetIfCanBuy();
        this.GetItem(12)
            .SetUIActive(e)
    }
    Zke(e) {
        e = e.GetPreviewTextureInPayShop();
        this.SetTextureByPath(e, this.GetTexture(1))
    }
    ZSl() {
        this.GetTexture(2)
            ?.SetUIActive(!1)
    }
    ryl(e) {
        e ? !e.GetIfDirect() && (e = e.GetPriceData()
                .OriginalPrice) ? (this.GetText(6)
                .SetUIActive(!0), this.GetText(6)
                .SetText(`<s>${e.toString()}</s>`)) : this.GetText(6)
            .SetUIActive(!1) : this.GetText(6)
            .SetText("")
    }
    iyl(e) {
        var t;
        e ? e.GetIfDirect() ? (t = e.GetDirectPriceText(), this.GetText(5)
                .SetText(t)) : (t = e.GetPriceData()
                .NowPrice, this.GetText(5)
                .SetText(t.toString())) : this.GetText(5)
            .SetText("")
    }
    syl(e) {
        var t;
        e ? (t = e.GetIfDirect(), this.GetTexture(10)
                .SetUIActive(!t), t || (t = e.GetPriceData(), this.SetItemIcon(this.GetTexture(10), t
                    .CurrencyId))) : this.GetTexture(10)
            .SetUIActive(!1)
    }
    eyl(e) {
        e = e.GetPayShopGoods()
            .GetShopTipsText();
        this.GetText(3)
            .SetText(e)
    }
    tyl(e) {
        e = e.GetPayShopGoods()
            .GetItemData()
            .Name;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e)
    }
    oyl(e) {
        var t;
        (e = e && e.GetDiscountTimeData()) ? (this.GetItem(7)
            .SetUIActive(!0), t = this.GetText(9), "string" == typeof e ? t.SetText(e) : LguiUtil_1.LguiUtil
            .SetLocalText(t, e.TextId, e.TimeValue)) : this.GetItem(7)
            .SetUIActive(!1)
    }
    nyl(e) {
        e ? (e = e.GetDiscountText(), this.GetItem(7)
                .SetUIActive("" !== e), this.GetText(8)
                .SetText(e)) : this.GetItem(7)
            .SetUIActive(!1)
    }
    JSl(e) {
        e ? (e = 1 === e.GetFlySkinData()
                .GetSkinGrade() ? "T_ShopRoleItemBg1" : "T_ShopRoleItemBg", e = ConfigManager_1.ConfigManager
                .UiResourceConfig.GetResourcePath(e), this.SetTextureByPath(e, this.GetTexture(14))) : this
            .GetTexture(14)
            .SetUIActive(!1)
    }
    nbl(e) {
        e ? (e = 1 === e.GetFlySkinData()
                .GetSkinGrade() ? "T_ShopRoleItemTopBg1" : "T_ShopRoleItemTopBg", e = ConfigManager_1
                .ConfigManager.UiResourceConfig.GetResourcePath(e), this.SetTextureByPath(e, this.GetTexture(
                    15))) : this.GetTexture(15)
            .SetUIActive(!1)
    }
    KWt(e) {
        var t = this.GetTexture(26),
            i = this.GetItem(25),
            i = (t.SetUIActive(!0), i.SetUIActive(!0), ConfigManager_1.ConfigManager.UiResourceConfig
                .GetResourcePath("T_UiShopSkinIcon_Fly")),
            i = (this.SetTextureByPath(i, t), this.GetItem(21));
        (e = e && (0 < (t = e.GetOtherReward())
            .length ? t[0] : void 0)) ? (t = e[0].ItemId, e = e[1], this.GetItem(27)
            .SetUIActive(!0), i.SetUIActive(!0), this.SetItemIcon(this.GetTexture(22), t), t = "x" + e, this
            .GetText(23)
            .SetText(t)) : i.SetUIActive(!1)
    }
}
//# sourceMappingURL=ShopFlySkinTabView.js.map
