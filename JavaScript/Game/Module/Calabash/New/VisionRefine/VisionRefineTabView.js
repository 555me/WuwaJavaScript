"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionRefineTabView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    UiTabSequence_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabSequence"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    CalabashDefine_1 = require("../../CalabashDefine"),
    VisionRefineAttributeItem_1 = require("./VisionRefineAttributeItem"),
    VisionRefineAttributePanelLite_1 = require("./VisionRefineAttributePanelLite"),
    VisionRefineChoosePanel_1 = require("./VisionRefineChoosePanel"),
    VisionRefineCostItem_1 = require("./VisionRefineCostItem"),
    VisionRefineInvalidTips_1 = require("./VisionRefineInvalidTips"),
    VisionRefineMainAttributeItem_1 = require("./VisionRefineMainAttributeItem"),
    VisionRefineMaterialItem_1 = require("./VisionRefineMaterialItem"),
    VisionRefineRefineTab_1 = require("./VisionRefineRefineTab"),
    VisionRefineSlotItem_1 = require("./VisionRefineSlotItem"),
    VisionRefineSubResultView_1 = require("./VisionRefineSubResultView");
class VisionRefineTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.uAg = void 0, this.cAg = void 0, this.k1c = void 0, this.yRg = void 0, this
            .SRg = void 0, this.lqe = void 0, this.F1c = void 0, this.sBc = void 0, this.uGg = void 0, this
            .cGg = new Map, this.ERg = new Set, this.j1c = !1, this.U1a = void 0, this.IRg = 0, this.TRg =
            void 0, this.bRg = void 0, this.U4p = void 0, this.RRg = void 0, this.LRg = void 0, this.H1c =
        () => {
                return new VisionRefineMaterialItem_1.VisionRefineMaterialItem
            }, this.PRg = () => new VisionRefineRefineTab_1.VisionRefineRefineTab, this.ARg = () => {
                var i = new VisionRefineAttributeItem_1.VisionRefineAttributeItem;
                return i.OnSelectedCallback = this.DRg, i.OnDeselectedCallback = this.URg, i
            }, this.xRg = () => {
                var i = new VisionRefineSlotItem_1.VisionRefineSlotItem(this.BRg);
                return i.OnGetMainPropItemIdCallback = this.kRg, i.OnIsShouldElementItemDownCallback = this.r2g,
                    i
            }, this.$1c = i => {
                "Start" !== i && "ShowView" !== i && "Sle" !== i || UiLayer_1.UiLayer.SetShowMaskLayer(
                    "VisionRefineTabView", !0)
            }, this.W1c = i => {
                "Start" !== i && "ShowView" !== i && "Sle" !== i || UiLayer_1.UiLayer.SetShowMaskLayer(
                    "VisionRefineTabView", !1)
            }, this.Q1c = () => {
                this.k1c.SetActive(!1), this.k1c.UiViewSequence.RemoveSequenceFinishEvent("SwitchB", this.Q1c)
            }, this.K1c = () => {
                this.k1c.SetActive(!1), this.UiViewSequence.RemoveSequenceFinishEvent("SwitchB_1", this.K1c)
            }, this.X1c = i => {
                this.ERg.clear(), this.Y1c()
            }, this.qRg = i => {
                this.Y1c()
            }, this.p5t = i => {
                this.MRg = i, this.Y1c(), this.iuc()
            }, this.lAg = () => {
                var i = [],
                    t = this.k1c?.CurrentSelectedList;
                if (void 0 !== t)
                    for (const s of t) {
                        var e = s.GetUniqueId(),
                            e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(e);
                        void 0 !== e && (e = e.GetPhantomFirstMainProp()
                            .Yws, i.push(e))
                    }
                return i
            }, this.ORg = () => {
                this.SRg.RefreshItemSwitch(void 0), this.Y1c()
            }, this.kRg = () => this.MRg?.PropItemId, this.r2g = () => !0, this.z1c = () => {
                var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(262);
                ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
            }, this.J1c = () => {
                this.k1c?.ShowTipsComponent(void 0), 0 === this.IRg ? this.A4p() : 1 === this.IRg && this.D4p()
            }, this.FRg = () => {
                this.k1c?.ShowTipsComponent(void 0), this.k1c?.ClearCurrentCostMultiChoose(), this.MRg = void 0,
                    this.Y1c(), this.iuc()
            }, this.NRg = i => {
                i && 1 === this.sBc || (i || this.k1c.ClearSelection(), 1 !== this.sBc && this.z3e(1))
            }, this.VRg = () => {
                1 !== this.sBc && this.z3e(1)
            }, this.BRg = (i, t) => {
                t = this.k1c?.CurrentSelectedList?.[t];
                i ? this.k1c.ShowTipsComponent(t) : i || void 0 !== t && (this.k1c?.RefreshSelectionByItemData(
                    t), this.k1c?.ShowTipsComponent(void 0))
            }, this.ouc = () => {
                this.z3e(0)
            }, this.suc = () => {
                if (void 0 !== this.k1c) {
                    this.k1c?.ShowTipsComponent(void 0);
                    var s, h, n = this.k1c.CurrentCostType;
                    if (void 0 !== n) {
                        let t = 0;
                        switch (n) {
                            case 2:
                                t = 1;
                                break;
                            case 1:
                                t = 3;
                                break;
                            case 0:
                                t = 4
                        }
                        let e = void 0,
                            i = !1;
                        if (void 0 !== this.dAg && this.dAg.IsSingleMode) e = this.dAg.UniqueId, i = !0;
                        else {
                            let i = void 0;
                            for (const r of ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList())
                                if (!(r.GetConfig()
                                        .QualityId < 5)) {
                                    var a = r.GetConfig()
                                        .Rarity;
                                    if (ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRareConfig(
                                            a)
                                        .Cost === t) {
                                        i = r;
                                        break
                                    }
                                } void 0 !== i && (e = i.GetUniqueId())
                        }
                        void 0 !== e && (n = this.p5t, h = this.lAg, s = this.MRg, h = {
                            GetSelectedPropItemIdList: h,
                            Callback: n,
                            DataConfirmed: i,
                            IncId: e,
                            SelectAttribute: s
                        }, UiManager_1.UiManager.OpenView("VisionRefineAttributeSelectView", h))
                    }
                }
            }, this.DRg = i => {
                if (this.k1c?.ShowTipsComponent(void 0), 4 === this.ERg.size) return ControllerHolder_1
                    .ControllerHolder.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1
                        .VISION_REFINE_SUB_LOCK_ALL_TIP_TEXT_ID), !1;
                this.ERg.add(i);
                i = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionRefineSubMaterialCost(this.ERg
                .size);
                return void 0 !== i && this.RGt(i), !0
            }, this.URg = i => {
                if (this.k1c?.ShowTipsComponent(void 0), 0 === this.ERg.size) return !1;
                this.ERg.delete(i);
                i = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionRefineSubMaterialCost(this.ERg
                .size);
                return void 0 !== i && this.RGt(i), !0
            }, this.rki = () => {
                1 !== this.sBc && this.z3e(1)
            }, this.I3a = i => {
                this.k1c?.OnItemFuncValueChange(i), this.Y1c()
            }, this.huc = i => {
                var t, i = {
                    Response: i,
                    ResponseBatch: void 0,
                    ShowTips: !0,
                    PropIndexId: this.MRg?.PropIndexId
                };
                this.dAg && void 0 !== (t = this.dAg)
                    .ResultShowTips && (i.ShowTips = t.ResultShowTips), UiManager_1.UiManager.OpenView(
                        "VisionRefineResultView", i, (i, t) => {
                            i && (UiManager_1.UiManager.GetView(t)
                                .OnCloseCallback = this.hBc, !!this.dAg && this.dAg.IsSingleMode || (this
                                    .k1c?.ClearSelection(), this.z3e(0), this.GetItem(3)
                                    ?.SetAlpha(1)), this.MRg = void 0)
                        })
            }, this.hBc = i => {
                !i || !!this.dAg && this.dAg.IsSingleMode || this.z3e(1)
            }, this.HRg = i => {
                i = {
                    Response: void 0,
                    ResponseBatch: i,
                    ShowTips: !1,
                    PropIndexId: this.MRg?.PropIndexId
                };
                UiManager_1.UiManager.OpenView("VisionRefineResultView", i, (i, t) => {
                    i && (this.MRg = void 0, this.k1c?.ClearCurrentCostMultiChoose())
                })
            }, this.jRg = i => {
                const t = this.q1c.GetUniqueId();
                var e = new VisionRefineSubResultView_1.VisionRefineBatchResultViewData;
                e.LeftAttrList = this.$Rg(), e.RightAttrList = this.WRg(i), e.OnClickCancel = async () => {
                    await ControllerHolder_1.ControllerHolder.CalabashController
                        .RequestPhantomVicePolishAckRequest(t, !1)
                }, e.OnClickConfirm = async () => {
                    await ControllerHolder_1.ControllerHolder.CalabashController
                        .RequestPhantomVicePolishAckRequest(t, !0)
                }, e.UniqueId = t, e.HasRecommendData = 0 < (this.dAg?.RecommendRefineSubList
                    ?.length ?? 0), UiManager_1.UiManager.OpenView("VisionRefineSubResultView", e)
            }, this.QRg = (i, t) => {
                t && this.ERg.clear()
            }
    }
    get MRg() {
        var i;
        return void 0 !== this.dAg && this.dAg.IsSingleMode ? this.uGg : void 0 !== (i = this.k1c
            ?.CurrentCostType) ? this.cGg.get(i) : void 0
    }
    set MRg(i) {
        var t;
        void 0 !== this.dAg && this.dAg.IsSingleMode ? this.uGg = i : void 0 !== (t = this.k1c
            ?.CurrentCostType) && (void 0 === i ? this.cGg.delete(t) : this.cGg.set(t, i))
    }
    get q1c() {
        if (0 !== this.IRg) return this.k1c?.GetSelection()
    }
    get GRg() {
        var i = this.k1c?.CurrentSelectedList;
        return void 0 === i ? void 0 : i.filter(i => {
            return void 0 === this.MRg || void 0 !== (i = ModelManager_1.ModelManager.PhantomBattleModel
                    .GetPhantomDataBase(i.GetUniqueId())) && this.MRg.PropItemId !== i
                .GetPhantomFirstMainProp()
                .Yws
        })
    }
    get dAg() {
        if (void 0 !== this.ExtraParams) return this.ExtraParams
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIHorizontalLayout],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIHorizontalLayout],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIVerticalLayout],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIGridLayout],
            [17, UE.UIItem],
            [18, UE.UIText],
            [19, UE.UIButtonComponent],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [24, UE.UILayoutBase]
        ], this.BtnBindInfo = [
            [5, this.z1c],
            [2, this.J1c],
            [19, this.FRg]
        ]
    }
    async Ojp() {
        this.uAg = new VisionRefineSlotItem_1.VisionRefineSlotItem(this.VRg), await this.uAg
            .CreateThenShowByActorAsync(this.GetItem(22)
                .GetOwner())
    }
    async Fjp() {
        this.cAg = new VisionRefineSlotItem_1.VisionRefineSlotItem(this.NRg), await this.cAg
            .CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())
    }
    async Njp() {
        this.k1c = new VisionRefineChoosePanel_1.VisionRefineChoosePanel, this.k1c.CurrentRefineType = this.IRg,
            this.k1c.OnClickCloseCallBack = this.ouc, this.k1c.OnChangeCallBack = this.X1c, this.k1c
            .OnChangeMultiCallback = this.qRg, this.k1c.OnCostTabChangeCallback = this.ORg, this.k1c
            .OnGetMainPropItemIdCallback = this.kRg, await this.k1c.CreateByResourceIdAsync(
                "UiItem_VisionRefineListCost", this.GetItem(0))
    }
    async Vjp() {
        this.yRg = new VisionRefineAttributePanelLite_1.VisionRefineAttributePanelLite, this.yRg
            .BindClickCallBack(this.suc), await this.yRg.CreateThenShowByActorAsync(this.GetItem(23)
                .GetOwner()), this.yRg.RefreshTitle(CalabashDefine_1
                .VISION_REFINE_ATTRIBUTE_PANEL_TITLE_TEXT_ID)
    }
    async Hjp() {
        this.SRg = new VisionRefineAttributePanelLite_1.VisionRefineAttributePanelLite, this.SRg
            .BindClickCallBack(this.suc), await this.SRg.CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner()), this.SRg.RefreshTitle(CalabashDefine_1
                .VISION_REFINE_ATTRIBUTE_PANEL_TITLE_TEXT_ID)
    }
    async jjp() {
        this.U1a = new VisionRefineCostItem_1.VisionRefineCostItem, await this.U1a.CreateThenShowByActorAsync(
            this.GetItem(8)
            .GetOwner())
    }
    async $jp() {
        this.TRg = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(9), this.PRg), await this.TRg
            .RefreshByDataAsync(this.KRg())
    }
    async Wjp() {
        this.bRg = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(13), this.ARg), await this.bRg
            .RefreshByDataAsync(this.XRg())
    }
    async Kjp() {
        var i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("UiItem_RefiningAttribute"),
            t = this.GetLayoutBase(24),
            i = await this.LoadPrefabAsync(i, t.RootUIComp);
        this.U4p = new GenericLayout_1.GenericLayout(t, () => new VisionRefineMainAttributeItem_1
            .VisionRefineMainAttributeItem, i)
    }
    async Qjp() {
        this.RRg = new GenericLayout_1.GenericLayout(this.GetGridLayout(16), this.xRg), await this.RRg
            .RefreshByDataAsync(this.YRg())
    }
    async Xjp() {
        this.LRg = new VisionRefineInvalidTips_1.VisionRefineInvalidTips, await this.LRg.CreateByActorAsync(this
            .GetItem(20)
            .GetOwner())
    }
    async OnBeforeStartAsync() {
        this.GetButton(5)
            ?.RootUIComp.SetUIActive(!1), this.F1c = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(
                6), this.H1c), await Promise.all([this.Ojp(), this.Fjp(), this.Njp(), this.Vjp(), this.Hjp(),
                this.jjp(), this.$jp(), this.Wjp(), this.Kjp(), this.Qjp(), this.Xjp()
            ])
    }
    OnStart() {
        this.eId(!1);
        var i = this.GetTabBehavior(UiTabSequence_1.UiTabSequence)
            ?.GetLevelSequencePlayer();
        i && (i.BindSequenceStartEvent(this.$1c), i.BindSequenceCloseEvent(this.W1c)), this.z3e(0), this.dGg()
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnVisionRefineResult, this.huc), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnVisionRefineBatchMainResult, this.HRg), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnVisionRefineSubPreviewResult, this.jRg), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnVisionRefineSubResult, this.QRg), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueChange, this.I3a)
    }
    OnShowUiTabViewFromToggle() {
        if (void 0 !== this.dAg) {
            var i = this.dAg;
            if (i.UniqueId) {
                var t = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(i.UniqueId);
                if (void 0 === t) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 64,
                    "当前声骸没有对应背包数据", ["uid", i.UniqueId]));
                this.k1c?.SetSelectionDummy(t), this.k1c?.SetSelection(t)
            }
            void 0 !== this.dAg.RefineType && (this.IRg = this.dAg.RefineType, this.k1c.CurrentRefineType = this
                .dAg.RefineType), this.z3e(i.ViewState, !0)
        }
    }
    OnBeforeShow() {
        this.j1c = !1, 1 !== this.IRg && this.k1c?.RemoveInvalidSelections(), this.Y1c(), this.iuc(), this.x4p()
    }
    OnAfterShow() {
        ModelManager_1.ModelManager.PhantomBattleModel.RecordVisionRefineRedDot(!1)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnVisionRefineResult, this.huc), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnVisionRefineBatchMainResult, this.HRg), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnVisionRefineSubPreviewResult, this.jRg),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnVisionRefineSubResult, this.QRg),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueChange, this.I3a)
    }
    iuc() {
        var i;
        void 0 !== this.dAg && this.dAg.IsSingleMode || (this.j1c = !0, i = ModelManager_1.ModelManager
            .InventoryModel.GetPhantomItemDataList(), this.k1c.RefreshList(i))
    }
    z3e(i, t = !1) {
        if (this.sBc !== i || t) {
            if (this.k1c?.SetActive(1 === i), this.F1c?.SetActive(2 !== i), this.U1a?.SetActive(2 === i), this
                .TRg?.SetActive(1 !== i), 1 !== i && this.TRg?.RefreshByDataAsync(this.KRg()), void 0 !== this
                .sBc) switch (i) {
                case 1:
                    this.lBc(this.sBc);
                    break;
                case 0:
                    this._Bc(this.sBc);
                    break;
                case 2:
                    this.cBc(this.sBc)
            }
            this.sBc = i, this.Y1c(), this.k1c?.ShowTipsComponent(void 0), 1 === i && EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "VisionRefineChooseStart")
        }
    }
    lBc(i) {
        this.j1c || this.iuc(), 0 === i ? (this.UiViewSequence.PlaySequence("SwitchA_1"), this.k1c
            .UiViewSequence.PlaySequence("SwitchA"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .CalabashEnterInternalView)) : 2 === i && (this.UiViewSequence.PlaySequence("SwitchB_2"),
            this.k1c.UiViewSequence.PlaySequence("SwitchA"), this.eId(!1))
    }
    _Bc(i) {
        1 === i ? (this.UiViewSequence.PlaySequence("SwitchA_2"), this.k1c.UiViewSequence.PlaySequence(
                    "SwitchB"), this.k1c.UiViewSequence.AddSequenceFinishEvent("SwitchB", this.Q1c),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CalabashQuitInternalView)) : 2 === i &&
            (this.UiViewSequence.PlaySequence("SwitchC_1"), EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.CalabashQuitInternalView), this.eId(!1))
    }
    cBc(i) {
        this.eId(!0, 0 === i), 0 === i ? (this.UiViewSequence.PlaySequence("SwitchC_2"), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.CalabashEnterInternalView)) : 1 === i && (this
            .UiViewSequence.AddSequenceFinishEvent("SwitchB_1", this.K1c), this.UiViewSequence.PlaySequence(
                "SwitchB_1"), this.k1c.UiViewSequence.PlaySequence("SwitchB"))
    }
    mAg() {
        let i = !0;
        var t;
        this.dAg && void 0 !== (t = this.dAg)
            .SlotInteractive && (i = t.SlotInteractive), (0 === this.IRg ? this.uAg : this.cAg)
            .SetBtnInteractive(i)
    }
    Y1c() {
        this.JRg(), this.zRg(), this.fAg(), this.ITt()
    }
    ITt() {
        var i;
        this.dAg && this.dAg.IsSingleMode ? (i = this.o2g(), this.dAg.CurrencyChangeCallback?.(i), this.k1c
            ?.RefreshCurrency(void 0)) : (i = this.o2g(), this.k1c?.RefreshCurrency(i))
    }
    o2g() {
        const e = [];
        switch (this.IRg) {
            case 0:
                var i = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionRefineMaterialDefaultCost();
                i && i.forEach((i, t) => {
                    e.push(t)
                });
                break;
            case 1:
                i = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionRefineSubMaterialDefaultCost();
                i && i.forEach((i, t) => {
                    e.push(t)
                })
        }
        return e
    }
    fAg() {
        0 === this.IRg ? this.B4p() : 1 === this.IRg && this.k4p()
    }
    B4p() {
        var t = this.k1c?.CurrentSelectedList;
        if (void 0 === t || 0 === t.length) this.LRg?.SetUiActive(!1), this.GetButton(2)
            ?.RootUIComp.SetUIActive(!0);
        else {
            let i = 0;
            for (const s of t) {
                var e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(s.GetUniqueId());
                e && e.GetVisionIfCanRefine(this.IRg) && (i += 1)
            }
            0 === i ? (this.LRg?.SetUiActive(!0), this.LRg?.RefreshExternalByData({
                    LockDescriptionTextId: CalabashDefine_1.VISION_REFINE_MAIN_INVALID_REASON_TEXT_ID,
                    LockDescriptionTextArgs: void 0
                }), this.GetButton(2)
                ?.RootUIComp.SetUIActive(!1)) : (this.LRg?.SetUiActive(!1), this.GetButton(2)
                ?.RootUIComp.SetUIActive(!0))
        }
    }
    k4p() {
        var i;
        void 0 === this.q1c ? (this.LRg?.SetUiActive(!1), this.GetButton(2)
            ?.RootUIComp.SetUIActive(!0)) : (i = !(i = ModelManager_1.ModelManager.PhantomBattleModel
                .GetPhantomBattleData(this.q1c.GetUniqueId())) || !i.GetVisionIfCanRefine(this.IRg), this
            .LRg?.SetUiActive(i), this.GetButton(2)
            ?.RootUIComp.SetUIActive(!i), i && this.LRg?.RefreshExternalByData({
                LockDescriptionTextId: CalabashDefine_1.VISION_REFINE_SUB_INVALID_REASON_TEXT_ID,
                LockDescriptionTextArgs: void 0
            }))
    }
    JRg() {
        0 !== this.IRg ? (this.GetItem(21)
            ?.SetUIActive(!1), this.GetItem(15)
            ?.SetUIActive(!1), this.yRg?.SetActive(!1)) : (this.q4p(), this.G4p(), this.O4p(), this.F4p(),
            this.N4p())
    }
    q4p() {
        this.GetItem(21)
            ?.SetUIActive(1 !== this.sBc), this.GetItem(15)
            ?.SetUIActive(1 === this.sBc), this.SRg?.SetActive(1 === this.sBc), 1 === this.sBc && this.SRg
            ?.RefreshItemSwitch(this.MRg)
    }
    G4p() {
        var i = 2 === this.sBc && void 0 !== this.dAg;
        this.yRg?.SetActive(i), this.yRg?.RefreshInteractive(!0), i && (this.yRg?.RefreshItemSwitch(this.MRg),
            void 0 === (i = this.dAg?.UniqueId) || (i = ModelManager_1.ModelManager.PhantomBattleModel
                .GetPhantomBattleData(i)) && i.GetVisionIfCanRefine(this.IRg) || this.yRg
            ?.RefreshInteractive(!1))
    }
    O4p() {
        if (this.RRg?.SetActive(1 === this.sBc), 1 === this.sBc) {
            var i = this.RRg?.GetLayoutItemList();
            if (void 0 !== i)
                for (var [t, e] of i.entries()) {
                    var s = this.k1c.CurrentSelectedList;
                    void 0 !== s && t < s.length ? (s = s[t].GetUniqueId(), t = ModelManager_1.ModelManager
                        .PhantomBattleModel.GetPhantomDataBase(s), s = ModelManager_1.ModelManager
                        .InventoryModel.GetPhantomItemData(s), e.RefreshByData(s, !1, t.GetCost()), e
                        .SetBtnInteractive(!0)) : (e.SetBtnInteractive(!1), e.RefreshEmpty())
                }
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18), CalabashDefine_1
                .VISION_REFINE_SELECTED_TEXT_ID, this.k1c?.CurrentSelectedList?.length ?? 0, 10)
        }
    }
    F4p() {
        var i;
        this.mAg(), 2 === this.sBc && void 0 !== this.dAg ? (i = this.dAg.UniqueId, this.gAg(i, !0)) : this.gAg(
            void 0, !0)
    }
    N4p() {
        this.GetItem(3)
            ?.SetUIActive(0 === this.sBc), this.GetItem(8)
            ?.SetUIActive(0 !== this.sBc);
        var i = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionRefineMaterialDefaultCost();
        if (0 === this.sBc) {
            const e = new Array;
            i.forEach((i, t) => {
                t = {
                    ItemId: t,
                    IncId: 0,
                    Count: 0,
                    SelectedCount: 0
                };
                e.push(t)
            }), this.F1c.RefreshByData(e)
        } else {
            var t = this.GRg;
            t && (void 0 === (t = ModelManager_1.ModelManager.PhantomBattleModel
                .GetVisionListRefineMainMaterialCost(t.map(i => i.GetUniqueId()))) ? this.RGt(new Map([
                ...i
            ].map(([i]) => [i, 0]))) : this.RGt(t))
        }
    }
    zRg() {
        1 !== this.IRg ? this.GetItem(11)
            ?.SetUIActive(!1) : (this.GetItem(11)
                ?.SetUIActive(!0), this.mAg(), this.V4p(), this.H4p(), this.j4p())
    }
    V4p() {
        var i = 0 === this.sBc && !this.q1c;
        this.GetItem(3)
            ?.SetUIActive(i), this.GetItem(8)
            ?.SetUIActive(!i);
        let t = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionRefineSubMaterialDefaultCost();
        if (this.q1c && (t = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionRefineSubMaterialCost(this
                .ERg.size)), i) {
            const e = new Array;
            t.forEach((i, t) => {
                t = {
                    ItemId: t,
                    IncId: 0,
                    Count: this.q1c ? i : 0,
                    SelectedCount: 0
                };
                e.push(t)
            }), this.F1c.RefreshByData(e)
        } else t ? this.RGt(t) : this.GetItem(8)
            ?.SetUIActive(!1)
    }
    H4p() {
        var i = 1 === this.sBc || void 0 !== this.q1c;
        this.GetItem(12)
            ?.SetUIActive(i), void 0 === this.q1c && this.ERg.clear(), i && (this.bRg?.RefreshByData(this
            .XRg()), this.U4p?.RefreshByData(this.$4p())), this.U4p?.GetRootUiItem()
            ?.SetUIActive(i && 2 !== this.sBc)
    }
    j4p() {
        var i;
        this.q1c ? (i = this.q1c.GetUniqueId(), this.gAg(i, 2 === this.sBc)) : this.cAg.RefreshEmpty(), this
            .x4p()
    }
    gAg(i, t) {
        var e, s = 0 === this.IRg ? this.uAg : this.cAg;
        void 0 === i ? s.RefreshEmpty() : (e = ModelManager_1.ModelManager.PhantomBattleModel
            .GetPhantomDataBase(i), i = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(i), s
            .RefreshByData(i, t, e.GetCost()))
    }
    RGt(i) {
        1 === i.size ? i.forEach((i, t) => {
            this.U1a?.SetCost(t, i)
        }) : Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 87, "检查数据重构的材料消耗配置，目前只展示一个材料消耗")
    }
    OnClickCloseRoot() {
        return 2 === this.sBc && (this.z3e(1), !0)
    }
    A4p() {
        if (void 0 !== this.dAg && this.dAg.IsSingleMode) {
            if (2 !== this.sBc) return
        } else if (1 !== this.sBc) return void this.z3e(1);
        if (void 0 === this.k1c?.CurrentSelectedList || 0 === this.k1c.CurrentSelectedList.length)
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1
                .VISION_REFINE_CHOSEN_LACK_TIP_TEXT_ID);
        else {
            var t = this.GRg;
            if (void 0 === t || 0 === t.length) ControllerHolder_1.ControllerHolder.ScrollingTipsController
                .ShowTipsByTextId(CalabashDefine_1.VISION_REFINE_MAIN_NON_VALID_TIP_TEXT_ID);
            else if (this.H_1() && this.$_1())
                if (this.dAg && this.dAg.IsSingleMode) {
                    let i = void 0;
                    for (const e of t) i = e.GetUniqueId();
                    void 0 !== i && (ControllerHolder_1.ControllerHolder.CalabashController
                        .RequestPhantomPolishRequest(i, this.MRg.PropItemId), this.MRg = void 0)
                } else ControllerHolder_1.ControllerHolder.CalabashController.RequestPhantomBatchPolishRequest(t
                    .map(i => i.GetUniqueId()), this.MRg.PropItemId)
        }
    }
    D4p() {
        if (this.q1c) {
            if (this.H_1()) {
                let i = void 0;
                var t = [],
                    s = this.ERg.size,
                    h = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionRefineSubMaterialCost(s);
                let e = 0;
                h?.forEach((i, t) => {
                    e = i
                }), this.ERg.size <= 0 ? (i = 447, t.push(e.toString())) : (i = 450, t.push(s.toString(), e
                    .toString()));
                h = new ConfirmBoxDefine_1.ConfirmBoxDataNew(i);
                h.TextArgs = t, h.FunctionMap.set(2, () => {
                    ControllerHolder_1.ControllerHolder.CalabashController
                        .RequestPhantomVicePolishRequest(this.q1c.GetUniqueId(), [...this.ERg])
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(h)
            }
        } else 0 === this.sBc ? this.z3e(1) : ControllerHolder_1.ControllerHolder.ScrollingTipsController
            .ShowTipsByTextId(CalabashDefine_1.VISION_REFINE_CHOSEN_LACK_TIP_TEXT_ID)
    }
    H_1() {
        if (0 === this.IRg) {
            var i = this.GRg;
            if (void 0 === i) return !1;
            var t = [];
            for (const e of i) t.push(e.GetUniqueId());
            return ModelManager_1.ModelManager.PhantomBattleModel.IsVisionListRefineMainMaterialEnough(t) ? !0 :
                (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1
                    .VISION_REFINE_MATERIAL_LACK_TIP_TEXT_ID), !1)
        }
        return 1 === this.IRg && (5 <= (i = this.ERg.size) ? (ControllerHolder_1.ControllerHolder
                .ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1
                    .VISION_REFINE_SUB_LOCK_ALL_TIP_TEXT_ID), !1) : !!ModelManager_1.ModelManager
            .PhantomBattleModel.IsVisionRefineSubMaterialEnough(i) || (ControllerHolder_1.ControllerHolder
                .ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1
                    .VISION_REFINE_MATERIAL_LACK_TIP_TEXT_ID), !1))
    }
    $_1() {
        return !!this.MRg || (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
            CalabashDefine_1.VISION_REFINE_MAIN_NOT_CHOOSE_ATTRIBUTE_TIP_TEXT_ID), !1)
    }
    eId(i, t) {
        if (this.GetItem(7)
            .bIsUIActive !== i) {
            if (this.dAg) {
                var e = this.dAg;
                if (void 0 !== e.ActiveCaptionItem) return void this.GetItem(7)
                    .SetUIActive(e.ActiveCaptionItem)
            }
            this.lqe || (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(7)), this.lqe
                    .SetCloseCallBack(this.rki)), this.lqe.SetUiActive(i), i && t && this.UiViewSequence
                .PlaySequence("CaptionIn")
        }
    }
    KRg() {
        var i = [];
        for (const [e, s] of CalabashDefine_1.visionRefineRefineMap) {
            var t = new VisionRefineRefineTab_1.VisionRefineRefineTabData;
            t.IsChosen = e === this.IRg, t.RefineType = e, t.TabTextId = s, t.OnClick = () => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Calabash", 64, "点击主音辅音tab", ["type", e]), this
                    .ZRg(e), this.IRg = e, this.k1c.CurrentRefineType = e, this.Y1c(), this.iuc()
            }, t.CanChangeExecute = i => i !== this.IRg, i.push(t)
        }
        return i
    }
    x4p() {
        var i, t = UiManager_1.UiManager.GetViewByName("CalabashRootView");
        t && (i = 1 === this.IRg && void 0 !== this.q1c, t.ShowCostItemCaption(i ? this.o2g() : []))
    }
    ZRg(i) {
        if (void 0 !== this.TRg)
            for (const t of this.TRg.GetLayoutItemList()) t.CheckChosen(i) ? t.OnSelected(!1) : t.OnDeselected(!
                1)
    }
    XRg() {
        var t = [];
        if (void 0 === this.q1c) {
            var e = new VisionRefineAttributeItem_1.VisionRefineAttributeItemData;
            for (let i = 0; i < 5; i++) e.NameTextId = CalabashDefine_1.VISION_REFINE_UNSELECTED_TEXT_ID, e
                .CanInteractive = !1, e.ForceCheckboxActive = !1, t.push(e)
        } else {
            var i = this.q1c.GetUniqueId(),
                s = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(i)
                ?.GetEquipmentViewPreviewData();
            for (let i = 0; i < 5; i++) {
                var h = new VisionRefineAttributeItem_1.VisionRefineAttributeItemData;
                if (void 0 !== s && void 0 !== s[i] && void 0 !== s[i].PhantomSubProp) {
                    h.NameTextId = s[i].GetSubPropName(), h.NumberText = s[i].GetAttributeValueString(), h
                        .IsChosen = this.ERg.has(i);
                    var n = s[i].PhantomSubProp.Yws;
                    const a = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(n);
                    h.IsRecommend = !!this.dAg?.RecommendRefineSubList && void 0 !== this.dAg
                        .RecommendRefineSubList.find(i => i.GetAttrId() === a.PropId && i.GetAddType() === a
                            .AddType), h.CanInteractive = 5 === s.length, h.ForceCheckboxActive = !0
                } else h.NameTextId = CalabashDefine_1.VISION_REFINE_NON_UPGRADE_TEXT_ID, h.CanInteractive = !1,
                    h.ForceCheckboxActive = !1;
                t.push(h)
            }
        }
        return t
    }
    $Rg() {
        return ControllerHolder_1.ControllerHolder.CalabashController.BuildRefineSubVerticalLeftDataByUid(this
            .q1c?.GetUniqueId(), this.ERg, this.dAg?.RecommendRefineSubList)
    }
    WRg(i) {
        return ControllerHolder_1.ControllerHolder.CalabashController.BuildRefineSubVerticalRightDataByUid(this
            .q1c?.GetUniqueId(), i.Wws, this.ERg, this.dAg?.RecommendRefineSubList)
    }
    YRg() {
        var t = [];
        for (let i = 0; i < 10; i++) t.push(new VisionRefineSlotItem_1.VisionRefineSlotItemData);
        return t
    }
    $4p() {
        var i = [];
        if (void 0 !== this.q1c) {
            var t = this.q1c.GetUniqueId(),
                t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(t)
                ?.GetMainPropShowAttributeList(1);
            if (t && !(t.length <= 0))
                for (const h of t) {
                    var e = new VisionRefineAttributeItem_1.VisionRefineAttributeItemData,
                        s = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexInfo(h.Id);
                    s && (e.NameTextId = s.Name, e.IconPath = s.Icon, e.NumberText = ModelManager_1.ModelManager
                        .AttributeModel.GetFormatAttributeValueString(h.Id, h.BaseValue, h.IsRatio), i.push(
                            e))
                }
        }
        return i
    }
    dGg() {
        this.uGg = void 0, this.cGg.clear()
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        return "Filter" === i[0] && (i = this.k1c?.GetFilterToggleItem()) ? [i, i] : void 0
    }
}
exports.VisionRefineTabView = VisionRefineTabView;
//# sourceMappingURL=VisionRefineTabView.js.map
