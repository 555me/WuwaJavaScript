"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorSkinTabView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    TotalTopUpPayAdditiveTagItem_1 = require(
        "../../Activity/ActivityContent/TotalTopUp/View/TotalTopUpPayAdditiveTagItem"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    MotorSkinBuyDetailViewData_1 = require("../../Skin/Data/MotorSkinBuyDetailViewData"),
    ShopMotorSkinData_1 = require("../../Skin/Data/ShopMotorSkinData"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView");
class MotorSkinTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this._3i = 0, this.bD = 0, this.eGe = void 0, this.oWi = () => new SkinItemContent
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this._3i = this.ExtraParams, this.bD = this.Params, this.eGe = new LoopScrollView_1.LoopScrollView(this
            .GetLoopScrollViewComponent(0), this.GetItem(1)
            .GetOwner(), this.oWi)
    }
    OnBeforeShow() {
        this.v4e()
    }
    v4e() {
        var t = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(this._3i, this.bD),
            i = new Array;
        for (const s of t) {
            var e = new SkinItemContentData,
                r = ShopMotorSkinData_1.ShopMotorSkinData.Create(s);
            e.ShopMotorSkinData = r, e.AllData = t, i.push(e)
        }
        this.eGe.RefreshByData(i, !1, void 0, !0)
    }
    RefreshView(t) {}
}
exports.MotorSkinTabView = MotorSkinTabView;
class SkinItemContentData {
    constructor() {
        this.ShopMotorSkinData = void 0, this.AllData = []
    }
}
class SkinItemContent extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.H3e = void 0, this.x7f = void 0, this.D3g = void 0, this.NOe = 0, this.uYp =
            void 0, this.d2t = () => new RewardItemGrid, this.zSl = () => {
                if (this.x7f) {
                    var t = new Array;
                    for (const o of this.x7f.AllData) {
                        var i = ShopMotorSkinData_1.ShopMotorSkinData.Create(o);
                        t.push(i)
                    }
                    var e = MotorSkinBuyDetailViewData_1.MotorSkinBuyDetailViewData.Create(t),
                        r = (e.SetIndex(this.NOe), e.SetPreviewTitle("MotorSkinShopTitle_Text"), t[this.NOe]
                            .GetPayShopGoods()),
                        s = new LogReportDefine_1.OnClickPayShopItemLogEvent;
                    s.i_id = r.GetGoodsId(), s.i_shop_id = r.PayShopId, s.i_tab_id = r.GetGoodsData()
                        .TabId, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(s),
                        UiManager_1.UiManager.OpenView("MotorSkinBuyDetailView", e)
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UIText],
            [8, UE.UIHorizontalLayout],
            [9, UE.UIItem],
            [10, UE.UITexture],
            [11, UE.UIText],
            [12, UE.UIItem],
            [13, UE.UIText],
            [14, UE.UIText],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.zSl]
        ]
    }
    OnStart() {
        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8), this.d2t), this.D3g =
            new TotalTopUpPayAdditiveTagItem_1.TotalTopUpPayAdditiveTagItem, this.D3g.CreateByResourceIdAsync(
                "UiItem_CumulativeRechargeScoreTag", this.GetItem(17))
            .then(() => {
                void 0 !== this.uYp && this.D3g?.RefreshByGoodsId(this.uYp)
            })
    }
    Refresh(t, i, e) {
        var r = t.ShopMotorSkinData;
        if (this.x7f = t, this.NOe = e, r) {
            e = r?.GetMotorSkinData()
                ?.GetMotorSkinShow();
            if (e) {
                this.P5e(e), this.Kbe(e), this.BGt(e), this.iFi(r), this.u3e(r), this.B7f(r), this.k7f(r), this
                    .HEl(r);
                const s = [];
                e.ItemCount.forEach((t, i) => {
                        s.push({
                            IconPath: i,
                            Count: t
                        })
                    }), this.H3e?.RefreshByData(s), this.uYp = t?.ShopMotorSkinData?.GetPayShopGoods()
                    ?.GetGoodsId() ?? 0, this.D3g?.InAsyncLoading() || this.D3g?.RefreshByGoodsId(this.uYp)
            }
        }
    }
    P5e(t) {
        this.GetText(7)
            ?.ShowTextNew(t.Name)
    }
    Kbe(t) {
        this.SetTextureByPath(t.Icon, this.GetTexture(3))
    }
    BGt(t) {
        var t = t.QualityId,
            i = ConfigManager_1.ConfigManager.SkinConfig.GetMotorSkinGiftQualityConfig(t);
        this.SetTextureByPath(i.BgA, this.GetTexture(1)), this.SetTextureByPath(i.BgBar, this.GetTexture(10)),
            this.SetTextureByPath(i.BgType, this.GetTexture(2)), this.SetTextureByPath(i.BgC, this.GetTexture(
                4)), this.GetSprite(5)
            .SetChangeColor(1 !== t), this.GetSprite(6)
            .SetChangeColor(1 !== t)
    }
    iFi(t) {
        var i = t.GetPriceData();
        t.GetCurrentGoodsData()
            .IsDirect() ? this.GetText(11)
            ?.SetText(t.GetDirectPriceText()) : i && this.GetText(11)
            ?.SetText(i.NowPrice.toString())
    }
    u3e(t) {
        var i;
        t ? (i = (t = t.GetCurrentGoodsData()
                    .GetCountDownData())[1], 0 === t[2] ? this.GetItem(12)
                .SetUIActive(!1) : (this.GetItem(12)
                    .SetUIActive(!0), t = this.GetText(13), "string" == typeof i ? t.SetText(i) : LguiUtil_1
                    .LguiUtil.SetLocalText(t, i.TextId, i.TimeValue))) : this.GetItem(13)
            .SetUIActive(!1)
    }
    B7f(t) {
        var i = this.GetText(14);
        t.GetIfCanBuy() ? (t = t.GetCurrentGoodsData()
            .GetShopTipsText(), i?.SetText(t), i?.SetUIActive(!0)) : i?.SetUIActive(!1)
    }
    k7f(t) {
        t = !t.GetIfCanBuy();
        this.GetItem(15)
            ?.SetUIActive(t)
    }
    HEl(t) {
        t = t.GetCurrentGoodsData()
            .GetIfNeedRemind();
        this.GetItem(16)
            .SetUIActive(t)
    }
}
class RewardItemGrid extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText]
        ]
    }
    Refresh(t) {
        this.SetTextureByPath(t.IconPath, this.GetTexture(1));
        var i = ConfigManager_1.ConfigManager.TextConfig?.GetMultiTextByKey("MotorShop_Xicon", "x");
        this.GetText(2)
            ?.SetText("" + i + t.Count)
    }
}
//# sourceMappingURL=MotorSkinTabView.js.map
