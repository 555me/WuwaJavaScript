"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchCommonTipItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    FloroRanchCurrencyData_1 = require("../../Data/FloroRanchCurrencyData"),
    FloroRanchController_1 = require("../../FloroRanchController"),
    FloroRanchBuffItem_1 = require("./FloroRanchBuffItem");
class FloroRanchCommonTipItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OVc = void 0, this.bOl = void 0, this.I3u = 0, this.TermGroup = 0, this.gDo =
            () => {
                return new FloroRanchBuffItem_1.FloroRanchBuffItem
            }, this.X_u = () => {
                if (this.bOl && 0 === this.bOl.TipType) {
                    const r = this.bOl.EntityData;
                    if (r) {
                        if (2 === r.EntityType) {
                            var t = r.CheckGetComponent(3);
                            if (!t || !t.ToyData?.CheckCanSell()) return
                        }
                        var i, e;
                        ModelManager_1.ModelManager.FloroRanchGamePlayModel.DiamondData.GetAmount() < this.I3u ?
                            ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                                "Farm_MoneyNotEnough") : (t = ModelManager_1.ModelManager
                                .FloroRanchGamePlayModel.SubInstanceId, i = r.EntityId, (e = ModelManager_1
                                    .ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData()) ?
                                FloroRanchController_1.FloroRanchController.SendFloroRanchPlayRemoveUnitRequest(
                                    e.Id, t, i, () => {
                                        this.bOl.RemoveCallback?.(r)
                                    }) : Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78,
                                    "删除按钮点击 当前不在弗洛洛玩法内，无法执行删除"))
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78,
                        "删除按钮点击 entityData为空")
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UIText],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UIVerticalLayout],
            [13, UE.UIItem],
            [14, UE.UIButtonComponent],
            [15, UE.UITexture],
            [16, UE.UIText],
            [17, UE.UIText],
            [18, UE.UITexture],
            [19, UE.UITexture],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UITexture],
            [23, UE.UIScrollViewWithScrollbarComponent],
            [24, UE.UIExtendToggle],
            [25, UE.UIText],
            [26, UE.UIItem]
        ], this.BtnBindInfo = [
            [14, this.X_u]
        ]
    }
    OnStart() {
        this.OVc = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(12), this.gDo), this
            .GetExtendToggle(24)
            .SetToggleStateForce(2), this.$Fu()
    }
    OnBeforeDestroy() {
        this.WFu()
    }
    RefreshInfoTipByParam(t) {
        switch (this.bOl = t, this.Tfl(), t.TipType) {
            case 0:
                this.kOu();
                break;
            case 1:
                this.OOu();
                break;
            case 2:
                this.rLu(t.ToyData);
                break;
            case 3:
                this.z_u(t.CardData, void 0)
        }
        this.GetScrollViewWithScrollbar(23)
            .SetScrollProgress(0), this.GetRootItem()
            ?.SetUIActive(!0)
    }
    Tfl() {
        this.GetText(2)
            ?.SetUIActive(!1), this.GetButton(14)
            .RootUIComp.SetUIActive(!1), this.GetItem(26)
            .SetUIActive(!1), this.GetItem(11)
            ?.SetUIActive(!1), this.GetItem(7)
            ?.SetUIActive(!1), this.GetItem(4)
            ?.SetUIActive(!1), this.GetItem(20)
            ?.SetUIActive(!1), this.GetItem(21)
            ?.SetUIActive(!1), this.GetText(25)
            ?.SetUIActive(!1)
    }
    OOu() {
        var t = this.bOl.CurrencyData;
        t ? (this.GetText(1)
                ?.ShowTextNew(t.ConfigData.GetName()), this.GetText(10)
                ?.ShowTextNew(t.ConfigData.GetDesc()), this.SetTextureShowUntilLoaded(t.ConfigData.GetIcon(),
                    this.GetTexture(3)), t = t.ConfigData.GetQualityData(), this.SetTextureShowUntilLoaded(t
                    .GetRarityDetailCardBigBg(), this.GetTexture(18)), this.SetTextureShowUntilLoaded(t
                    .GetRarityDetailCardSmallBg(), this.GetTexture(19)), this.I3u = 0) : Log_1.Log
        .CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78, "currencyData为空")
    }
    kOu() {
        var t, i, e, r = this.bOl.EntityData;
        r ? (i = r.EntityType, t = r.CheckGetComponent(0), 1 === i ? (e = r.CheckGetComponent(1), this.z_u(e
                    .CardData, t.DailySaleData), this.GetText(17)
                ?.ShowTextNew("Farm_Edit3"), this.GetButton(14)
                .RootUIComp.SetUIActive(!0)) : 2 === i && (i = (e = r.CheckGetComponent(3))
                .ToyData, 0 < (e = e.Level) && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(25),
                    "Farm_ToyLevelText", e), this.GetText(25)
                ?.SetUIActive(0 < e), this.rLu(i), (e = i.CheckCanSell()) && this.GetText(17)
                ?.ShowTextNew("Farm_Edit2"), this.GetItem(26)
                .SetUIActive(!e), this.GetButton(14)
                .RootUIComp.SetUIActive(e)), this.qSo(t.TagData), this.J_u(r)) : Log_1.Log.CheckError() && Log_1
            .Log.Error("FloroRanchGamePlay", 78, "cardEntity为空")
    }
    z_u(t, i) {
        this.GetText(2)
            ?.ShowTextNew("Farm_CardType1"), this.GetText(2)
            ?.SetUIActive(!0), this.GetText(1)
            ?.ShowTextNew(t.GetName()), this.qSo(t.TagData), this.SetTextureShowUntilLoaded(t.GetIcon(), this
                .GetTexture(3)), this.GetText(6)
            ?.ShowTextNew(t.GetRaceName());
        let e = i;
        e || (e = new FloroRanchCurrencyData_1.FloroRanchCurrencyData(3))
            .SetAmount(t.GetBasicSalary());
        var i = e.GetAmount(),
            i = (this.GetText(9)
                ?.SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(i)), this
                .SetTextureShowUntilLoaded(e.ConfigData.GetSmallIcon(), this.GetTexture(8)), this.GetItem(7)
                .SetUIActive(!0), ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRaceData(t.GetRace())
                ),
            i = (i && (this.SetTextureShowUntilLoaded(i.SmallIcon, this.GetTexture(5)), this.GetItem(4)
                ?.SetUIActive(!0)), t.GetCardQualityData()),
            i = (this.SetTextureShowUntilLoaded(i.GetRarityDetailCardBigBg(), this.GetTexture(18)), this
                .SetTextureShowUntilLoaded(i.GetRarityDetailCardSmallBg(), this.GetTexture(19)), ModelManager_1
                .ModelManager.FloroRanchGamePlayModel.DiamondData),
            r = t.GetDeleteCost(),
            s = (this.I3u = r, this.GetText(16)),
            h = (s.SetText("-" + r), i.GetAmount());
        s.useChangeColor = h < r, this.SetTextureShowUntilLoaded(i.ConfigData.GetSmallIcon(), this.GetTexture(
                15)), this.GetItem(20)
            ?.SetUIActive(t.IsSpecialPhantom)
    }
    rLu(t) {
        this.GetText(2)
            ?.ShowTextNew("Farm_CardType2"), this.GetText(2)
            ?.SetUIActive(!0), this.GetText(1)
            ?.ShowTextNew(t.GetName()), this.qSo(t.TagData), this.SetTextureShowUntilLoaded(t.GetIcon(), this
                .GetTexture(3));
        var i = t.GetToyQualityData(),
            i = (this.SetTextureShowUntilLoaded(i.GetRarityDetailCardBigBg(), this.GetTexture(18)), this
                .SetTextureShowUntilLoaded(i.GetRarityDetailCardSmallBg(), this.GetTexture(19)), t
                .GetDeleteEarn()),
            e = this.GetText(16),
            i = (e.SetText("+" + i), e.useChangeColor = !1, ModelManager_1.ModelManager.FloroRanchModel
                .GetFloroRanchCurrencyConfig(2)),
            e = (this.SetTextureShowUntilLoaded(i.GetSmallIcon(), this.GetTexture(15)), t.GetToyRaceData());
        e && (this.GetItem(21)
                ?.SetUIActive(!0), this.SetTextureShowUntilLoaded(e.SmallIcon, this.GetTexture(22))), this.I3u =
            0
    }
    qSo(t) {
        t.TagId <= 0 ? this.GetText(10)
            ?.SetUIActive(!1) : (this.GetText(10)
                ?.SetText(t.Desc), this.GetText(10)
                ?.SetUIActive(!0))
    }
    J_u(t) {
        var t = t.CheckGetComponent(0);
        !t || (t = t.TipShowBuffList)
            ?.length <= 0 || (this.OVc?.RefreshByData(t), this.GetItem(11)
                ?.SetUIActive(!0))
    }
    $Fu() {
        var t = {
            UiText: this.GetText(10),
            ViewType: 0,
            Style: 2,
            ReportType: 8,
            Group: this.TermGroup
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(t)
    }
    WFu() {
        ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(10))
    }
}
exports.FloroRanchCommonTipItem = FloroRanchCommonTipItem;
//# sourceMappingURL=FloroRanchCommonTipItem.js.map
