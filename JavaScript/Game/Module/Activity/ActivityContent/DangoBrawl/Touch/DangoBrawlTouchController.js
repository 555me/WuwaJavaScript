"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlTouchController = void 0;
const TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
InteractionStateMachine_1 = require("../Interaction/InteractionStateMachine");
DangoBrawlInteractionModeCtrl_1 = require("../Interaction/Mode/DangoBrawlInteractionModeCtrl");
DangoBrawlPlatformAdapterRegistry_1 = require("../Interaction/Platform/DangoBrawlPlatformAdapterRegistry");
DangoBrawlPlatformState_1 = require("../Interaction/Platform/DangoBrawlPlatformState");
BagHighlightPresenter_1 = require("../Interaction/Presenter/BagHighlightPresenter");
DangoBrawlStickyCtrl_1 = require("../Interaction/Sticky/DangoBrawlStickyCtrl");
DangoBrawlSourceAdapterRegistry_1 = require("./Adapters/DangoBrawlSourceAdapterRegistry");
DangoBrawlDragCtrl_1 = require("./DangoBrawlDragCtrl");
DragContext_1 = require("./DragContext");
DropResolver_1 = require("./DropResolver");
class DangoBrawlTouchController
{
    constructor(t)
    {
        this.Data = void 0;
        this.nx = void 0;
        this.yQv = void 0;
        this.lhy = void 0;
        this.ZbS = void 0;
        this._hy = void 0;
        this.RUS = void 0;
        this.DUS = void 0;
        this.AUS = void 0;
        this.MbS = void 0;
        this.EbS = void 0;
        this.LDe = void 0;
        this.J_ = t =>
        {
            this.DUS.Current.OnTick(t)
        };
        this.lqt = (t, e) =>
        {
            this.ZbS.UpdatePlatform();
            this.DUS.UpdatePlatform();
            this.CancelInteractionIfAny()
        };
        this.TVv = t =>
        {
            this.CancelInteractionIfAny()
        };
        this.UUS = () =>
        {
            this.nx.ClearSelection();
            this._hy.Clear()
        };
        this.Qwv = () =>
        {
            this.nx.ClearSelection()
        };
        this.Data = t;
        this.nx = new DragContext_1.DragContext;
        this.yQv = new DropResolver_1.DropResolver;
        this.lhy = new InteractionStateMachine_1.InteractionStateMachine;
        this.ZbS = new DangoBrawlPlatformState_1.DangoBrawlPlatformState;
        this._hy = new BagHighlightPresenter_1.BagHighlightPresenter(t; this.yQv);
        this.RUS = new DangoBrawlSourceAdapterRegistry_1.DangoBrawlSourceAdapterRegistry(t; this.nx; this.ZbS);
        this.AUS = new DangoBrawlInteractionModeCtrl_1.DangoBrawlInteractionModeCtrl(t; this.yQv; this.lhy);
        this.MbS = new DangoBrawlDragCtrl_1.DangoBrawlDragCtrl(t; this.nx; this.yQv; this.lhy; this.RUS; this._hy; this.AUS);
        this.EbS = new DangoBrawlStickyCtrl_1.DangoBrawlStickyCtrl(t; this.yQv; this.lhy; this.ZbS; this.AUS; this.RUS; this._hy);
        this.DUS = new DangoBrawlPlatformAdapterRegistry_1.DangoBrawlPlatformAdapterRegistry(this.ZbS; this.lhy; this.MbS; this.EbS)
    }
    Start()
    {
        this.yQv.Start();
        this.nx.Start();
        this.DUS.Start(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopSold; this.TVv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.UUS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopRefreshed; this.Qwv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt);
        this.BUS()
    }
    Stop()
    {
        this.xUS(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopSold; this.TVv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.UUS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopRefreshed; this.Qwv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt);
        this.AUS.Layer.Discard();
        this.yQv.Stop();
        this.nx.Stop();
        this.DUS.Stop();
        this._hy.Clear();
        this.CancelInteractionIfAny()
    }
    BUS()
    {
        this.xUS();
        this.LDe = TimerSystem_1.GameplayTimerSystem.Forever(this.J_, TimerSystem_1.MIN_TIME)
    }
    xUS()
    {
        void 0 !== this.LDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.LDe); this.LDe = void 0)
    }
    GetContext()
    {
        return this.nx
    }
    GetInteractionFsm()
    {
        return this.lhy
    }
    get IsFsmBlocking()
    {
        return this.lhy.IsBlocking()
    }
    get IsFsmHolding()
    {
        return this.lhy.IsHolding()
    }
    get FsmSourceUid()
    {
        return this.lhy.GetPayLoad()?.Visual.SourceUid
    }
    get FsmPayLoadSource()
    {
        return this.lhy.GetPayLoad()?.Visual.Source
    }
    get DraggingUid()
    {
        return this.MbS.DraggingUid
    }
    get IsDragging()
    {
        return this.MbS.IsDragging
    }
    get DraggingVisual()
    {
        return this.MbS.ActiveVisual
    }
    GetSourceAdapter(t)
    {
        return this.RUS.Get(t)
    }
    GetBagSourceAdapter()
    {
        return this.RUS.Get(DangoBrawlDefine_1.EDragSourceKind.Bag)
    }
    get IsLayerMode()
    {
        return this.AUS.Layer.IsActive
    }
    get CurrentMode()
    {
        return this.AUS.Current
    }
    get CurrentCommitStrategy()
    {
        return this.CurrentMode.CommitStrategy
    }
    GetLayerMode()
    {
        return this.AUS.Layer
    }
    GetCurrentLayerMode()
    {
        return this.CurrentMode
    }
    ClearSelection()
    {
        this.nx.ClearSelection()
    }
    SetDragLayer(t)
    {
        this.nx.DragLayer = t
    }
    GetBagDropZoneExtra()
    {
        return this.yQv.GetZone(DangoBrawlDefine_1.EDragTargetKind.Bag)?.BagExtra
    }
    GetBenchDropZoneExtra()
    {
        return this.yQv.GetBenchDropZoneExtra()
    }
    RegisterDropZone(t)
    {
        this.yQv.RegisterZone(t)
    }
    UnregisterDropZone(t)
    {
        this.yQv.UnregisterZone(t)
    }
    GetHighlight()
    {
        return this._hy
    }
    GetPlatformState()
    {
        return this.ZbS
    }
    GetInputPlatform()
    {
        return this.ZbS.Current
    }
    async OnPointerClick(t, e, i)
    {
        await this.DUS.Current.OnPointerClick(t, e, i)
    }
    async OnPointerBeginDrag(t, e, i)
    {
        await this.DUS.Current.OnPointerBeginDrag(t, e, i)
    }
    OnPointerDrag(t)
    {
        this.DUS.Current.OnPointerDrag(t)
    }
    async OnPointerEndDrag(t)
    {
        await this.DUS.Current.OnPointerEndDrag(t)
    }
    TryCancelInteraction()
    {
        this.IsDragging || this.IsFsmBlocking || this.CancelInteractionIfAny()
    }
    CancelInteractionIfAny()
    {
        this.CancelDragInAny();
        this.CancelBlockingInAny()
    }
    CancelDragInAny()
    {
        this.MbS.CancelCurrent()
    }
    CancelBlockingInAny()
    {
        this.lhy.CancelCurrent();
        this._hy.Clear();
        this.nx.ClearSelection()
    }
    ReleaseHoldingSourceView(t = void 0)
    {
        this.MbS.ReleaseHoldingSourceView(t)
    }
    async TryCommit(t, e, i, r)
    {
        return this.CurrentCommitStrategy.Commit(t, e, i, r)
    }
    EnqueueLayerBagToBench(t)
    {
        this.AUS.Layer.EnqueueBagToBench(t)
    }
    TryEnterReplaceSticky(t, e)
    {
        this.EbS.TryEnterReplaceSticky(t, e)
    }
    RotateDrag()
    {
        this.MbS.RepositionAfterRotate()
    }
    RotateSticky()
    {
        this.EbS.RotateVisual()
    }
}
exports.DangoBrawlTouchController = DangoBrawlTouchController;
//# sourceMappingURL=DangoBrawlTouchController.js.map
