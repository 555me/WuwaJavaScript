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
    VisionRefineMaterialItem_1 = require("./VisionRefineMaterialItem"),
    VisionRefineRefineTab_1 = require("./VisionRefineRefineTab"),
    VisionRefineSlotItem_1 = require("./VisionRefineSlotItem"),
    VisionRefineSubResultView_1 = require("./VisionRefineSubResultView");
class VisionRefineTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.sAg = void 0, this.aAg = void 0, this.k1c = void 0, this.fRg = void 0, this.gRg = void 0, this.lqe = void 0, this.F1c = void 0, this.sBc = void 0, this.AOg = void 0, this.DOg = new Map, this.pRg = new Set, this.j1c = !1, this.U1a = void 0, this.vRg = 0, this.yRg = void 0, this.SRg = void 0, this.MRg = void 0, this.ERg = void 0, this.H1c = () => {
            return new VisionRefineMaterialItem_1.VisionRefineMaterialItem
        }, this.TRg = () => new VisionRefineRefineTab_1.VisionRefineRefineTab, this.bRg = () => {
            var i = new VisionRefineAttributeItem_1.VisionRefineAttributeItem;
            return i.OnSelectedCallback = this.RRg, i.OnDeselectedCallback = this.LRg, i
        }, this.wRg = () => {
            var i = new VisionRefineSlotItem_1.VisionRefineSlotItem(this.PRg);
            return i.OnGetMainPropItemIdCallback = this.ARg, i.OnIsShouldElementItemDownCallback = this.Ykg, i
        }, this.$1c = i => {
            "Start" !== i && "ShowView" !== i && "Sle" !== i || UiLayer_1.UiLayer.SetShowMaskLayer("VisionRefineTabView", !0)
        }, this.W1c = i => {
            "Start" !== i && "ShowView" !== i && "Sle" !== i || UiLayer_1.UiLayer.SetShowMaskLayer("VisionRefineTabView", !1)
        }, this.Q1c = () => {
            this.k1c.SetActive(!1), this.k1c.UiViewSequence.RemoveSequenceFinishEvent("SwitchB", this.Q1c)
        }, this.K1c = () => {
            this.k1c.SetActive(!1), this.UiViewSequence.RemoveSequenceFinishEvent("SwitchB_1", this.K1c)
        }, this.X1c = i => {
            this.pRg.clear(), this.Y1c()
        }, this.DRg = i => {
            this.Y1c()
        }, this.p5t = i => {
            this.CRg = i, this.Y1c(), this.iuc()
        }, this.oAg = () => {
            var i = [],
                t = this.k1c?.CurrentSelectedList;
            if (void 0 !== t)
                for (const s of t) {
                    var e = s.GetUniqueId(),
                        e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(e);
                    void 0 !== e && (e = e.GetPhantomFirstMainProp().Yws, i.push(e))
                }
            return i
        }, this.URg = () => {
            this.gRg.RefreshItemSwitch(void 0), this.Y1c()
        }, this.ARg = () => this.CRg?.PropItemId, this.Ykg = () => !0, this.z1c = () => {
            var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(262);
            ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
        }, this.J1c = () => {
            if (this.k1c?.ShowTipsComponent(void 0), 0 === this.vRg) {
                if (void 0 !== this.hAg && this.hAg.IsSingleMode) {
                    if (2 !== this.sBc) return
                } else if (1 !== this.sBc) return void this.z3e(1);
                if (void 0 === this.k1c?.CurrentSelectedList || 0 === this.k1c.CurrentSelectedList.length) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1.VISION_REFINE_CHOSEN_LACK_TIP_TEXT_ID);
                else {
                    var t = this.xRg;
                    if (void 0 === t || 0 === t.length) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1.VISION_REFINE_MAIN_NON_VALID_TIP_TEXT_ID);
                    else if (this.H_1() && this.$_1())
                        if (this.hAg && this.hAg.IsSingleMode) {
                            let i = void 0;
                            for (const e of t) i = e.GetUniqueId();
                            void 0 !== i && (ControllerHolder_1.ControllerHolder.CalabashController.RequestPhantomPolishRequest(i, this.CRg.PropItemId), this.CRg = void 0)
                        } else ControllerHolder_1.ControllerHolder.CalabashController.RequestPhantomBatchPolishRequest(t.map(i => i.GetUniqueId()), this.CRg.PropItemId)
                }
            } else if (1 === this.vRg)
                if (this.q1c) {
                    if (this.H_1()) {
                        let i = void 0;
                        var t = [],
                            s = this.pRg.size,
                            h = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionRefineSubMaterialCost(s);
                        let e = 0;
                        h?.forEach((i, t) => {
                            e = i
                        }), this.pRg.size <= 0 ? (i = 447, t.push(e.toString())) : (i = 450, t.push(s.toString(), e.toString()));
                        h = new ConfirmBoxDefine_1.ConfirmBoxDataNew(i);
                        h.TextArgs = t, h.FunctionMap.set(2, () => {
                            ControllerHolder_1.ControllerHolder.CalabashController.RequestPhantomVicePolishRequest(this.q1c.GetUniqueId(), [...this.pRg])
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(h)
                    }
                } else 0 === this.sBc ? this.z3e(1) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1.VISION_REFINE_CHOSEN_LACK_TIP_TEXT_ID)
        }, this.BRg = () => {
            this.k1c?.ShowTipsComponent(void 0), this.k1c?.ClearCurrentCostMultiChoose(), this.CRg = void 0, this.Y1c(), this.iuc()
        }, this.kRg = i => {
            i && 1 === this.sBc || (i || this.k1c.ClearSelection(), 1 !== this.sBc && this.z3e(1))
        }, this.qRg = () => {
            1 !== this.sBc && this.z3e(1)
        }, this.PRg = (i, t) => {
            t = this.k1c?.CurrentSelectedList?.[t];
            i ? this.k1c.ShowTipsComponent(t) : i || void 0 !== t && (this.k1c?.RefreshSelectionByItemData(t), this.k1c?.ShowTipsComponent(void 0))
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
                    if (void 0 !== this.hAg && this.hAg.IsSingleMode) e = this.hAg.UniqueId, i = !0;
                    else {
                        let i = void 0;
                        for (const o of ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList())
                            if (!(o.GetConfig().QualityId < 5)) {
                                var r = o.GetConfig().Rarity;
                                if (ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRareConfig(r).Cost === t) {
                                    i = o;
                                    break
                                }
                            } void 0 !== i && (e = i.GetUniqueId())
                    }
                    void 0 !== e && (n = this.p5t, h = this.oAg, s = this.CRg, h = {
                        GetSelectedPropItemIdList: h,
                        Callback: n,
                        DataConfirmed: i,
                        IncId: e,
                        SelectAttribute: s
                    }, UiManager_1.UiManager.OpenView("VisionRefineAttributeSelectView", h))
                }
            }
        }, this.RRg = i => {
            if (this.k1c?.ShowTipsComponent(void 0), 4 === this.pRg.size) return ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1.VISION_REFINE_SUB_LOCK_ALL_TIP_TEXT_ID), !1;
            this.pRg.add(i);
            i = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionRefineSubMaterialCost(this.pRg.size);
            return void 0 !== i && this.RGt(i), !0
        }, this.LRg = i => {
            if (this.k1c?.ShowTipsComponent(void 0), 0 === this.pRg.size) return !1;
            this.pRg.delete(i);
            i = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionRefineSubMaterialCost(this.pRg.size);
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
                PropIndexId: this.CRg?.PropIndexId
            };
            this.hAg && void 0 !== (t = this.hAg).ResultShowTips && (i.ShowTips = t.ResultShowTips), UiManager_1.UiManager.OpenView("VisionRefineResultView", i, (i, t) => {
                i && (UiManager_1.UiManager.GetView(t).OnCloseCallback = this.hBc, !!this.hAg && this.hAg.IsSingleMode || (this.k1c?.ClearSelection(), this.z3e(0), this.GetItem(3)?.SetAlpha(1)), this.CRg = void 0)
            })
        }, this.hBc = i => {
            !i || !!this.hAg && this.hAg.IsSingleMode || this.z3e(1)
        }, this.ORg = i => {
            i = {
                Response: void 0,
                ResponseBatch: i,
                ShowTips: !1,
                PropIndexId: this.CRg?.PropIndexId
            };
            UiManager_1.UiManager.OpenView("VisionRefineResultView", i, (i, t) => {
                i && (this.CRg = void 0, this.k1c?.ClearCurrentCostMultiChoose())
            })
        }, this.GRg = i => {
            const t = this.q1c.GetUniqueId();
            var e = new VisionRefineSubResultView_1.VisionRefineBatchResultViewData;
            e.LeftAttrList = this.FRg(), e.RightAttrList = this.NRg(i), e.OnClickCancel = async () => {
                await ControllerHolder_1.ControllerHolder.CalabashController.RequestPhantomVicePolishAckRequest(t, !1)
            }, e.OnClickConfirm = async () => {
                await ControllerHolder_1.ControllerHolder.CalabashController.RequestPhantomVicePolishAckRequest(t, !0), this.pRg?.clear()
            }, e.UniqueId = t, UiManager_1.UiManager.OpenView("VisionRefineSubResultView", e)
        }, this.VRg = (i, t) => {
            t && this.pRg.clear()
        }
    }
    get CRg() {
        var i;
        return void 0 !== this.hAg && this.hAg.IsSingleMode ? this.AOg : void 0 !== (i = this.k1c?.CurrentCostType) ? this.DOg.get(i) : void 0
    }
    set CRg(i) {
        var t;
        void 0 !== this.hAg && this.hAg.IsSingleMode ? this.AOg = i : void 0 !== (t = this.k1c?.CurrentCostType) && (void 0 === i ? this.DOg.delete(t) : this.DOg.set(t, i))
    }
    get q1c() {
        if (0 !== this.vRg) return this.k1c?.GetSelection();
        Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 64, "只有辅音洗练才有单选逻辑")
    }
    get xRg() {
        var i = this.k1c?.CurrentSelectedList;
        return void 0 === i ? void 0 : i.filter(i => {
            return void 0 === this.CRg || void 0 !== (i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(i.GetUniqueId())) && this.CRg.PropItemId !== i.GetPhantomFirstMainProp().Yws
        })
    }
    get hAg() {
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
            [23, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.z1c],
            [2, this.J1c],
            [19, this.BRg]
        ]
    }
    async OnBeforeStartAsync() {
        this.GetButton(5)?.RootUIComp.SetUIActive(!1), this.sAg = new VisionRefineSlotItem_1.VisionRefineSlotItem(this.qRg), await this.sAg.CreateThenShowByActorAsync(this.GetItem(22).GetOwner()), this.aAg = new VisionRefineSlotItem_1.VisionRefineSlotItem(this.kRg), await this.aAg.CreateThenShowByActorAsync(this.GetItem(1).GetOwner()), this.k1c = new VisionRefineChoosePanel_1.VisionRefineChoosePanel, this.k1c.CurrentRefineType = this.vRg, this.k1c.OnClickCloseCallBack = this.ouc, this.k1c.OnChangeCallBack = this.X1c, this.k1c.OnChangeMultiCallback = this.DRg, this.k1c.OnCostTabChangeCallback = this.URg, this.k1c.OnGetMainPropItemIdCallback = this.ARg, await this.k1c.CreateByResourceIdAsync("UiItem_VisionRefineListCost", this.GetItem(0)), this.fRg = new VisionRefineAttributePanelLite_1.VisionRefineAttributePanelLite, this.fRg.BindClickCallBack(this.suc), await this.fRg.CreateThenShowByActorAsync(this.GetItem(23).GetOwner()), this.fRg.RefreshTitle(CalabashDefine_1.VISION_REFINE_ATTRIBUTE_PANEL_TITLE_TEXT_ID), this.gRg = new VisionRefineAttributePanelLite_1.VisionRefineAttributePanelLite, this.gRg.BindClickCallBack(this.suc), await this.gRg.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()), this.gRg.RefreshTitle(CalabashDefine_1.VISION_REFINE_ATTRIBUTE_PANEL_TITLE_TEXT_ID), this.F1c = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6), this.H1c), this.U1a = new VisionRefineCostItem_1.VisionRefineCostItem, await this.U1a.CreateThenShowByActorAsync(this.GetItem(8).GetOwner()), this.yRg = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(9), this.TRg), await this.yRg.RefreshByDataAsync(this.HRg()), this.SRg = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(13), this.bRg), this.MRg = new GenericLayout_1.GenericLayout(this.GetGridLayout(16), this.wRg), await this.MRg.RefreshByDataAsync(this.$Rg()), this.ERg = new VisionRefineInvalidTips_1.VisionRefineInvalidTips, await this.ERg.CreateByActorAsync(this.GetItem(20).GetOwner())
    }
    OnStart() {
        this.eId(!1);
        var i = this.GetTabBehavior(UiTabSequence_1.UiTabSequence)?.GetLevelSequencePlayer();
        i && (i.BindSequenceStartEvent(this.$1c), i.BindSequenceCloseEvent(this.W1c)), this.z3e(0), this.UOg()
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnVisionRefineResult, this.huc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnVisionRefineBatchMainResult, this.ORg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnVisionRefineSubPreviewResult, this.GRg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnVisionRefineSubResult, this.VRg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueChange, this.I3a)
    }
    OnShowUiTabViewFromToggle() {
        if (void 0 !== this.hAg) {
            var i = this.hAg;
            if (i.UniqueId) {
                var t = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(i.UniqueId);
                if (void 0 === t) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 64, "当前声骸没有对应背包数据", ["uid", i.UniqueId]));
                this.k1c?.SetSelectionDummy(t), this.k1c?.SetSelection(t)
            }
            void 0 !== this.hAg.RefineType && (this.vRg = this.hAg.RefineType, this.k1c.CurrentRefineType = this.hAg.RefineType), this.z3e(i.ViewState, !0)
        }
    }
    OnBeforeShow() {
        this.j1c = !1, 1 !== this.vRg && this.k1c?.RemoveInvalidSelections(), this.Y1c(), this.iuc()
    }
    OnAfterShow() {
        ModelManager_1.ModelManager.PhantomBattleModel.RecordVisionRefineRedDot(!1)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnVisionRefineResult, this.huc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnVisionRefineBatchMainResult, this.ORg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnVisionRefineSubPreviewResult, this.GRg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnVisionRefineSubResult, this.VRg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueChange, this.I3a)
    }
    iuc() {
        var i;
        void 0 !== this.hAg && this.hAg.IsSingleMode || (this.j1c = !0, i = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList(), this.k1c.RefreshList(i))
    }
    z3e(i, t = !1) {
        if (this.sBc !== i || t) {
            if (this.k1c?.SetActive(1 === i), this.F1c?.SetActive(2 !== i), this.U1a?.SetActive(2 === i), this.yRg?.SetActive(1 !== i), 1 !== i && this.yRg?.RefreshByDataAsync(this.HRg()), void 0 !== this.sBc) switch (i) {
                case 1:
                    this.lBc(this.sBc);
                    break;
                case 0:
                    this._Bc(this.sBc);
                    break;
                case 2:
                    this.cBc(this.sBc)
            }
            this.sBc = i, this.Y1c(), this.k1c?.ShowTipsComponent(void 0)
        }
    }
    lBc(i) {
        this.j1c || this.iuc(), 0 === i ? (this.UiViewSequence.PlaySequence("SwitchA_1"), this.k1c.UiViewSequence.PlaySequence("SwitchA"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CalabashEnterInternalView)) : 2 === i && (this.UiViewSequence.PlaySequence("SwitchB_2"), this.k1c.UiViewSequence.PlaySequence("SwitchA"), this.eId(!1))
    }
    _Bc(i) {
        1 === i ? (this.UiViewSequence.PlaySequence("SwitchA_2"), this.k1c.UiViewSequence.PlaySequence("SwitchB"), this.k1c.UiViewSequence.AddSequenceFinishEvent("SwitchB", this.Q1c), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CalabashQuitInternalView)) : 2 === i && (this.UiViewSequence.PlaySequence("SwitchC_1"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CalabashQuitInternalView), this.eId(!1))
    }
    cBc(i) {
        this.eId(!0, 0 === i), 0 === i ? (this.UiViewSequence.PlaySequence("SwitchC_2"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CalabashEnterInternalView)) : 1 === i && (this.UiViewSequence.AddSequenceFinishEvent("SwitchB_1", this.K1c), this.UiViewSequence.PlaySequence("SwitchB_1"), this.k1c.UiViewSequence.PlaySequence("SwitchB"))
    }
    lAg() {
        let i = !0;
        var t;
        this.hAg && void 0 !== (t = this.hAg).SlotInteractive && (i = t.SlotInteractive), (0 === this.vRg ? this.sAg : this.aAg).SetBtnInteractive(i)
    }
    Y1c() {
        this.WRg(), this.QRg(), this._Ag(), this.ITt()
    }
    ITt() {
        var i;
        this.hAg && this.hAg.IsSingleMode ? (i = this.Jkg(), this.hAg.CurrencyChangeCallback?.(i), this.k1c?.RefreshCurrency(void 0)) : (i = this.Jkg(), this.k1c?.RefreshCurrency(i))
    }
    Jkg() {
        const e = [];
        switch (this.vRg) {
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
    _Ag() {
        if (0 === this.vRg) {
            var t = this.k1c?.CurrentSelectedList;
            if (void 0 === t || 0 === t.length) return this.ERg?.SetUiActive(!1), void this.GetButton(2)?.RootUIComp.SetUIActive(!0);
            let i = 0;
            for (const s of t) {
                var e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(s.GetUniqueId());
                e && e.GetVisionIfCanRefine(this.vRg) && (i += 1)
            }
            void(0 === i ? (this.ERg?.SetUiActive(!0), this.ERg?.RefreshExternalByData({
                LockDescriptionTextId: CalabashDefine_1.VISION_REFINE_MAIN_INVALID_REASON_TEXT_ID,
                LockDescriptionTextArgs: void 0
            }), this.GetButton(2)?.RootUIComp.SetUIActive(!1)) : (this.ERg?.SetUiActive(!1), this.GetButton(2)?.RootUIComp.SetUIActive(!0)))
        } else 1 === this.vRg && (void 0 === this.q1c ? (this.ERg?.SetUiActive(!1), this.GetButton(2)?.RootUIComp.SetUIActive(!0)) : (t = !(t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(this.q1c.GetUniqueId())) || !t.GetVisionIfCanRefine(this.vRg), this.ERg?.SetUiActive(t), this.GetButton(2)?.RootUIComp.SetUIActive(!t), t && this.ERg?.RefreshExternalByData({
            LockDescriptionTextId: CalabashDefine_1.VISION_REFINE_SUB_INVALID_REASON_TEXT_ID,
            LockDescriptionTextArgs: void 0
        })))
    }
    WRg() {
        if (0 !== this.vRg) this.GetItem(21)?.SetUIActive(!1), this.GetItem(15)?.SetUIActive(!1), this.fRg?.SetActive(!1);
        else {
            this.GetItem(21)?.SetUIActive(1 !== this.sBc), this.GetItem(15)?.SetUIActive(1 === this.sBc), this.gRg?.SetActive(1 === this.sBc), 1 === this.sBc && this.gRg?.RefreshItemSwitch(this.CRg);
            var i = 2 === this.sBc && void 0 !== this.hAg;
            if (this.fRg?.SetActive(i), this.fRg?.RefreshInteractive(!0), i && (this.fRg?.RefreshItemSwitch(this.CRg), void 0 === (i = this.hAg?.UniqueId) || (i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(i)) && i.GetVisionIfCanRefine(this.vRg) || this.fRg?.RefreshInteractive(!1)), this.MRg?.SetActive(1 === this.sBc), 1 === this.sBc) {
                var i = this.MRg?.GetLayoutItemList();
                if (void 0 !== i)
                    for (var [t, e] of i.entries()) {
                        var s = this.k1c.CurrentSelectedList;
                        void 0 !== s && t < s.length ? (s = s[t].GetUniqueId(), t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(s), s = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(s), e.RefreshByData(s, !1, t.GetCost()), e.SetBtnInteractive(!0)) : (e.SetBtnInteractive(!1), e.RefreshEmpty())
                    }
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18), CalabashDefine_1.VISION_REFINE_SELECTED_TEXT_ID, this.k1c?.CurrentSelectedList?.length ?? 0, 10)
            }
            this.lAg(), 2 === this.sBc && void 0 !== this.hAg ? (i = this.hAg.UniqueId, this.uAg(i, !0)) : this.uAg(void 0, !0), this.GetItem(3)?.SetUIActive(0 === this.sBc), this.GetItem(8)?.SetUIActive(0 !== this.sBc);
            i = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionRefineMaterialDefaultCost();
            if (0 === this.sBc) {
                const n = new Array;
                i.forEach((i, t) => {
                    t = {
                        ItemId: t,
                        IncId: 0,
                        Count: 0,
                        SelectedCount: 0
                    };
                    n.push(t)
                }), this.F1c.RefreshByData(n)
            } else {
                var h = this.xRg;
                h && (void 0 === (h = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionListRefineMainMaterialCost(h.map(i => i.GetUniqueId()))) ? this.RGt(new Map([...i].map(([i]) => [i, 0]))) : this.RGt(h))
            }
        }
    }
    QRg() {
        if (1 !== this.vRg) this.GetItem(11)?.SetUIActive(!1);
        else {
            this.GetItem(11)?.SetUIActive(!0), this.lAg();
            var t = 0 === this.sBc && !this.q1c;
            this.GetItem(3)?.SetUIActive(t), this.GetItem(8)?.SetUIActive(!t);
            let i = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionRefineSubMaterialDefaultCost();
            if (this.q1c && (i = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionRefineSubMaterialCost(this.pRg.size)), t) {
                const e = new Array;
                i.forEach((i, t) => {
                    t = {
                        ItemId: t,
                        IncId: 0,
                        Count: this.q1c ? i : 0,
                        SelectedCount: 0
                    };
                    e.push(t)
                }), this.F1c.RefreshByData(e)
            } else i ? this.RGt(i) : this.GetItem(8)?.SetUIActive(!1);
            var t = 1 === this.sBc || void 0 !== this.q1c;
            this.GetItem(12)?.SetUIActive(t), void 0 === this.q1c && this.pRg.clear(), t && this.SRg?.RefreshByData(this.jRg()), this.q1c ? (t = this.q1c.GetUniqueId(), this.uAg(t, 2 === this.sBc)) : this.aAg.RefreshEmpty()
        }
    }
    uAg(i, t) {
        var e, s = 0 === this.vRg ? this.sAg : this.aAg;
        void 0 === i ? s.RefreshEmpty() : (e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(i), i = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(i), s.RefreshByData(i, t, e.GetCost()))
    }
    RGt(i) {
        1 === i.size ? i.forEach((i, t) => {
            this.U1a?.SetCost(t, i)
        }) : Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 87, "检查数据重构的材料消耗配置，目前只展示一个材料消耗")
    }
    OnClickCloseRoot() {
        return 2 === this.sBc && (this.z3e(1), !0)
    }
    H_1() {
        if (0 === this.vRg) {
            var i = this.xRg;
            if (void 0 === i) return !1;
            var t = [];
            for (const e of i) t.push(e.GetUniqueId());
            return ModelManager_1.ModelManager.PhantomBattleModel.IsVisionListRefineMainMaterialEnough(t) ? !0 : (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1.VISION_REFINE_MATERIAL_LACK_TIP_TEXT_ID), !1)
        }
        return 1 === this.vRg && (5 <= (i = this.pRg.size) ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1.VISION_REFINE_SUB_LOCK_ALL_TIP_TEXT_ID), !1) : !!ModelManager_1.ModelManager.PhantomBattleModel.IsVisionRefineSubMaterialEnough(i) || (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1.VISION_REFINE_MATERIAL_LACK_TIP_TEXT_ID), !1))
    }
    $_1() {
        return !!this.CRg || (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1.VISION_REFINE_MAIN_NOT_CHOOSE_ATTRIBUTE_TIP_TEXT_ID), !1)
    }
    eId(i, t) {
        if (this.GetItem(7).bIsUIActive !== i) {
            if (this.hAg) {
                var e = this.hAg;
                if (void 0 !== e.ActiveCaptionItem) return void this.GetItem(7).SetUIActive(e.ActiveCaptionItem)
            }
            this.lqe || (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(7)), this.lqe.SetCloseCallBack(this.rki)), this.lqe.SetUiActive(i), i && t && this.UiViewSequence.PlaySequence("CaptionIn")
        }
    }
    HRg() {
        var i = [];
        for (const [e, s] of CalabashDefine_1.visionRefineRefineMap) {
            var t = new VisionRefineRefineTab_1.VisionRefineRefineTabData;
            t.IsChosen = e === this.vRg, t.RefineType = e, t.TabTextId = s, t.OnClick = () => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Calabash", 64, "点击主音辅音tab", ["type", e]), this.KRg(e), this.vRg = e, this.k1c.CurrentRefineType = e, this.Y1c(), this.iuc()
            }, t.CanChangeExecute = i => i !== this.vRg, i.push(t)
        }
        return i
    }
    KRg(i) {
        if (void 0 !== this.yRg)
            for (const t of this.yRg.GetLayoutItemList()) t.CheckChosen(i) ? t.OnSelected(!1) : t.OnDeselected(!1)
    }
    jRg() {
        var t = [];
        if (void 0 === this.q1c) {
            var e = new VisionRefineAttributeItem_1.VisionRefineAttributeItemData;
            for (let i = 0; i < 5; i++) e.NameTextId = CalabashDefine_1.VISION_REFINE_UNSELECTED_TEXT_ID, e.CanInteractive = !1, e.ForceCheckboxActive = !1, t.push(e)
        } else {
            var i = this.q1c.GetUniqueId(),
                s = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(i)?.GetEquipmentViewPreviewData();
            for (let i = 0; i < 5; i++) {
                var h = new VisionRefineAttributeItem_1.VisionRefineAttributeItemData;
                if (void 0 !== s && void 0 !== s[i] && void 0 !== s[i].PhantomSubProp) {
                    h.NameTextId = s[i].GetSubPropName(), h.NumberText = s[i].GetAttributeValueString(), h.IsChosen = this.pRg.has(i);
                    var n = s[i].PhantomSubProp.Yws;
                    const r = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(n);
                    h.IsRecommend = !!this.hAg?.RecommendRefineSubList && void 0 !== this.hAg.RecommendRefineSubList.find(i => i.GetAttrId() === r.PropId && i.GetAddType() === r.AddType), h.CanInteractive = 5 === s.length, h.ForceCheckboxActive = !0
                } else h.NameTextId = CalabashDefine_1.VISION_REFINE_NON_UPGRADE_TEXT_ID, h.CanInteractive = !1, h.ForceCheckboxActive = !1;
                t.push(h)
            }
        }
        return t
    }
    FRg() {
        return ControllerHolder_1.ControllerHolder.CalabashController.BuildRefineSubVerticalLeftDataByUid(this.q1c?.GetUniqueId(), this.pRg, this.hAg?.RecommendRefineSubList)
    }
    NRg(i) {
        return ControllerHolder_1.ControllerHolder.CalabashController.BuildRefineSubVerticalRightDataByUid(this.q1c?.GetUniqueId(), i.Wws, this.pRg, this.hAg?.RecommendRefineSubList)
    }
    $Rg() {
        var t = [];
        for (let i = 0; i < 10; i++) t.push(new VisionRefineSlotItem_1.VisionRefineSlotItemData);
        return t
    }
    UOg() {
        this.AOg = void 0, this.DOg.clear()
    }
}
exports.VisionRefineTabView = VisionRefineTabView;
//# sourceMappingURL=VisionRefineTabView.js.map