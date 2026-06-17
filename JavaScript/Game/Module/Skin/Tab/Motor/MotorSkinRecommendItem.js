"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorSkinRecommendItem = exports.MotorSkinItemContent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    TotalTopUpPayAdditiveTagItem_1 = require(
        "../../../Activity/ActivityContent/TotalTopUp/View/TotalTopUpPayAdditiveTagItem"),
    LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    MotorSkinBuyDetailViewData_1 = require("../../Data/MotorSkinBuyDetailViewData"),
    ShopMotorSkinData_1 = require("../../Data/ShopMotorSkinData"),
    SkinRewardItemGrid_1 = require("../../SkinRewardItemGrid");
class MotorSkinItemContent extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.n2g = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.SpineSkeletonAnimationComponent]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.n2g = new MotorSkinRecommendItem, await this.n2g
            .CreateByActorAsync(this.GetItem(0)
                .GetOwner()), this.n2g.GetOriginalItem()
            ?.SetUIParent(this.RootItem)
    }
    Refresh(t) {
        this.n2g?.Refresh(t), this.n2g?.SetActive(!0), this.GetSpine(1)
            .SetAnimation(0, "idle", !0)
    }
}
exports.MotorSkinItemContent = MotorSkinItemContent;
class MotorSkinRecommendItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Kyl = void 0, this.A6i = void 0, this.s4e = void 0, this.D3g = void 0, this
            .zSl = () => {
                var t = MotorSkinBuyDetailViewData_1.MotorSkinBuyDetailViewData.Create([this.Kyl]),
                    t = (t.SetIndex(0), t.SetPreviewTitle("MotorSkinShopTitle_Text"), UiManager_1.UiManager
                        .OpenView("MotorSkinBuyDetailView", t), new LogReportDefine_1
                        .OnClickRecommendSkinButtonLogEvent);
                t.i_operation_type = 1, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t)
            }, this.W2e = () => {
                var t = new SkinRewardItemGrid_1.SkinRewardItemGrid;
                return t.OnClickRecommendSkinButtonCallback = t => {
                    var e = new LogReportDefine_1.OnClickRecommendSkinButtonLogEvent;
                    e.i_operation_type = 0, e.i_item_id = t, ControllerHolder_1.ControllerHolder
                        .LogReportController.LogReport(e)
                }, t
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UITexture],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIText],
            [14, UE.UITexture],
            [15, UE.UIItem]
        ], this.BtnBindInfo = [
            [7, this.zSl]
        ]
    }
    async OnBeforeStartAsync() {
        this.D3g = new TotalTopUpPayAdditiveTagItem_1.TotalTopUpPayAdditiveTagItem, await this.D3g
            .CreateByResourceIdAsync("UiItem_CumulativeRechargeScoreTag", this.GetItem(15))
    }
    OnStart() {
        this.s4e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.W2e)
    }
    Refresh(t) {
        this.A6i = ModelManager_1.ModelManager.PayShopModel.GetRecommendDataById(t);
        var e = ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsById(this.A6i.RecommendId);
        e ? (this.Kyl = ShopMotorSkinData_1.ShopMotorSkinData.Create(e), this.D3g?.RefreshByGoodsId(e
            .GetGoodsId())) : Log_1.Log.CheckError() && Log_1.Log.Error("Shop", 5, "PayShopData is null", [
            "id", t
        ]), this.Og()
    }
    Og() {
        this.sSt(this.Kyl), this.$yl(this.Kyl), this.jyl(this.Kyl), this.syl(this.Kyl), this.ryl(this.Kyl), this
            .iyl(this.Kyl), this.Oyl(this.Kyl), this.Ywn(this.Kyl), this.v4e(this.Kyl), this.MK1(this.Kyl)
    }
    sSt(t) {
        var e;
        t ? (t = t.GetDiscountTimeData()) ? (this.GetText(2)
            .SetUIActive(!0), this.GetItem(10)
            ?.SetUIActive(!0), this.GetItem(11)
            ?.SetUIActive(!0), e = this.GetText(2), "string" == typeof t ? e.SetText(t) : LguiUtil_1
            .LguiUtil.SetLocalText(e, t.TextId, t.TimeValue)) : (this.GetText(2)
            .SetUIActive(!1), this.GetItem(10)
            ?.SetUIActive(!1), this.GetItem(11)
            ?.SetUIActive(!1)) : (this.GetText(2)
            ?.SetText(""), this.GetItem(10)
            ?.SetUIActive(!1), this.GetItem(11)
            ?.SetUIActive(!1))
    }
    $yl(t) {
        t ? (t = t.GetMotorSkinData()
                .GetName(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t)) : this.GetText(3)
            .SetText("")
    }
    jyl(t) {
        t ? (t = t.GetMotorSkinData()
                .GetName(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t)) : this.GetText(4)
            .SetText("")
    }
    syl(t) {
        var e;
        t ? (e = t.GetIfDirect(), this.GetTexture(9)
                .SetUIActive(!e), e || (e = t.GetPriceData(), this.SetItemIcon(this.GetTexture(9), e
                    .CurrencyId))) : this.GetTexture(9)
            .SetUIActive(!1)
    }
    ryl(t) {
        !t || t.GetIfDirect() ? this.GetText(6)
            .SetText("") : (t = t.GetPriceData()
                .OriginalPrice) ? (this.GetText(6)
                .SetUIActive(!0), this.GetText(6)
                .SetText(`<s>${t.toString()}</s>`)) : this.GetText(6)
            .SetUIActive(!1)
    }
    iyl(t) {
        var e;
        t ? t.GetIfDirect() ? (e = t.GetDirectPriceText(), this.GetText(5)
                .SetText(e)) : (e = t.GetPriceData()
                .NowPrice, this.GetText(5)
                .SetText(e.toString())) : this.GetText(5)
            .SetText("")
    }
    Oyl(t) {
        t ? (t = t.GetIfCanBuy(), this.GetButton(7)
                .RootUIComp.SetUIActive(t), this.GetItem(15)
                .SetUIActive(t)) : this.GetButton(7)
            .RootUIComp.SetUIActive(!1)
    }
    Ywn(t) {
        t ? (t = t.GetIfCanBuy(), this.GetItem(8)
                .SetUIActive(!t)) : this.GetItem(8)
            .SetUIActive(!1)
    }
    v4e(t) {
        if (t) {
            var e = [];
            for (const s of t.GetAllReward()) {
                var i = new SkinRewardItemGrid_1.SkinRewardData,
                    r = [{
                        IncId: s[0].IncId,
                        ItemId: s[0].ItemId
                    }, 0];
                i.ItemData = r, i.FinishState = t.GetCurrentGoodsData()
                    .IsSoldOut(), e.push(i)
            }
            this.s4e?.SetActive(0 !== e.length), this.s4e?.RefreshByData(e)
        } else this.s4e?.SetActive(!1)
    }
    MK1(t) {
        var e;
        t && (e = t.GetCurrentGoodsData()
                .GetAvailableCouponItem()) ? (this.GetItem(12)
                .SetUIActive(!0), t = t.GetCurrentGoodsData()
                .GetAvailableCouponDiscount(), this.GetText(13)
                .SetText((-t)
                    .toString()), t = this.GetTexture(14), this.SetTextureByPath(e.GetConfig()
                    .IconSmall, t)) : this.GetItem(12)
            .SetUIActive(!1)
    }
}
exports.MotorSkinRecommendItem = MotorSkinRecommendItem;
//# sourceMappingURL=MotorSkinRecommendItem.js.map
