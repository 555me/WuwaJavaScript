"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionRefineChoosePanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    FilterEntrance_1 = require("../../../Common/FilterSort/Filter/View/FilterEntrance"),
    SortEntrance_1 = require("../../../Common/FilterSort/Sort/View/SortEntrance"),
    ItemTipsComponent_1 = require("../../../Common/ItemTips/ItemTipsComponent"),
    ItemTipsUtilTool_1 = require("../../../Common/ItemTips/ItemTipsUtilTool"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    CalabashDefine_1 = require("../../CalabashDefine"),
    VisionRefineMediumItemGrid_1 = require("./VisionRefineMediumItemGrid"),
    VisionRefineTabCostItem_1 = require("./VisionRefineTabCostItem");
class VisionRefineChoosePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.w1c = [], this.sRg = [], this.aRg = void 0, this.UiViewSequence = void 0, this
            .Vvt = void 0, this.A1c = void 0, this.vpt = void 0, this.Mpt = void 0, this.hRg = new Map([
                [2, []],
                [1, []],
                [0, []]
            ]), this.lRg = void 0, this._Rg = void 0, this.uRg = 0, this.lqe = void 0, this
            .OnClickCloseCallBack = void 0, this.OnChangeCallBack = void 0, this.OnChangeMultiCallback = void 0,
            this.OnCostTabChangeCallback = void 0, this.OnGetMainPropItemIdCallback = void 0, this.sGe = () => {
                var i = new VisionRefineMediumItemGrid_1.VisionRefineMediumItemGrid;
                return i.BindOnExtendToggleStateChanged(this.x1c), i.BindOnCanExecuteChange(this.X8a), i
                    .BindReduceButtonCallback(this._Ag), i.CheckSelectByView = this.vRu, i.CheckWarningByView =
                    this.cRg, i.GetRefineType = () => this.CurrentRefineType, i
            }, this.dRg = () => new VisionRefineTabCostItem_1.VisionRefineTabCostItem, this.mRg = i => {
                i = i.GetConfig()
                    .Rarity;
                switch (ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRareConfig(i)
                    .Cost) {
                    case 1:
                        return 2 === this.CurrentCostType;
                    case 3:
                        return 1 === this.CurrentCostType;
                    case 4:
                        return 0 === this.CurrentCostType;
                    default:
                        return !1
                }
            }, this.OnClickMask = () => {
                this.GetItem(2)
                    .SetUIActive(!1), this.GetButton(1)
                    .RootUIComp.SetUIActive(!1)
            }, this.OnClickClose = () => {
                this.OnClickCloseCallBack ? this.OnClickCloseCallBack() : this.SetActive(!1)
            }, this.x1c = i => {
                i = i.Data;
                this.RefreshSelectionByItemData(i)
            }, this.OnItemFuncValueChange = t => {
                if (ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(t))
                    for (let i = 0; i < this.w1c.length; i++)
                        if (this.w1c[i].GetUniqueId() === t) {
                            this.A1c.RefreshGridProxy(i);
                            break
                        }
            }, this.X8a = (i, t, e) => {
                const s = i.GetUniqueId();
                if (!ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(s)
                    .GetVisionIfCanRefine(this.CurrentRefineType)) {
                    switch (this.CurrentRefineType) {
                        case 0:
                            ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1
                                .VISION_REFINE_ONLY_FIVE_STAR_TIP_TEXT_ID);
                            break;
                        case 1:
                            ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1
                                .VISION_REFINE_SUB_ONLY_FULL_LEVEL_TIP_TEXT_ID)
                    }
                    return this.ShowTipsComponent(i), !1
                }
                if (0 === this.CurrentRefineType && void 0 !== this.CurrentSelectedList) {
                    if (this.CurrentSelectedList.some(i => i.GetUniqueId() === s)) return !1;
                    if (10 <= this.CurrentSelectedList.length) return ScrollingTipsController_1
                        .ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1
                            .VISION_REFINE_CHOOSE_LIST_IS_FULL_TIP_TEXT_ID), this.ShowTipsComponent(i), !1
                }
                return !0
            }, this._Ag = i => {
                i = i.Data;
                this.RefreshSelectionByItemData(i), this.ShowTipsComponent(void 0)
            }, this.FNt = i => {
                this.w1c = i, this.A1c.RefreshByData(this.w1c), this.GetItem(6)
                    .SetUIActive(i?.length <= 0), this.ShowTipsComponent(void 0)
            }, this.vRu = i => {
                if (0 === this.CurrentRefineType) {
                    if (void 0 !== this.CurrentSelectedList)
                        for (const t of this.CurrentSelectedList)
                            if (t.GetUniqueId() === i?.GetUniqueId()) return !0;
                    return !1
                }
                return !(!i || !this.ys_) && i.GetUniqueId() === this.ys_.GetUniqueId()
            }, this.cRg = i => {
                var t, i = i?.GetUniqueId();
                return void 0 !== i && void 0 !== this.OnGetMainPropItemIdCallback && void 0 !== (i =
                        ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(i)) && void 0 !== (t =
                        this.OnGetMainPropItemIdCallback()) && t === i.GetPhantomFirstMainProp()
                    .Yws
            }, this.ph1 = (i, t) => {
                t = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(t);
                this.ShowTipsComponent(t)
            }
    }
    get ys_() {
        if (0 !== this.CurrentRefineType) return this.aRg;
        Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 64, "主音洗练时不应该使用单选逻辑")
    }
    get FilterSortGroupId() {
        if (0 === this.CurrentRefineType) switch (this.CurrentCostType) {
            case 0:
                return 53;
            case 1:
                return 54;
            case 2:
                return 55;
            default:
                return 40
        }
        return 1 === this.CurrentRefineType ? 51 : 40
    }
    get CurrentSelectedList() {
        if (0 !== this.CurrentRefineType) Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 64,
            "辅音洗练时不应该使用多选逻辑");
        else {
            if (void 0 !== this.CurrentCostType) return this.hRg.get(this.CurrentCostType);
            Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 64, "主音洗练时尚未选择cost，检查调用时机")
        }
    }
    get CurrentRefineType() {
        return this.lRg
    }
    set CurrentRefineType(i) {
        this.lRg = i, this.GetItem(9)
            ?.SetUIActive(0 === this.lRg)
    }
    get CurrentCostType() {
        if (1 !== this.CurrentRefineType) return this.uRg;
        Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 64, "辅音洗练时不应该使用Cost逻辑")
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UILoopScrollViewComponent],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIHorizontalLayout],
            [11, UE.UIItem],
            [12, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.OnClickMask],
            [3, this.OnClickClose]
        ]
    }
    OnBeforeCreateImplement() {
        this.UiViewSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this
            .UiViewSequence)
    }
    async OnBeforeStartAsync() {
        this.Vvt = new ItemTipsComponent_1.ItemTipsComponentContentComponent, await this.Vvt.CreateByActorAsync(
                this.GetItem(2)
                .GetOwner()), this.A1c = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(4),
                this.GetItem(5)
                .GetOwner(), this.sGe), this._Rg = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(
                10), this.dRg), await this._Rg.RefreshByDataAsync(this.fRg()), this.lqe = new PopupCaptionItem_1
            .PopupCaptionItem(this.GetItem(12))
    }
    OnStart() {
        this.vpt = new FilterEntrance_1.FilterEntrance(this.GetItem(7), this.FNt), this.Mpt = new SortEntrance_1
            .SortEntrance(this.GetItem(8), this.FNt)
    }
    ClearSelection() {
        this.yRu(void 0), this.OnChangeCallBack && this.OnChangeCallBack(this.ys_)
    }
    ClearCurrentCostMultiChoose() {
        if (void 0 !== this.CurrentCostType) {
            var t = this.hRg.get(this.CurrentCostType);
            if (void 0 !== t)
                for (let i = t.length - 1; 0 <= i; i--) {
                    var e = t[i];
                    t.splice(i, 1), this.SRu(e)
                }
        }
    }
    RemoveInvalidSelections() {
        var i, t;
        this.ShowTipsComponent(void 0), void 0 !== this.aRg && (i = this.aRg.GetUniqueId(), ModelManager_1
            .ModelManager.PhantomBattleModel.GetPhantomDataBase(i) || (this.aRg = void 0));
        for ([, t] of this.hRg)
            for (let i = t.length - 1; 0 <= i; i--) {
                var e = t[i].GetUniqueId();
                ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(e) || t.splice(i, 1)
            }
    }
    GetSelection() {
        return this.ys_
    }
    SetSelection(i) {
        this.aRg = i
    }
    SetSelectionDummy(i) {
        var t = i.GetConfig()
            .Rarity;
        switch (ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRareConfig(t)
            .Cost) {
            case 1:
                this.uRg = 2;
                break;
            case 3:
                this.uRg = 1;
                break;
            case 4:
                this.uRg = 0
        }
        t = this.hRg.get(this.uRg);
        void 0 === t || 0 !== t.length ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Calabash", 64, "已经选中dummy",
            ["CostType", this.uRg], ["List", t]) : t.push(i)
    }
    RefreshList(i) {
        let t = this.sRg = i;
        0 === this.CurrentRefineType && (t = i.filter(this.mRg)), this.Mpt.SetSortToggleState(!1), this.vpt
            .UpdateData(this.FilterSortGroupId, t);
        i = this.vpt.GetUniqueIdByGroupId(this.FilterSortGroupId), this.Mpt.SetFilterUniqueId(i), this.Mpt
            .UpdateData(this.FilterSortGroupId, t), i = this.Mpt.GetUniqueIdByGroupId(this.FilterSortGroupId);
        this.vpt.SetSortUniqueId(i)
    }
    ShowTipsComponent(i) {
        i && 1 !== this.CurrentRefineType ? (i = ItemTipsUtilTool_1.ItemTipsComponentUtilTool.GetTipsDataById(i
                .GetConfigId(), i.GetUniqueId()), this.Vvt.Refresh(i), this.GetItem(2)
            .SetUIActive(!0), this.GetButton(1)
            .RootUIComp.SetUIActive(!0)) : (this.GetItem(2)
            .SetUIActive(!1), this.GetButton(1)
            .RootUIComp.SetUIActive(!1))
    }
    RefreshCurrency(i) {
        void 0 === i ? this.lqe?.SetUiActive(!1) : (this.lqe?.SetUiActive(!0), this.lqe?.SetCurrencyItemList(i))
    }
    RefreshSelectionByItemData(i) {
        var t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(i.GetUniqueId());
        if (t && t.GetVisionIfCanRefine(this.CurrentRefineType))
            if (0 === this.CurrentRefineType) {
                if (void 0 !== this.CurrentSelectedList) {
                    for (var [e, s] of this.CurrentSelectedList.entries())
                        if (i.GetUniqueId() === s.GetUniqueId()) return this.CurrentSelectedList.splice(e, 1),
                            this.SRu(i), this.ShowTipsComponent(i), void(void 0 !== this
                                .OnChangeMultiCallback && void 0 !== this.CurrentCostType && this
                                .OnChangeMultiCallback(this.hRg.get(this.CurrentCostType)));
                    this.gRg(i), this.ShowTipsComponent(i), void 0 !== this.OnChangeMultiCallback && void 0 !==
                        this.CurrentCostType && this.OnChangeMultiCallback(this.hRg.get(this.CurrentCostType))
                }
            } else this.ys_ === i ? this.ClearSelection() : (this.yRu(i), this.ShowTipsComponent(i), this
                .OnChangeCallBack && this.OnChangeCallBack(this.ys_))
    }
    yRu(i) {
        var t = this.ys_;
        this.aRg = void 0, this.SRu(t), this.aRg = i, this.SRu(i)
    }
    gRg(i) {
        void 0 === this.CurrentSelectedList || 10 <= this.CurrentSelectedList.length || (this
            .CurrentSelectedList.push(i), this.SRu(i))
    }
    SRu(t) {
        if (t) {
            let i = -1;
            for (var [e, s] of this.w1c.entries())
                if (s.GetUniqueId() === t.GetUniqueId()) {
                    i = e;
                    break
                } this.A1c.IsGridDisplaying(i) && this.A1c.UnsafeGetGridProxy(i)
                ?.RefreshByView(t)
        }
    }
    fRg() {
        var i = [];
        for (const [e, s] of CalabashDefine_1.visionRefineCostMap) {
            var t = new VisionRefineTabCostItem_1.VisionRefineTabCostItemData;
            t.IsChosen = e === this.CurrentCostType, t.CostType = e, t.TabTextId = s, t.OnClick = () => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Calabash", 64, "点击tab", ["type", e]), this.uRg =
                    e, this.CRg(e), this.RefreshList(this.sRg), void 0 !== this.OnCostTabChangeCallback &&
                    this.OnCostTabChangeCallback()
            }, i.push(t)
        }
        return i
    }
    CRg(i) {
        if (void 0 !== this._Rg)
            for (const t of this._Rg.GetLayoutItemList()) t.CheckChosen(i) ? t.OnSelected(!1) : t.OnDeselected(!
                1)
    }
    OnAfterShow() {
        this.OnAddEventListener()
    }
    OnBeforeHide() {
        this.OnRemoveEventListener()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSelectItemAdd, this.ph1)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSelectItemAdd, this.ph1)
    }
    GetFilterToggleItem() {
        return this.vpt.GetFilterToggleItem()
    }
}
exports.VisionRefineChoosePanel = VisionRefineChoosePanel;
//# sourceMappingURL=VisionRefineChoosePanel.js.map
