"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlViewItemBase = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
InputMappingsDefine_1 = require("../../../../../../Ui/InputDistribute/InputMappingsDefine");
LguiFloatTween_1 = require("../../../../../Util/Lgui/LguiFloatTween");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlViewManager_1 = require("../../DangoBrawlViewManager");
InteractionStateDefine_1 = require("../../Interaction/InteractionStateDefine");
DangoBrawlBattleUtil_1 = require("../../Util/DangoBrawlBattleUtil");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlItemViewBase_1 = require("../DangoBrawlItemViewBase");
class DangoBrawlViewItemBase extends DangoBrawlItemViewBase_1.DangoBrawlItemViewBase
{
    constructor()
    {
        super(...arguments);
        this.IsSelected = !1;
        this.IsDragging = !1;
        this.SourceKind = void 0;
        this.VisualState = void 0;
        this.FlyToGoldTween = void 0;
        this.aqS = 0;
        this.hqS = void 0;
        this.lqS = e =>
        {
            this.OnDangoBrawlLayerModeChanged(e)
        };
        this._qS = e =>
        {
            this.OnDangoBrawlItemEffectShowNotify(e)
        };
        this.uqS = e =>
        {
            this.OnDangoBrawlItemGiveCoinNotify(e)
        };
        this.cqS = e =>
        {
            this.OnPointerUp(e)
        };
        this.dqS = e =>
        {
            this.OnBeginDrag(e)
        };
        this.mqS = e =>
        {
            this.OnDrag(e)
        };
        this.gqS = e =>
        {
            this.OnEndDrag(e)
        };
        this.aLS = () =>
        {
            this.aqS <= 0 || (this.fqS(this.aqS); this.aqS = 0)
        }
    }
    get Touch()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetTouchController()
    }
    get Fsm()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetTouchController()?.GetInteractionFsm()
    }
    get Operations()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetOperationDispatcher()
    }
    get Registry()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetViewRegistry()
    }
    async OnBeforeStartAsync()
    {
        this.RefreshView();
        this.CqS()
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.Touch?.GetContext().ClearHoveredItemIfMatch(this.SourceKind; this.Uid);
        this.hqS?.SetResult(void 0);
        this.FlyToGoldTween?.Destroy();
        this.FlyToGoldTween = void 0;
        this.hqS = void 0;
        this.pqS()
    }
    CqS()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged; this.lqS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemEffectShowNotify; this._qS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemGiveCoinNotify; this.uqS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady; this.aLS);
        var e = this.GetDraggable(DangoBrawlItemViewBase_1.EBaseComponents.Dragable);
        void 0 !== e && (e.OnPointerUpCallBack.Bind(this.cqS), e.OnPointerBeginDragCallBack.Bind(this.dqS), e.OnPointerDragCallBack.Bind(this.mqS), e.OnPointerEndDragCallBack.Bind(this.gqS))
    }
    pqS()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged; this.lqS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemEffectShowNotify; this._qS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemGiveCoinNotify; this.uqS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady; this.aLS);
        var e = this.GetDraggable(DangoBrawlItemViewBase_1.EBaseComponents.Dragable);
        void 0 !== e && (e.OnPointerUpCallBack.Unbind(), e.OnPointerBeginDragCallBack.Unbind(), e.OnPointerDragCallBack.Unbind(), e.OnPointerEndDragCallBack.Unbind())
    }
    RefreshView()
    {
        var e = this.GetBoundRotate();
        e = (this.RefreshIcon(); this.RefreshBoundSize(e); this.RefreshShadow(e); this.Touch?.GetContext().IsSelected(this.SourceKind; this.Uid) ?? !1);
        e = (this.SetSelectedVisualState(e); this.Touch?.DraggingUid === this.Uid || (this.Fsm?.CheckIsInState(this.Uid, InteractionStateDefine_1.EInteractionState.Sticky) ?? !1) || (this.Fsm?.CheckIsInState(this.Uid, InteractionStateDefine_1.EInteractionState.Holding) ?? !1));
        this.SetDraggingVisualState(e)
    }
    SetSourceKind(e)
    {
        this.SourceKind = e
    }
    GetDragSourceKind()
    {
        return this.SourceKind
    }
    Migrate(e, i, t, a)
    {
        void 0 !== this.RootItem && this.RootItem.IsValid() && DangoBrawlUtil_1.DangoBrawlUtil.ReparentMoveKeepWorld(this.RootItem, e);
        this.SetSourceKind(i);
        this.SetFloatingVisualState(!1);
        this.ItemData = t;
        this.GridSize = a;
        this.RefreshView()
    }
    SetDragOtherVisualState(e)
    {
        this.SetVisual(DangoBrawlDefine_1.EItemVisualState.DragOther, e, !0)
    }
    SetDraggingVisualState(e)
    {
        this.SetVisual(DangoBrawlDefine_1.EItemVisualState.Dragging, e)
    }
    SetFloatingVisualState(e)
    {
        this.SetVisual(DangoBrawlDefine_1.EItemVisualState.Floating, e)
    }
    SetInLayerModeVisualState(e)
    {
        this.SetVisual(DangoBrawlDefine_1.EItemVisualState.InLayerMode, e)
    }
    SetHoveredVisualState(e)
    {
        this.SetVisual(DangoBrawlDefine_1.EItemVisualState.Hovered, e)
    }
    SetSelectedVisualState(e)
    {
        this.SetVisual(DangoBrawlDefine_1.EItemVisualState.Selected, e, !0);
        this.IsSelected = e
    }
    SetVisual(e, i; t = !1)
    {
        i = i ? this.VisualState | e : this.VisualState & ~e;
        i === this.VisualState && !t || (e = this.VisualState; this.VisualState = i; this.vqS(e))
    }
    HasVisual(e)
    {
        return 0 != (this.VisualState & e)
    }
    vqS(e = DangoBrawlDefine_1.EItemVisualState.None)
    {
        var i = 0 != (e & DangoBrawlDefine_1.EItemVisualState.InLayerMode);
        t = this.HasVisual(DangoBrawlDefine_1.EItemVisualState.InLayerMode);
        i = (!i && t ? this.PlayLayerModeSequence(!0) : i && !t && this.PlayLayerModeSequence(!1), 0 != (e & DangoBrawlDefine_1.EItemVisualState.Selected));
        t = (this.HasVisual(DangoBrawlDefine_1.EItemVisualState.Selected) ? (i || this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.ItemDrop); this.ItemData.MyTemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag && this.RootItem?.SetAsLastHierarchy()) : this.IsSelected && !this.IsDragging && this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.ItemUnSelect), 0 != (e & DangoBrawlDefine_1.EItemVisualState.DragOther));
        i = this.HasVisual(DangoBrawlDefine_1.EItemVisualState.DragOther);
        t = (!t && i ? this.PlayDragOtherSequence(!0) : t && !i && this.PlayDragOtherSequence(!1), 0 != (e & DangoBrawlDefine_1.EItemVisualState.Dragging));
        i = this.HasVisual(DangoBrawlDefine_1.EItemVisualState.Dragging);
        t = (!t && i ? this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.ItemGrab) : t && !i && this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.ItemPutIn), 0 != (e & DangoBrawlDefine_1.EItemVisualState.Hovered));
        i = this.HasVisual(DangoBrawlDefine_1.EItemVisualState.Hovered);
        !t && i ? this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackItemFloatIn) : t && !i && this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackItemFloatOut)
    }
    PlayLayerModeSequence(e)
    {
        var i = (i = this.SourceKind) === DangoBrawlDefine_1.EDragSourceKind.Bag ? e ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBLayerIn : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBLayerOut : i === DangoBrawlDefine_1.EDragSourceKind.Bench ? e ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBLayerIn02 : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBLayerOut02 : void 0;
        void 0 !== i && this.SequencePlayer?.PlaySequencePurely(i)
    }
    PlayDragOtherSequence(e)
    {
        var i = (i = this.SourceKind) === DangoBrawlDefine_1.EDragSourceKind.Bag ? e ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackALayerIn : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackALayerOut : i === DangoBrawlDefine_1.EDragSourceKind.Bench ? e ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBLayerIn02 : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBLayerOut02 : void 0;
        void 0 !== i && this.SequencePlayer?.PlaySequencePurely(i)
    }
    PlayEnterSequence(e)
    {
        e && this.SequencePlayer?.PlaySequence(e)
    }
    async PlayFlyToGoldAsync(e, i)
    {
        var t = ModelManager_1.ModelManager.DangoBrawlModel.GetViewRegistry()?.GetBackpackView()?.GetShopGoldItem();
        const a = this.GetItem(DangoBrawlItemViewBase_1.EBaseComponents.ItemSellFx);
        var n = a?.GetParentAsUIItem();
        if (void 0 !== a && a.IsValid() && void 0 !== t && t.IsValid() && void 0 !== n && n.IsValid())
        {
            this.Touch?.GetContext().ClearSelectionIfMatch(this.SourceKind; this.Uid);
            var n = n.GetLGUISpaceAbsolutePosition();
            s = this.RootItem?.GetLGUISpaceAbsolutePosition() ?? n;
            const r = s.X + .5 * (this.RootItem?.GetWidth() ?? 0) - n.X;
            o = s.Y - .5 * (this.RootItem?.GetHeight() ?? 0) - n.Y;
            s = t.GetLGUISpaceAbsolutePosition();
            const h = s.X - n.X;
            D = s.Y - n.Y;
            g = (a.SetUIRelativeLocation(new UE.Vector(r, o, 0)); a.SetUIActive(!0); this.SequencePlayer?.PlaySequence(i); this.hqS?.SetResult(void 0); this.FlyToGoldTween?.Destroy(); this.FlyToGoldTween = new LguiFloatTween_1.LguiFloatTween, new CustomPromise_1.CustomPromise);
            this.hqS = g;
            this.FlyToGoldTween.BindUpdateTween(e =>
            {
                var i;
                a.IsValid() && (i = r + (h - r) * e; e = o + (D - o) * e; a.SetUIRelativeLocation(new UE.Vector(i, e, 0)))
            });
            this.FlyToGoldTween.BindCompleteTween(() =>
            {
                this.hqS = void 0;
                g.SetResult(void 0)
            });
            this.FlyToGoldTween.PlayTween(0, 1, e), await g.Promise
        }
    }
    async PlaySellFlyAsync(e, i)
    {
        this.OnDragSourceEnd(), await this.PlayFlyToGoldAsync(e, i)
    }
    async fqS(e)
    {
        var i = this.Registry?.GetBackpackView();
        t = i?.BeginGiveCoinHold() ?? 0;
        try
        {
            var a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(this.ActData.Id)?.CoinText ?? 0;
            n = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDamageShowConfig(a)?.UIDamageConfig ?? 0;
            n <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[ViewItemBase.PlayGiveCoinFx] 金币飘字 id 未解析到(<=0)，跳过飘字", ["uid";
this.MyUid], ["coinText", a], ["damageTextId", n]) : void 0 !== this.RootItem && this.RootItem.IsValid() ? (DangoBrawlBattleUtil_1.DangoBrawlBattleUtil.ShowUiDamageText(n; this.RootItem, !0, e, !1, !1), await this.PlayFlyToGoldAsync(DangoBrawlDefine_1.DangoBrawlConst.ShopStateGiveCoinDuration, DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackGiveCoin)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[ViewItemBase.PlayGiveCoinFx] RootItem 无效，跳过飘字", ["uid";
this.MyUid])
        }
        finally
        {
            i?.FlushCoinHold(t)
        }
    }
    ShouldLayoutInGrid()
    {
        return !this.HasVisual(DangoBrawlDefine_1.EItemVisualState.Floating) && this.SourceKind === DangoBrawlDefine_1.EDragSourceKind.Bag
    }
    RefreshPosFromRotate(e)
    {
        this.ApplyRotationToPnlRotate(e)
    }
    GetBoundRotate()
    {
        return DangoBrawlDefine_1.EDangoBrawlRotate.Direction0
    }
    RefreshRotation(e)
    {}
    OnDangoBrawlItemEffectShowNotify(e)
    {}
    OnDangoBrawlItemGiveCoinNotify(e)
    {
        e = e.OUs.find(e => e.L4d === this.MyUid);
        void 0 !== e && (this.aqS += e.SeS)
    }
    OnDangoBrawlLayerModeChanged(e)
    {
        e = e && (this.SourceKind === DangoBrawlDefine_1.EDragSourceKind.Bag || this.SourceKind === DangoBrawlDefine_1.EDragSourceKind.Bench);
        this.SetInLayerModeVisualState(e)
    }
    OnPointerUp(e)
    {
        void 0 === e || this.IsDragging || (this.OnLeftClick(e); this.Touch?.OnPointerClick(this.SourceKind, this, e.pointerPosition))
    }
    OnBeginDrag(e)
    {
        void 0 !== e && DangoBrawlUtil_1.DangoBrawlUtil.IsValidDragInput(e) && !DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() && (this.IsDragging = !0; this.Touch?.OnPointerBeginDrag(this.SourceKind, this, e.pointerPosition))
    }
    OnDrag(e)
    {
        void 0 !== e && DangoBrawlUtil_1.DangoBrawlUtil.IsValidDragInput(e) && this.IsDragging && this.Touch?.OnPointerDrag(e.pointerPosition)
    }
    OnEndDrag(e)
    {
        this.IsDragging = !1, void 0 !== e && DangoBrawlUtil_1.DangoBrawlUtil.IsValidDragInput(e) && this.Touch?.OnPointerEndDrag(e.pointerPosition)
    }
    OnPointerEnter(e)
    {
        this.SetHoveredVisualState(!0);
        this.Touch?.GetContext().SetHoveredItem(this.SourceKind; this.Uid)
    }
    OnPointerExit(e)
    {
        this.SetHoveredVisualState(!1);
        this.Touch?.GetContext().ClearHoveredItemIfMatch(this.SourceKind; this.Uid)
    }
    OnLeftClick(i)
    {
        if (!1 !== this.Touch?.CurrentMode.AllowInteract(this.ItemData.MyConfigId))
        {
            let e = !1;
            switch (this.Touch?.GetInputPlatform())
            {
                case DangoBrawlDefine_1.EInputPlatform.Pc:
                    e = 0 === i?.mouseButtonType;
                    break;
                case DangoBrawlDefine_1.EInputPlatform.Mobile:
                    e = i?.pointerID === InputMappingsDefine_1.touchIdMappings.Touch1
            }
            var t;
            if (e) return !0 === this.Fsm?.IsHolding() ? DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfHolding(this.Uid) ? void 0 : void(!0 === (t = ModelManager_1.ModelManager.DangoBrawlModel.GetOperationDispatcher())?.CanExecute(DangoBrawlDefine_1.EDangoBrawlOptionType.Confim) && t.Execute(DangoBrawlDefine_1.EDangoBrawlOptionType.Confim)) : void(!0 === this.Fsm?.IsIdle() && this.Touch?.GetContext().ToggleSelection(this.SourceKind; this.Uid))
        }
    }
    get MyUid()
    {
        return this.Uid
    }
    get MyConfigId()
    {
        return this.ConfigId
    }
    get MyType()
    {
        return this.ItemData.MyTemplateType
    }
    get MyItemData()
    {
        return this.ItemData
    }
    GetDraggableRootItem()
    {
        return this.RootItem
    }
    SetDraggableActive(e)
    {
        this.RootItem?.SetUIActive(e)
    }
    SetDraggableRotation(e)
    {
        this.RefreshBoundSize(e);
        this.RefreshRotation(e);
        this.RefreshShadow(e)
    }
    OnMoving()
    {}
    OnDragSourceBegin()
    {
        this.SetDraggingVisualState(!0)
    }
    OnDragSourceEnd()
    {
        this.SetDraggingVisualState(!1)
    }
}
exports.DangoBrawlViewItemBase = DangoBrawlViewItemBase;
//# sourceMappingURL=DangoBrawlViewItemBase.js.map
