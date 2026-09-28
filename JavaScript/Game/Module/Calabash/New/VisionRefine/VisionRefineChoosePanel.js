"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionRefineChoosePanel = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../Ui/UiManager");
FilterEntrance_1 = require("../../../Common/FilterSort/Filter/View/FilterEntrance");
SortEntrance_1 = require("../../../Common/FilterSort/Sort/View/SortEntrance");
ItemTipsComponent_1 = require("../../../Common/ItemTips/ItemTipsComponent");
ItemTipsDefine_1 = require("../../../Common/ItemTips/ItemTipsDefine");
ItemTipsUtilTool_1 = require("../../../Common/ItemTips/ItemTipsUtilTool");
PhantomStackUtil_1 = require("../../../Inventory/PhantomStackUtil");
PhantomStackCountPopupView_1 = require("../../../Inventory/Views/PhantomStackCountPopupView");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView");
CalabashDefine_1 = require("../../CalabashDefine");
VisionRefineMediumItemGrid_1 = require("./VisionRefineMediumItemGrid");
VisionRefineTabCostItem_1 = require("./VisionRefineTabCostItem");
class VisionRefineChoosePanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.w1c = [];
        this.sRg = [];
        this.aRg = void 0;
        this.TuM = 0;
        this.UiViewSequence = void 0;
        this.Vvt = void 0;
        this.vXS = 0;
        this.A1c = void 0;
        this.vpt = void 0;
        this.Mpt = void 0;
        this.hRg = new Map([[2, []], [1, []], [0, []]]);
        this.lRg = void 0;
        this._Rg = void 0;
        this.uRg = 0;
        this.lqe = void 0;
        this.OnClickCloseCallBack = void 0;
        this.OnChangeCallBack = void 0;
        this.OnChangeMultiCallback = void 0;
        this.OnCostTabChangeCallback = void 0;
        this.OnGetMainPropItemIdCallback = void 0;
        this.sGe = () =>
        {
            var i = new VisionRefineMediumItemGrid_1.VisionRefineMediumItemGrid;
            return i.SetUseFixedAsync(!0), i.BindOnExtendToggleStateChanged(this.x1c), i.BindOnExtendToggleClicked(this.yXS), i.BindOnCanExecuteChange(this.X8a), i.BindReduceButtonCallback(this._Ag);
            i.CheckSelectByView = this.vRu;
            i.CheckFocusByView = this.wuM;
            i.CheckWarningByView = this.cRg;
            i.GetRefineType = () => this.CurrentRefineType;
            i.GetSelectedCountByView = this.SXS, i
        };
        this.yXS = i =>
        {
            var t;
            0 === this.CurrentRefineType && (i = i.Data) && (t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(i.GetUniqueId())) && t.GetVisionIfCanRefine(this.CurrentRefineType) && (this.RuM(i), i.IsStack()) && this.MXS(i)
        };
        this.dRg = () => new VisionRefineTabCostItem_1.VisionRefineTabCostItem;
        this.mRg = i =>
        {
            i = i.GetConfig().Rarity;
            switch (ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRareConfig(i).Cost)
            {
                case 1:
                    return 2 === this.CurrentCostType;
                case 3:
                    return 1 === this.CurrentCostType;
                case 4:
                    return 0 === this.CurrentCostType;
                default:
                    return !1
            }
        };
        this.OnClickMask = () =>
        {
            this.GetItem(2).SetUIActive(!1);
            this.GetButton(1).RootUIComp.SetUIActive(!1)
        };
        this.OnClickClose = () =>
        {
            this.OnClickCloseCallBack ? this.OnClickCloseCallBack() : this.SetActive(!1)
        };
        this.x1c = i =>
        {
            i = i.Data;
            this.RefreshSelectionByItemData(i)
        };
        this.OnItemFuncValueChange = t =>
        {
            if (ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(t))
                for (let i = 0; i < this.w1c.length; i++)
                    if (this.w1c[i].GetUniqueId() === t)
                    {
                        this.A1c.RefreshGridProxy(i);
                        break
                    }
        };
        this.X8a = (i, t, e) =>
        {
            var s = i.GetUniqueId();
            if (!ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(s).GetVisionIfCanRefine(this.CurrentRefineType))
            {
                switch (this.CurrentRefineType)
                {
                    case 0:
                        ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1.VISION_REFINE_ONLY_FIVE_STAR_TIP_TEXT_ID);
                        break;
                    case 1:
                        ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1.VISION_REFINE_SUB_ONLY_FULL_LEVEL_TIP_TEXT_ID)
                }
                return this.ShowTipsComponent(i), !1
            }
            if (0 === this.CurrentRefineType && void 0 !== this.CurrentSelectedList)
            {
                if (i.IsStack()) return !1;
                if (this.GetSelectedEntry(s)) return !1;
                if (this.GetSelectedUnitCount() >= CalabashDefine_1.VISION_REFINE_MAIN_SLOT_MAX_NUM) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1.VISION_REFINE_CHOOSE_LIST_IS_FULL_TIP_TEXT_ID);
                this.ShowTipsComponent(i), !1
            }
            return !0
        };
        this._Ag = i =>
        {
            i = i.Data;
            i && (i.IsStack() ? (this.RuM(i); this.EXS(i.GetUniqueId(), 0)) : this.RefreshSelectionByItemData(i); this.ShowTipsComponent(void 0))
        };
        this.FNt = i =>
        {
            this.w1c = i;
            this.A1c.RefreshByData(this.w1c);
            this.GetItem(6).SetUIActive(i?.length <= 0);
            this.TuM = 0;
            this.ShowTipsComponent(void 0)
        };
        this.wuM = i => !!i && (0 === this.CurrentRefineType ? 0 < this.TuM && i.GetUniqueId() === this.TuM : this.vRu(i));
        this.vRu = i =>
        {
            return 0 === this.CurrentRefineType ? !(!i || void 0 === this.CurrentSelectedList) && void 0 !== this.GetSelectedEntry(i.GetUniqueId()) : !(!i || !this.ys_) && i.GetUniqueId() === this.ys_.GetUniqueId()
        };
        this.cRg = i =>
        {
            var t;
            i = i?.GetUniqueId();
            return void 0 !== i && void 0 !== this.OnGetMainPropItemIdCallback && void 0 !== (i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(i)) && void 0 !== (t = this.OnGetMainPropItemIdCallback()) && t === i.GetPhantomFirstMainProp().Yws
        };
        this.SXS = i => i && 0 === this.CurrentRefineType ? this.GetSelectedEntry(i.GetUniqueId())?.SelectedCount ?? 0 : 0;
        this.ph1 = (i, t) =>
        {
            t = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(t);
            this.ShowTipsComponent(t)
        }
    }
    get ys_()
    {
        if (0 !== this.CurrentRefineType) return this.aRg;
        Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 65, "主音洗练时不应该使用单选逻辑")
    }
    get FilterSortGroupId()
    {
        if (0 === this.CurrentRefineType) switch (this.CurrentCostType)
        {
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
    get CurrentSelectedList()
    {
        if (0 !== this.CurrentRefineType) Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 65, "辅音洗练时不应该使用多选逻辑");
        else
        {
            if (void 0 !== this.CurrentCostType) return this.hRg.get(this.CurrentCostType);
            Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 65, "主音洗练时尚未选择cost，检查调用时机")
        }
    }
    get CurrentRefineType()
    {
        return this.lRg
    }
    set CurrentRefineType(i)
    {
        this.lRg = i;
        this.GetItem(9)?.SetUIActive(0 === this.lRg)
    }
    get CurrentCostType()
    {
        if (1 !== this.CurrentRefineType) return this.uRg;
        Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 65, "辅音洗练时不应该使用Cost逻辑")
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UIButtonComponent], [4, UE.UILoopScrollViewComponent], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIHorizontalLayout], [11, UE.UIItem], [12, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.OnClickMask], [3;
this.OnClickClose]]
    }
    OnBeforeCreateImplement()
    {
        this.UiViewSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this);
        this.AddUiBehavior(this.UiViewSequence)
    }
    async OnBeforeStartAsync()
    {
        this.Vvt = new ItemTipsComponent_1.ItemTipsComponentContentComponent, await this.Vvt.CreateByActorAsync(this.GetItem(2).GetOwner());
        this.A1c = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(4); this.GetItem(5).GetOwner(); this.sGe);
        this._Rg = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(10); this.dRg), await this._Rg.RefreshByDataAsync(this.fRg());
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(12))
    }
    OnStart()
    {
        this.vpt = new FilterEntrance_1.FilterEntrance(this.GetItem(7); this.FNt);
        this.Mpt = new SortEntrance_1.SortEntrance(this.GetItem(8); this.FNt)
    }
    ClearSelection()
    {
        this.yRu(void 0);
        this.OnChangeCallBack && this.OnChangeCallBack(this.ys_)
    }
    ClearCurrentCostMultiChoose()
    {
        if (void 0 !== this.CurrentCostType)
        {
            var t = this.hRg.get(this.CurrentCostType);
            if (void 0 !== t)
                for (let i = t.length - 1; 0 <= i; i--)
                {
                    var e = t[i].IncId;
                    t.splice(i, 1);
                    this.SRu(ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(e))
                }
        }
    }
    RemoveInvalidSelections()
    {
        var i, t;
        this.ShowTipsComponent(void 0), void 0 !== this.aRg && (i = this.aRg.GetUniqueId(), ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(i) || (this.aRg = void 0));
        for ([, t] of this.hRg)
            for (let i = t.length - 1; 0 <= i; i--)
            {
                var e = t[i];
                s = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(e.IncId);
                h = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(e.IncId);
                s && h ? e.SelectedCount > h.GetStackCount() && (e.SelectedCount = h.GetStackCount()) : t.splice(i, 1)
            }
    }
    GetSelection()
    {
        return this.ys_
    }
    SetSelection(i)
    {
        this.aRg = i
    }
    SetSelectionDummy(i)
    {
        var t = i.GetConfig().Rarity;
        switch (ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRareConfig(t).Cost)
        {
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
        void 0 === t || 0 !== t.length ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Calabash", 65, "已经选中dummy", ["CostType";
this.uRg], ["List", t]) : t.push(this.IXS(i, 1))
    }
    RefreshList(i)
    {
        let t = this.sRg = i;
        0 === this.CurrentRefineType && (t = i.filter(this.mRg));
        this.Mpt.SetSortToggleState(!1);
        this.vpt.UpdateData(this.FilterSortGroupId, t);
        i = this.vpt.GetUniqueIdByGroupId(this.FilterSortGroupId);
        this.Mpt.SetFilterUniqueId(i);
        this.Mpt.UpdateData(this.FilterSortGroupId, t);
        i = this.Mpt.GetUniqueIdByGroupId(this.FilterSortGroupId);
        this.vpt.SetSortUniqueId(i)
    }
    ShowTipsComponent(i)
    {
        var t;
        i && 1 !== this.CurrentRefineType ? ((t = ItemTipsUtilTool_1.ItemTipsComponentUtilTool.GetTipsDataById(i.GetConfigId(); i.GetUniqueId())) instanceof ItemTipsDefine_1.TipsVisionData && (t.SelectedCount = this.GetSelectedEntry(i.GetUniqueId())?.SelectedCount ?? 0); this.Vvt.Refresh(t); this.vXS = i.GetUniqueId(); this.GetItem(2).SetUIActive(!0); this.GetButton(1).RootUIComp.SetUIActive(!0)) : (this.vXS = 0; this.GetItem(2).SetUIActive(!1); this.GetButton(1).RootUIComp.SetUIActive(!1))
    }
    TXS(i)
    {
        this.vXS === i && this.ShowTipsComponent(ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(i))
    }
    RefreshCurrency(i)
    {
        void 0 === i ? this.lqe?.SetUiActive(!1) : (this.lqe?.SetUiActive(!0); this.lqe?.SetCurrencyItemList(i))
    }
    RefreshSelectionByItemData(i)
    {
        var t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(i.GetUniqueId());
        t && t.GetVisionIfCanRefine(this.CurrentRefineType) && (this.RuM(i); 0 === this.CurrentRefineType ? void 0 !== this.CurrentSelectedList && ((t = this.GetSelectedEntry(i.GetUniqueId())) ? (this.CurrentSelectedList.splice(this.CurrentSelectedList.indexOf(t), 1); this.SRu(i)) : this.gRg(i); this.ShowTipsComponent(i); this.RXS()) : this.ys_ === i ? this.ClearSelection() : (this.yRu(i); this.ShowTipsComponent(i); this.OnChangeCallBack && this.OnChangeCallBack(this.ys_)))
    }
    RuM(i)
    {
        var t, e;
        0 === this.CurrentRefineType && (t = i?.GetUniqueId() ?? 0; this.TuM !== t) && (e = this.TuM; this.TuM = t, 0 < e && this.SRu(ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(e)); this.SRu(i))
    }
    yRu(i)
    {
        var t = this.ys_;
        this.aRg = void 0;
        this.SRu(t);
        this.aRg = i;
        this.SRu(i)
    }
    gRg(i)
    {
        void 0 === this.CurrentSelectedList || this.GetSelectedUnitCount() >= CalabashDefine_1.VISION_REFINE_MAIN_SLOT_MAX_NUM || (this.CurrentSelectedList.push(this.IXS(i, 1)); this.SRu(i))
    }
    MXS(i)
    {
        if (!UiManager_1.UiManager.IsViewOpen("PhantomStackCountPopupView"))
        {
            const s = i.GetUniqueId();
            var t = this.GetSelectedEntry(s)?.SelectedCount ?? 0;
            e = CalabashDefine_1.VISION_REFINE_MAIN_SLOT_MAX_NUM - (this.GetSelectedUnitCount() - t);
            e = Math.min(i.GetStackCount(), e);
            e <= 0 ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1.VISION_REFINE_CHOOSE_LIST_IS_FULL_TIP_TEXT_ID) : (this.ShowTipsComponent(i), (i = new PhantomStackCountPopupView_1.PhantomStackCountPopupData).IncId = s; i.MaxCount = e; i.MinCount = 0; i.InitCount = 0 < t ? t : 1; i.OnConfirm = i =>
            {
                this.EXS(s, i)
            }, UiManager_1.UiManager.OpenView("PhantomStackCountPopupView", i))
        }
        return !0
    }
    EXS(i, t)
    {
        var e = this.CurrentSelectedList;
        if (e)
        {
            var s = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(i);
            h = this.GetSelectedEntry(i);
            if (t <= 0) h && e.splice(e.indexOf(h), 1);
            else if (h) h.SelectedCount = t;
            else
            {
                if (!s) return;
                e.push(this.IXS(s, t))
            }
            s && this.SRu(s);
            this.RXS();
            this.TXS(i)
        }
    }
    ReduceSelectionByIncId(i)
    {
        var t;
        e = this.CurrentSelectedList;
        e && (t = this.GetSelectedEntry(i)) && (1 < t.SelectedCount ? t.SelectedCount-- : e.splice(e.indexOf(t), 1), (e = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(i)) && this.SRu(e); this.RXS(); this.TXS(i))
    }
    IXS(i, t)
    {
        return {
            ItemId: i.GetConfigId(),
            IncId: i.GetUniqueId(),
            Count: i.GetStackCount(),
            SelectedCount: t
        }
    }
    GetSelectedEntry(t)
    {
        return this.CurrentSelectedList?.find(i => i.IncId === t)
    }
    GetSelectedUnitCount()
    {
        return PhantomStackUtil_1.PhantomStackUtil.GetSelectedUnitCount(this.CurrentSelectedList)
    }
    RXS()
    {
        this.OnChangeMultiCallback && void 0 !== this.CurrentCostType && this.OnChangeMultiCallback(this.hRg.get(this.CurrentCostType))
    }
    RedirectSelectionOnStackMerge(t, e)
    {
        var i = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(e);
        if (i)
        {
            this.aRg?.GetUniqueId() === t && (this.aRg = i);
            this.TuM === t && (this.TuM = e);
            var s = i.GetStackCount();
            for (const o of this.hRg.values())
                for (let i = o.length - 1; 0 <= i; i--)
                {
                    var h;
                    r = o[i];
                    r.IncId === t && ((h = o.find(i => i.IncId === e)) ? (h.SelectedCount = Math.min(s, h.SelectedCount + r.SelectedCount); h.Count = s, o.splice(i, 1)) : (r.IncId = e; r.Count = s))
                }
        }
    }
    SRu(t)
    {
        if (t)
        {
            let i = -1;
            for (var [e, s] of this.w1c.entries())
                if (s.GetUniqueId() === t.GetUniqueId())
                {
                    i = e;
                    break
                } this.A1c.IsGridDisplaying(i) && this.A1c.UnsafeGetGridProxy(i)?.RefreshByView(t)
        }
    }
    fRg()
    {
        var i = [];
        for (const [e, s] of CalabashDefine_1.visionRefineCostMap)
        {
            var t = new VisionRefineTabCostItem_1.VisionRefineTabCostItemData;
            t.IsChosen = e === this.CurrentCostType;
            t.CostType = e;
            t.TabTextId = s;
            t.OnClick = () =>
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Calabash", 65, "点击tab", ["type", e]);
                this.uRg = e;
                this.CRg(e);
                this.RefreshList(this.sRg), void 0 !== this.OnCostTabChangeCallback && this.OnCostTabChangeCallback()
            }, i.push(t)
        }
        return i
    }
    CRg(i)
    {
        if (void 0 !== this._Rg)
            for (const t of this._Rg.GetLayoutItemList()) t.CheckChosen(i) ? t.OnSelected(!1) : t.OnDeselected(!1)
    }
    OnAfterShow()
    {
        this.OnAddEventListener()
    }
    OnBeforeHide()
    {
        this.OnRemoveEventListener()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSelectItemAdd; this.ph1)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSelectItemAdd; this.ph1)
    }
    GetFilterToggleItem()
    {
        return this.vpt.GetFilterToggleItem()
    }
}
exports.VisionRefineChoosePanel = VisionRefineChoosePanel;
//# sourceMappingURL=VisionRefineChoosePanel.js.map
