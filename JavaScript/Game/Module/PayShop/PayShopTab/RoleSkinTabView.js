"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleShopSkinTabView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    ShopSkinData_1 = require("../../Skin/Data/ShopSkinData"),
    SkinBuyDetailViewData_1 = require("../../Skin/Data/SkinBuyDetailViewData"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class RoleShopSkinTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this._3i = 0, this.bD = 0, this.eGe = void 0, this.oWi = () => new SkinItemContent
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
        for (const r of e) {
            var i = new SkinItemContentData,
                s = ShopSkinData_1.ShopSkinData.Create(r);
            i.ShopSkinData = s, i.AllData = e, t.push(i)
        }
        this.eGe.RefreshByData(t, void 0, !0)
    }
    RefreshView(e) {}
}
exports.RoleShopSkinTabView = RoleShopSkinTabView;
class SkinItemContentData {
    constructor() {
        this.ShopSkinData = void 0, this.AllData = []
    }
}
class SkinItemContent extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.YSl = void 0, this.NOe = 0, this.zSl = () => {
            var e = new Array;
            for (const h of this.YSl.AllData) {
                var t = ShopSkinData_1.ShopSkinData.Create(h);
                e.push(t)
            }
            var i = SkinBuyDetailViewData_1.SkinBuyDetailViewData.Create(e),
                s = (i.SetIndex(this.NOe), i.SetPreviewTitle("RoleSkinShopTitle_Text"), e[this.NOe]
                    .GetPayShopGoods()),
                r = new LogReportDefine_1.OnClickPayShopItemLogEvent;
            r.i_id = s.GetGoodsId(), r.i_shop_id = s.PayShopId, r.i_tab_id = s.GetGoodsData()
                .TabId, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(r), UiManager_1
                .UiManager.OpenView("SkinBuyDetailView", i)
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
            [24, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.zSl]
        ]
    }
    Refresh(e, t, i) {
        var s = e.ShopSkinData;
        this.YSl = e, this.NOe = i, this.Zke(s), this.ZSl(s), this.eyl(s), this.tyl(s), this.iyl(s), this.ryl(
            s), this.oyl(s), this.nyl(s), this.syl(s), this.FEl(s), this.VEl(s), this.HEl(s), this.JSl(s), this
            .nbl(s), this.f7l(s), this.CK1(s)
    }
    f7l(e) {
        e = 0 < e.GetRoleSkinData()
            .GetSuitWeaponSkinId();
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
        e = e.GetPayShopPreviewRoleTexturePath();
        this.SetTextureByPath(e, this.GetTexture(1))
    }
    ZSl(e) {
        e = e.GetPayShopPreviewBuyRoleSuitWeaponTexturePath();
        "" === e ? this.GetTexture(2)
            ?.SetUIActive(!1) : (this.GetTexture(2)
                ?.SetUIActive(!0), this.SetTextureByPath(e, this.GetTexture(2)))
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
        e = e.GetRoleSkinData()
            .GetTitleName();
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
        e ? (e = e.GetDiscountText(), this.GetItem(24)
                .SetUIActive("" !== e), this.GetText(8)
                .SetText(e)) : this.GetItem(7)
            .SetUIActive(!1)
    }
    JSl(e) {
        e ? (e = 0 < e.GetRoleSkinData()
                .GetSuitWeaponSkinId() ? "T_ShopRoleItemBg1" : "T_ShopRoleItemBg", e = ConfigManager_1
                .ConfigManager.UiResourceConfig.GetResourcePath(e), this.SetTextureByPath(e, this.GetTexture(
                    14))) : this.GetTexture(14)
            .SetUIActive(!1)
    }
    nbl(e) {
        e ? (e = 0 < e.GetRoleSkinData()
                .GetSuitWeaponSkinId() ? "T_ShopRoleItemTopBg1" : "T_ShopRoleItemTopBg", e = ConfigManager_1
                .ConfigManager.UiResourceConfig.GetResourcePath(e), this.SetTextureByPath(e, this.GetTexture(
                    15))) : this.GetTexture(15)
            .SetUIActive(!1)
    }
    CK1(e) {
        var t;
        !e || void 0 === (t = e.GetCurrentGoodsData()
                .GetAvailableCouponItem()) ? this.GetItem(18)
            .SetUIActive(!1) : (this.GetItem(18)
                .SetUIActive(!0), e = e.GetCurrentGoodsData()
                .GetAvailableCouponDiscount(), this.GetText(19)
                .SetText("-" + e), this.SetTextureByPath(t.GetConfig()
                    .IconSmall, this.GetTexture(20)))
    }
}
//# sourceMappingURL=RoleSkinTabView.js.map
