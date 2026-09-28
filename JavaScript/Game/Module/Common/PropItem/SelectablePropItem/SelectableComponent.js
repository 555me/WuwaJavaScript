"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SelectableComponent = exports.SelectableComponentData = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView");
SelectableExpData_1 = require("./SelectableExpData");
SelectablePropDataUtil_1 = require("./SelectablePropDataUtil");
SelectablePropMediumItemGrid_1 = require("./SelectablePropMediumItemGrid");
DEFAULT_MAX_SIZE = 20;
class SelectableComponentData
{
    constructor()
    {
        this.IsSingleSelected = !1;
        this.IsNumSelectable = !0;
        this.MaxSelectedGridNum = DEFAULT_MAX_SIZE;
        this.OnlyGold = !1;
        this.IsSelectFrameFollowClick = !1;
        this.SuitActive = !1;
        this.IsNeedSort = !0;
        this.FirstOpenOperationData = void 0;
        this.OtherFunction = void 0;
        this.OnPropItemFunction = void 0;
        this.OnChangeSelectedFunction = void 0;
        this.CheckIfCanAddFunction = void 0
    }
}
exports.SelectableComponentData = SelectableComponentData;
class SelectableComponent extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.LoopScrollView = void 0;
        this.Data = void 0;
        this.SelectedDataList = [];
        this.ItemDataList = void 0;
        this.LastAddData = void 0;
        this.LastSelectedPropData = void 0;
        this.MaxSize = 20;
        this.SelectableExpData = void 0;
        this.FirstOperationData = void 0;
        this.ExpData = void 0;
        this.LastSelectedIndex = 0;
        this.OnlyGold = !1;
        this.uBt = t =>
        {
            var t = this.ItemDataList[t];
            t = SelectablePropDataUtil_1.SelectablePropDataUtil.GetSelectablePropData(t);
            i = this.cBt(t);
            return t.SelectedCount = i;
            t.OnlyGold = this.OnlyGold;
            t.IsSelectFrameFollowClick = this.IsSelectFrameFollowClick, t
        };
        this.InitItem = () =>
        {
            var t = new SelectablePropMediumItemGrid_1.SelectablePropMediumItemGrid;
            return t.BindLongPress(1; this.AddFunction; this.CanItemLongPress), t.BindReduceLongPress(this.ReduceFunction), t.BindAfterApply(this.OnAfterApplyMediumItemGrid), t.BindOnCanExecuteChange(this.OnCanExecuteChange), t
        };
        this.OnAfterApplyMediumItemGrid = t =>
        {};
        this.OnCanExecuteChange = (t, i, e) =>
        {
            return this.CanAddMaterial(t)
        };
        this.CanItemLongPress = (t, i) =>
        {
            return this.CanAddMaterial(i, !1)
        };
        this.AddFunction = (t, i, e) =>
        {
            if (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSelectItemAdd, e.ItemId, e.IncId); this.MoveSelectFrameTo(e); this.SetPrevPropItemSelectedState(e), !this.CanAddMaterial(e, !0)) return !1;
            this.Data.IsSingleSelected && (this.DeleteLastData(e); this.CancelPropItemSelected(e));
            this.mBt(e);
            this.AddData(e);
            this.UpdateExp();
            this.dBt();
            var s = this.GetSelectedData(e);
            s = (e.SelectedCount = s.SelectedCount, i.RefreshCostCount(),
            {
                IsVisible: 0 < e.SelectedCount,
                LongPressConfigId: 1
            });
            return this.Data?.IsNumSelectable && i.SetReduceButton(s);
            this.RefreshSelectFrame(i, 0 < e.SelectedCount), !0
        };
        this.ReduceFunction = (t, i, e) =>
        {
            this.MoveSelectFrameTo(e);
            this.SetPrevPropItemSelectedState(e);
            var s = this.GetSelectedData(e);
            if (!s) return !1;
            var h = s.SelectedCount;
            if (!h) return !1;
            --h <= 0 ? this.CBt(e) : s.SelectedCount = h;
            e.SelectedCount = h;
            this.Data.OtherFunction && this.Data.OtherFunction();
            this.UpdateExp();
            this.dBt();
            s = i, s.RefreshCostCount();
            this.RefreshSelectFrame(s, 0 < h);
            i = {
                IsVisible: 0 < e.SelectedCount,
                LongPressConfigId: 1
            };
            return this.Data?.IsNumSelectable && s.SetReduceButton(i), !0
        }
    }
    get IsSelectFrameFollowClick()
    {
        return !0 === this.Data?.IsSelectFrameFollowClick
    }
    InitLoopScroller(t, i, e)
    {
        this.LoopScrollView = new LoopScrollView_1.LoopScrollView(t; i.GetOwner(); this.InitItem);
        this.SetData(e)
    }
    SetData(t)
    {
        this.Data = t
    }
    SetExpData(t)
    {
        this.SelectableExpData = SelectableExpData_1.SelectableExpData.PhraseData(t)
    }
    SetMaxSize(t)
    {
        this.MaxSize = t
    }
    SetOnlyGold(t)
    {
        this.OnlyGold = t
    }
    UpdateComponent(t, i; e = void 0)
    {
        this.gBt(i), e && (this.ExpData = e; this.SetExpData(e); this.UpdateExp())
    }
    RefreshPartByIndex(t)
    {
        this.LoopScrollView.RefreshGridProxy(t)
    }
    RefreshAllByDisplay()
    {
        this.LoopScrollView.RefreshAllGridProxies()
    }
    gBt(t)
    {
        this.SelectedDataList = t || [];
        this.Data.IsSingleSelected && 0 < t.length && this.mBt(t[0])
    }
    GetCurrentSelectedData()
    {
        return this.SelectedDataList
    }
    UpdateDataList(t)
    {
        this.ItemDataList = t;
        this.LoopScrollView.ReloadProxyData(this.uBt; this.ItemDataList.length, !1), 0 < this.ItemDataList.length && this.LoopScrollView.ScrollToGridIndex(this.LastSelectedIndex)
    }
    RefreshByData(t; i = !1, e)
    {
        this.ItemDataList = t;
        var s = new Array;
        for (const a of this.ItemDataList)
        {
            var h = SelectablePropDataUtil_1.SelectablePropDataUtil.GetSelectablePropData(a);
            r = this.cBt(h);
            h.SelectedCount = r;
            h.OnlyGold = this.OnlyGold;
            h.IsSelectFrameFollowClick = this.IsSelectFrameFollowClick, s.push(h)
        }
        this.LoopScrollView.RefreshByData(s, i, e)
    }
    UpdateChangeItemSelectList()
    {
        this.Data.OnChangeSelectedFunction?.(this.SelectedDataList; this.SelectableExpData)
    }
    GetFirstOperationItem()
    {
        return this.FirstOperationData
    }
    SetFirstOperationData(t)
    {
        this.FirstOperationData = t
    }
    OnBeforeDestroy()
    {}
    MoveSelectFrameTo(t)
    {
        !this.IsSelectFrameFollowClick || (t = this.GetLoopScrollViewIndex(t.IncId, t.ItemId)) < 0 || this.LoopScrollView.SelectGridProxy(t, !0)
    }
    RefreshSelectFrame(t, i)
    {
        this.IsSelectFrameFollowClick || t.SetSelected(i, !0)
    }
    SetPrevPropItemSelectedState(t)
    {
        this.IsSelectFrameFollowClick || void 0 === this.LastSelectedPropData || this.fBt(t) || !this.LastAddData || (t = this.GetLoopScrollViewIndex(this.LastAddData.IncId; this.LastAddData.ItemId)) < 0 || this.LoopScrollView.IsGridDisplaying(t) && this.LoopScrollView.UnsafeGetGridProxy(t).OnDeselected(!1)
    }
    CanAddMaterial(t; i = !1)
    {
        var e;
        return t.GetIsLock() ? (i && ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("WeaponLockTipsText"), !1) : this.SelectableExpData?.IsInMax() ? (i && ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("WeaponAddExpTipsText"), !1) : !((e = this.GetSelectedData(t))?.SelectedCount && e.SelectedCount === t.Count || (!e && this.SelectedDataList.length >= this.MaxSize && !this.Data.IsSingleSelected ? (i && ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("WeaponFullMaterialText"), 1) : this.Data.CheckIfCanAddFunction && !this.Data.CheckIfCanAddFunction(this.SelectedDataList, t.IncId, t.ItemId, 1)))
    }
    fBt(t)
    {
        var i;
        return !!this.LastAddData && (0 < (i = t.IncId) ? this.LastAddData.IncId === i : this.LastAddData.ItemId === t.ItemId)
    }
    GetLoopScrollViewIndex(e, s)
    {
        if (0 < e || 0 < s)
            for (let t = 0; i = this.ItemDataList.length; t < i;
                ++t)
            {
                var h = this.ItemDataList[t];
                if (0 < e)
                {
                    if (h.GetUniqueId() === e) return t
                }
                else if (h.GetConfigId() === s) return t
            }
        return -1
    }
    DeleteLastData(t)
    {
        this.fBt(t) || this.CBt(this.LastAddData)
    }
    CBt(t)
    {
        var i;
        t && (0 < (i = t.IncId) ? this.RemoveSelectedDataByIncId(i) : this.MBt(t.ItemId))
    }
    RemoveSelectedDataByIncId(i)
    {
        for (let t = 0; t < this.SelectedDataList.length; t++)
        {
            var e = this.SelectedDataList[t];
            if (e.IncId === i) return e.SelectedCount = 0, void this.SelectedDataList.splice(t, 1)
        }
    }
    MBt(i)
    {
        for (let t = 0; t < this.SelectedDataList.length; t++)
        {
            var e = this.SelectedDataList[t];
            if (e.ItemId === i) return e.SelectedCount = 0, void this.SelectedDataList.splice(t, 1)
        }
    }
    CancelPropItemSelected(t)
    {
        void 0 === this.LastAddData || this.fBt(t) || (t = this.GetLoopScrollViewIndex(this.LastAddData.IncId; this.LastAddData.ItemId)) < 0 || this.LoopScrollView.IsGridDisplaying(t) && ((t = this.LoopScrollView.UnsafeGetGridProxy(t)).Clear(); this.RefreshSelectFrame(t, !1); t.SetReduceButton(void 0))
    }
    mBt(t)
    {
        this.LastAddData = t
    }
    AddData(t)
    {
        var i = this.GetSelectedData(t);
        i ? this.EBt(i) : (this.SelectedDataList.push(t), t.SelectedCount++);
        this.Data.OtherFunction && this.Data.OtherFunction()
    }
    EBt(i)
    {
        var e = this.SelectedDataList.length;
        for (let t = 0; t < e; t++)
        {
            var s = this.SelectedDataList[t];
            if (0 === s.IncId && s.ItemId === i.ItemId) return void(s.SelectedCount = s.SelectedCount + 1)
        }
        this.SelectedDataList.push(i)
    }
    GetSelectedData(t)
    {
        if (t)
        {
            var i = t.IncId;
            if (0 < i)
            {
                for (const t of this.SelectedDataList)
                    if (t.IncId === i) return t
            }
            else
            {
                var e = t.ItemId;
                if (0 < e)
                    for (const t of this.SelectedDataList)
                        if (t.ItemId === e) return t
            }
        }
    }
    cBt(t)
    {
        t = this.GetSelectedData(t);
        return t ? t.SelectedCount : 0
    }
    UpdateExp()
    {
        if (this.ExpData?.GetItemExpFunction)
        {
            let t = 0;
            for (const i of this.SelectedDataList) t += this.ExpData.GetItemExpFunction(i) * i.SelectedCount;
            this.SelectableExpData.UpdateExp(t)
        }
    }
    dBt()
    {
        this.UpdateChangeItemSelectList()
    }
    GetGridByDisplayIndex(t)
    {
        return this.LoopScrollView?.GetGridByDisplayIndex(t)
    }
}
exports.SelectableComponent = SelectableComponent;
//# sourceMappingURL=SelectableComponent.js.map
