"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchCardSelectView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    FloroRanchController_1 = require("../FloroRanchController"),
    FloroRanchDefine_1 = require("../FloroRanchDefine"),
    FloroRanchCardItem_1 = require("./Item/FloroRanchCardItem"),
    FloroRanchCurrencyItem_1 = require("./Item/FloroRanchCurrencyItem");
class FloroRanchCardSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Kmu = void 0, this.PNo = void 0, this.kau = void 0, this.fqt = void 0, this
            .ZX1 = 0, this.IRe = void 0, this.xQu = void 0, this.lMd = !0, this.equ = e => {
                e ? (this.Kmu = e.vlu, this.OWu(), this.Og(), this.JV1(), ControllerHolder_1.ControllerHolder
                        .UiNavigationNewController.MarkViewHandleRefreshNavigationDirty()) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("FloroRanch", 71, "刷新抽卡请求，返回数据为空")
            }, this.Y5i = () => {
                var e = new FloroRanchCardItem_1.FloroRanchCardItem;
                return e.SetActivityDataType(ModelManager_1.ModelManager.FloroRanchGamePlayModel
                        .GetCurrentActivityData()
                        ?.ActivityDataType ?? 0), e.SetToggleCallBack(this.CardToggleClick), e
                    .SetCanToggleExecuteFunction(this.vPu), e
            }, this.CardToggleClick = (e, i) => {
                this.kau.GetSelectedGridIndex() !== e && (this.ZX1 = i, this.kau.SelectGridProxy(e), this
                    .GetButton(3)
                    ?.SetSelfInteractive(!0))
            }, this.vPu = e => this.kau.GetSelectedGridIndex() !== e, this.ifu = () => {
                var e, i;
                this.lMd && (this.Kmu.D1u ? ModelManager_1.ModelManager.FloroRanchGamePlayModel.DiamondData
                    .GetAmount() < this.Kmu.N2s[0].m9n ? ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsByTextId("Farm_MoneyNotEnough") : (e = ModelManager_1.ModelManager
                        .FloroRanchGamePlayModel.GetCurrentActivityData()
                        .Id, i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId, this
                        .lMd = !1, FloroRanchController_1.FloroRanchController
                        .FloroRanchPlayRefreshGachaRequest(e, i, this.Kmu.w5n, e => {
                            this.equ(e), this.lMd = !0
                        })) : Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78,
                        "抽卡刷新 allowedRefresh 为 false"))
            }, this.L3e = () => {
                var e, i, t;
                this.lMd && (e = (t = ModelManager_1.ModelManager.FloroRanchGamePlayModel
                        .GetCurrentActivityData())
                    .Id, i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId, 0 === this
                    .ZX1 ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                        "Farm_ChooseCard") : ModelManager_1.ModelManager.FloroRanchGamePlayModel
                    .OwnCardEntityCount >= t.CardLimitCount ? ScrollingTipsController_1
                    .ScrollingTipsController.ShowTipsByTextId("PhrolovaFarm_AnimalMax") : ((t =
                            LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                                .ELocalStoragePlayerKey.FloroRanchCardInGameRedDot) ?? new Set)
                        .has(this.ZX1) || (t.add(this.ZX1), LocalStorage_1.LocalStorage.SetPlayer(
                            LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchCardInGameRedDot, t)),
                        this.lMd = !1, FloroRanchController_1.FloroRanchController
                        .FloroRanchPlayGachaRequest(e, i, this.ZX1, this.Kmu.w5n, () => {
                            this.CloseMe(), this.PNo && this.PNo(), this.lMd = !0
                        })))
            }, this.$Ht = () => {
                var e, i;
                this.lMd && (this.CloseMe(), this.PNo && this.PNo(), this.Kmu) && (e = ModelManager_1
                    .ModelManager.FloroRanchGamePlayModel.ActivityId, i = ModelManager_1.ModelManager
                    .FloroRanchGamePlayModel.SubInstanceId, this.lMd = !1, FloroRanchController_1
                    .FloroRanchController.SendFloroRanchCloseTaskRequest(e, i, this.Kmu.w5n, e => {
                        this.lMd = !0
                    }))
            }, this.Ndu = () => {
                this.lMd && ModelManager_1.ModelManager.FloroRanchGamePlayModel.HideRecordView()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UIText],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UIText]
        ], this.BtnBindInfo = [
            [2, this.ifu],
            [3, this.L3e],
            [4, this.$Ht],
            [5, this.Ndu]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam;
        this.Kmu = e.GachaData, this.PNo = e.CloseCallback, this.kau = new GenericLayout_1.GenericLayout(this
                .GetHorizontalLayout(0), this.Y5i), this.fqt = new FloroRanchCurrencyItem_1
            .FloroRanchCurrencyItem, await this.fqt.CreateThenShowByActorAsync(this.GetItem(6)
                .GetOwner()), this.Qh_(), this.Og(), this.GetButton(3)
            ?.SetSelfInteractive(0 !== this.ZX1), this.JV1()
    }
    OnBeforeShow() {
        this.Og(), this.xQu.SetEnableUiBlur(!0)
    }
    OnBeforeHide() {
        this.xQu.SetEnableUiBlur(!1)
    }
    Og() {
        var e, i, t = this.Kmu?.D1u ?? !1;
        this.GetButton(2)
            ?.RootUIComp.SetUIActive(t), t && (t = ModelManager_1.ModelManager.FloroRanchGamePlayModel
                .DiamondData, this.SetTextureByPath(t.ConfigData.GetSmallIcon(), this.GetTexture(8)), i = this
                .Kmu.JOu, this.GetText(10)
                ?.ShowTextNew(0 < i ? "Farm_Edit5" : "Farm_Edit4"), e = this.GetText(9), 0 < i ? (e.SetText(
                        "-0"), e.useChangeColor = !1, this.GetItem(11)
                    ?.SetUIActive(!0), this.GetText(12)
                    ?.SetText("" + i)) : (i = t.GetAmount(), i = (t = this.Kmu.N2s[0].m9n) <= i, e.SetText("-" +
                        t), e.useChangeColor = !i, this.GetItem(11)
                    ?.SetUIActive(!1))), this.fqt.SetCurrencyData(ModelManager_1.ModelManager
                .FloroRanchGamePlayModel.DiamondData)
    }
    async JV1() {
        this.IRe && this.uei();
        let i = this.kau.GetLayoutItemList();
        for (const e of i) e.StopAppearAnim();
        await this.kau.RefreshByDataAsync(this.Kmu.Yru);
        const t = (i = this.kau.GetLayoutItemList())
            .length;
        if (0 === t) Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78, "刷新卡牌布局，卡牌列表为空，不播放动画");
        else {
            let e = 0;
            this.IRe = TimerSystem_1.GameplayTimerSystem.Loop(() => {
                e < t && (i[e].PlayAppearAnim(), e++)
            }, FloroRanchDefine_1.FLORO_RANCH_CARD_ITEM_ANIM_GAP_TIME, t)
        }
    }
    uei() {
        TimerSystem_1.GameplayTimerSystem.Has(this.IRe) && TimerSystem_1.GameplayTimerSystem.Remove(this.IRe),
            this.IRe = void 0
    }
    OnBeforeDestroy() {
        this.uei()
    }
    Qh_() {
        this.xQu = this.RootActor?.GetComponentByClass(UE.TsUiBlur_C.StaticClass()), this.xQu.SetEnableUiBlur(!
            1)
    }
    OWu() {
        this.kau.DeselectCurrentGridProxy(), this.ZX1 = 0, this.GetButton(3)
            ?.SetSelfInteractive(!1)
    }
}
exports.FloroRanchCardSelectView = FloroRanchCardSelectView;
//# sourceMappingURL=FloroRanchCardSelectView.js.map
