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
        this.YQv = void 0;
        this._1y = void 0;
        this.T7S = void 0;
        this.u1y = void 0;
        this.ZHS = void 0;
        this.ojS = void 0;
        this.njS = void 0;
        this.Q8S = void 0;
        this.X8S = void 0;
        this.LDe = void 0;
        this.J_ = t =>
        {
            this.ojS.Current.OnTick(t)
        };
        this.lqt = (t, e) =>
        {
            this.T7S.UpdatePlatform();
            this.ojS.UpdatePlatform();
            this.CancelInteractionIfAny()
        };
        this.TVv = t =>
        {
            this.CancelInteractionIfAny()
        };
        this.sjS = () =>
        {
            this.nx.ClearSelection();
            this.u1y.Clear()
        };
        this.Qwv = () =>
        {
            this.nx.ClearSelection()
        };
        this.Data = t;
        this.nx = new DragContext_1.DragContext;
        this.YQv = new DropResolver_1.DropResolver;
        this._1y = new InteractionStateMachine_1.InteractionStateMachine;
        this.T7S = new DangoBrawlPlatformState_1.DangoBrawlPlatformState;
        this.u1y = new BagHighlightPresenter_1.BagHighlightPresenter(t; this.YQv);
        this.ZHS = new DangoBrawlSourceAdapterRegistry_1.DangoBrawlSourceAdapterRegistry(t; this.nx; this.T7S);
        this.njS = new DangoBrawlInteractionModeCtrl_1.DangoBrawlInteractionModeCtrl(t; this.YQv; this._1y);
        this.Q8S = new DangoBrawlDragCtrl_1.DangoBrawlDragCtrl(t; this.nx; this.YQv; this._1y; this.ZHS; this.u1y; this.njS);
        this.X8S = new DangoBrawlStickyCtrl_1.DangoBrawlStickyCtrl(t; this.YQv; this._1y; this.T7S; this.njS; this.ZHS; this.u1y);
        this.ojS = new DangoBrawlPlatformAdapterRegistry_1.DangoBrawlPlatformAdapterRegistry(this.T7S; this._1y; this.Q8S; this.X8S)
    }
    Start()
    {
        this.YQv.Start();
        this.nx.Start();
        this.ojS.Start(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopSold; this.TVv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.sjS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopRefreshed; this.Qwv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt);
        this.ajS()
    }
    Stop()
    {
        this.hjS(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopSold; this.TVv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.sjS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopRefreshed; this.Qwv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt);
        this.njS.Layer.Discard();
        this.YQv.Stop();
        this.nx.Stop();
        this.ojS.Stop();
        this.u1y.Clear();
        this.CancelInteractionIfAny()
    }
    ajS()
    {
        this.hjS();
        this.LDe = TimerSystem_1.GameplayTimerSystem.Forever(this.J_, TimerSystem_1.MIN_TIME)
    }
    hjS()
    {
        void 0 !== this.LDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.LDe); this.LDe = void 0)
    }
    GetContext()
    {
        return this.nx
    }
    GetInteractionFsm()
    {
        return this._1y
    }
    get IsFsmBlocking()
    {
        return this._1y.IsBlocking()
    }
    get IsFsmHolding()
    {
        return this._1y.IsHolding()
    }
    get FsmSourceUid()
    {
        return this._1y.GetPayLoad()?.Visual.SourceUid
    }
    get FsmPayLoadSource()
    {
        return this._1y.GetPayLoad()?.Visual.Source
    }
    get DraggingUid()
    {
        return this.Q8S.DraggingUid
    }
    get IsDragging()
    {
        return this.Q8S.IsDragging
    }
    get DraggingVisual()
    {
        return this.Q8S.ActiveVisual
    }
    GetSourceAdapter(t)
    {
        return this.ZHS.Get(t)
    }
    GetBagSourceAdapter()
    {
        return this.ZHS.Get(DangoBrawlDefine_1.EDragSourceKind.Bag)
    }
    get IsLayerMode()
    {
        return this.njS.Layer.IsActive
    }
    get CurrentMode()
    {
        return this.njS.Current
    }
    get CurrentCommitStrategy()
    {
        return this.CurrentMode.CommitStrategy
    }
    GetLayerMode()
    {
        return this.njS.Layer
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
        return this.YQv.GetZone(DangoBrawlDefine_1.EDragTargetKind.Bag)?.BagExtra
    }
    GetBenchDropZoneExtra()
    {
        return this.YQv.GetBenchDropZoneExtra()
    }
    RegisterDropZone(t)
    {
        this.YQv.RegisterZone(t)
    }
    UnregisterDropZone(t)
    {
        this.YQv.UnregisterZone(t)
    }
    GetHighlight()
    {
        return this.u1y
    }
    GetPlatformState()
    {
        return this.T7S
    }
    GetInputPlatform()
    {
        return this.T7S.Current
    }
    async OnPointerClick(t, e, i)
    {
        await this.ojS.Current.OnPointerClick(t, e, i)
    }
    async OnPointerBeginDrag(t, e, i)
    {
        await this.ojS.Current.OnPointerBeginDrag(t, e, i)
    }
    OnPointerDrag(t)
    {
        this.ojS.Current.OnPointerDrag(t)
    }
    async OnPointerEndDrag(t)
    {
        await this.ojS.Current.OnPointerEndDrag(t)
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
        this.Q8S.CancelCurrent()
    }
    CancelBlockingInAny()
    {
        this._1y.CancelCurrent();
        this.u1y.Clear();
        this.nx.ClearSelection()
    }
    ReleaseHoldingSourceView(t = void 0)
    {
        this.Q8S.ReleaseHoldingSourceView(t)
    }
    async TryCommit(t, e, i, r)
    {
        return this.CurrentCommitStrategy.Commit(t, e, i, r)
    }
    EnqueueLayerBagToBench(t)
    {
        this.njS.Layer.EnqueueBagToBench(t)
    }
    TryEnterReplaceSticky(t, e)
    {
        this.X8S.TryEnterReplaceSticky(t, e)
    }
    RotateDrag()
    {
        this.Q8S.RepositionAfterRotate()
    }
    RotateSticky()
    {
        this.X8S.RotateVisual()
    }
}
exports.DangoBrawlTouchController = DangoBrawlTouchController;
//# sourceMappingURL=DangoBrawlTouchController.js.map
