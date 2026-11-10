"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlDragCtrl = exports.DragSession = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlViewManager_1 = require("../DangoBrawlViewManager");
DangoBrawlUtil_1 = require("../Util/DangoBrawlUtil");
class DragSession
{
    constructor(i, t; e = void 0)
    {
        this.Adapter = void 0;
        this.Visual = void 0;
        this.SourceView = void 0;
        this.LastPointerPos = void 0;
        this.Adapter = i;
        this.Visual = t;
        this.SourceView = e
    }
}
exports.DragSession = DragSession;
class DangoBrawlDragCtrl
{
    constructor(i, t, e, s, o, n, r)
    {
        this.Pe = void 0;
        this.nx = void 0;
        this.ZHS = void 0;
        this._1y = void 0;
        this.YQv = void 0;
        this.u1y = void 0;
        this.P7S = void 0;
        this.b1v = void 0;
        this.Pe = i;
        this.nx = t;
        this.ZHS = o;
        this._1y = s;
        this.YQv = e;
        this.u1y = n;
        this.P7S = r
    }
    get IsDragging()
    {
        return void 0 !== this.b1v
    }
    get DraggingUid()
    {
        return this.b1v?.Visual.SourceUid
    }
    get ActiveVisual()
    {
        return this.b1v?.Visual
    }
    async BeginDrag(i, t, e)
    {
        var s, o;
        n = t.MyUid;
        r = t.MyConfigId;
        n <= 0 || r <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[DragCtrl] BeginDrag 非法入参 uid=${n} configId=${r} source=` + i) : this.P7S.Current.AllowInteract(r) && (void 0 !== this.b1v ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[DragCtrl] BeginDrag 重入，已存在 Session（uid=${n} source=${i}）`) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragWillBegin, i, n); this.nx.ClearSelection(); this._1y.IsBlocking() ? (this._1y.IsBlockingOwnedBy(i, n) && this.ResumeBlockingSession(e), void 0 === this.b1v && DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfHolding()) : void 0 === (s = this.ZHS.Get(i)) ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, `[DragCtrl] BeginDrag 取不到源适配器 source=${i} uid=` + n) : void 0 === (o = await s.Build(t)) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[DragCtrl] BeginDrag adapter.Build 返回 null source=${i} uid=${n} configId=` + r) : (n = o.Visual; this.b1v = new DragSession(s, n, t), t.OnDragSourceBegin(), n.MoveTo(DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(e)); this.b1v.LastPointerPos = e; this.ejS(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragBegin, i, r))))
    }
    UpdateDrag(i)
    {
        void 0 !== this.b1v && (this.b1v.LastPointerPos = i; this.b1v.Visual.MoveTo(DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(i)); this.ejS(i))
    }
    async EndDrag(i)
    {
        var t, e, s;
        o = this.b1v;
        void 0 !== o && (this.b1v = void 0; t = this.YQv.Resolve(o.Visual, i); e = this.ZQv(o.Visual), (s = await this.P7S.Current.CommitStrategy.Commit(o.Adapter, o.Visual, t, e)) === DangoBrawlDefine_1.EPlaceResult.Holding ? (this._1y.EnterHolding(o.Adapter, o.Visual, e, t, o.SourceView); this.M1y(o.Visual, DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(i)), void 0 !== t && this.u1y.Update(o.Visual, t)) : (s !== DangoBrawlDefine_1.EPlaceResult.Success && o.Adapter.Cancel(o.Visual, e), o.SourceView?.OnDragSourceEnd(); this.u1y.Clear(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragEnd))), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragEndAnyWay)
    }
    ResumeBlockingSession(i)
    {
        var t, e;
        void 0 === this.b1v && this._1y.IsBlocking() && (void 0 === (t = this._1y.GetPayLoad())?.SourceView ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[DragCtrl] ResumeBlockingSession no-op：SourceView 为 undefined（payLoad=${void 0===t?"undefined":"非undefined"} uid=${t?.Visual.SourceUid??-1}）`) : (e = t.SourceView, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragWillBegin, t.Visual.Source, t.Visual.SourceUid); this.b1v = new DragSession(t.Adapter, t.Visual, e), e.OnDragSourceBegin(), t.Visual.MoveTo(DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(i)); this.b1v.LastPointerPos = i; this.ejS(i); this._1y.ExitBlocking(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragBegin, t.Visual.Source, t.Visual.ConfigId)))
    }
    IsHoveringBlockingItem()
    {
        var i = this._1y.GetPayLoad();
        return void 0 !== i && this.nx.IsHovered(i.Visual.Source, i.Visual.SourceUid)
    }
    CancelCurrent()
    {
        var i;
        t = this.b1v;
        void 0 !== t && (this.b1v = void 0; i = this.ZQv(t.Visual), t.Adapter.Cancel(t.Visual, i), t.SourceView?.OnDragSourceEnd(); this.u1y.Clear(); this.nx.ClearSelection(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragEnd), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragEndAnyWay))
    }
    ReleaseHoldingSourceView(i = void 0)
    {
        i?.OnDragSourceEnd();
        this.u1y.Clear()
    }
    RepositionAfterRotate()
    {
        void 0 !== this.b1v && (this.b1v.Visual.MoveTo(DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(this.b1v.LastPointerPos)); this.ejS(this.b1v.LastPointerPos))
    }
    ejS(i)
    {
        void 0 !== this.b1v && this.u1y.UpdateFromPointer(this.b1v.Visual, i)
    }
    ZQv(i)
    {
        var t = this.Pe;
        return i.Source === DangoBrawlDefine_1.EDragSourceKind.Bag ? t.BagpackData?.GetItem(i.SourceUid)?.MyLastAnchor : i.Source === DangoBrawlDefine_1.EDragSourceKind.Bench ? t.BenchData?.GetItem(i.SourceUid)?.MyLastAnchor : void 0
    }
    M1y(i, t)
    {
        var e;
        s = this.YQv.GetZone(DangoBrawlDefine_1.EDragTargetKind.Bag);
        void 0 !== s?.BagExtra && void 0 !== (s = s.BagExtra.GetGridContainer()) && s.IsValid() && (e = DangoBrawlDefine_1.DangoBrawlConst.GridSize; s = DangoBrawlUtil_1.DangoBrawlUtil.CalcGridSnapByPointer(s, i, t, e), i.MoveTo(s.CorrectedPointer))
    }
}
exports.DangoBrawlDragCtrl = DangoBrawlDragCtrl;
//# sourceMappingURL=DangoBrawlDragCtrl.js.map
