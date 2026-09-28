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
        this.RUS = void 0;
        this.lhy = void 0;
        this.yQv = void 0;
        this._hy = void 0;
        this.rDS = void 0;
        this.b1v = void 0;
        this.Pe = i;
        this.nx = t;
        this.RUS = o;
        this.lhy = s;
        this.yQv = e;
        this._hy = n;
        this.rDS = r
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
        n <= 0 || r <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[DragCtrl] BeginDrag 非法入参 uid=${n} configId=${r} source=` + i) : this.rDS.Current.AllowInteract(r) && (void 0 !== this.b1v ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[DragCtrl] BeginDrag 重入，已存在 Session（uid=${n} source=${i}）`) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragWillBegin, i, n); this.nx.ClearSelection(); this.lhy.IsBlocking() ? (this.lhy.IsBlockingOwnedBy(i, n) && this.ResumeBlockingSession(e), void 0 === this.b1v && DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfHolding()) : void 0 === (s = this.RUS.Get(i)) ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, `[DragCtrl] BeginDrag 取不到源适配器 source=${i} uid=` + n) : void 0 === (o = await s.Build(t)) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[DragCtrl] BeginDrag adapter.Build 返回 null source=${i} uid=${n} configId=` + r) : (n = o.Visual; this.b1v = new DragSession(s, n, t), t.OnDragSourceBegin(), n.MoveTo(DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(e)); this.b1v.LastPointerPos = e; this.wUS(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragBegin, i, r))))
    }
    UpdateDrag(i)
    {
        void 0 !== this.b1v && (this.b1v.LastPointerPos = i; this.b1v.Visual.MoveTo(DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(i)); this.wUS(i))
    }
    async EndDrag(i)
    {
        var t, e, s;
        o = this.b1v;
        void 0 !== o && (this.b1v = void 0; t = this.yQv.Resolve(o.Visual, i); e = this.EQv(o.Visual), (s = await this.rDS.Current.CommitStrategy.Commit(o.Adapter, o.Visual, t, e)) === DangoBrawlDefine_1.EPlaceResult.Holding ? (this.lhy.EnterHolding(o.Adapter, o.Visual, e, t, o.SourceView); this.Shy(o.Visual, DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(i)), void 0 !== t && this._hy.Update(o.Visual, t)) : (s !== DangoBrawlDefine_1.EPlaceResult.Success && o.Adapter.Cancel(o.Visual, e), o.SourceView?.OnDragSourceEnd(); this._hy.Clear(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragEnd))), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragEndAnyWay)
    }
    ResumeBlockingSession(i)
    {
        var t, e;
        void 0 === this.b1v && this.lhy.IsBlocking() && (void 0 === (t = this.lhy.GetPayLoad())?.SourceView ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[DragCtrl] ResumeBlockingSession no-op：SourceView 为 undefined（payLoad=${void 0===t?"undefined":"非undefined"} uid=${t?.Visual.SourceUid??-1}）`) : (e = t.SourceView, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragWillBegin, t.Visual.Source, t.Visual.SourceUid); this.b1v = new DragSession(t.Adapter, t.Visual, e), e.OnDragSourceBegin(), t.Visual.MoveTo(DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(i)); this.b1v.LastPointerPos = i; this.wUS(i); this.lhy.ExitBlocking(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragBegin, t.Visual.Source, t.Visual.ConfigId)))
    }
    IsHoveringBlockingItem()
    {
        var i = this.lhy.GetPayLoad();
        return void 0 !== i && this.nx.IsHovered(i.Visual.Source, i.Visual.SourceUid)
    }
    CancelCurrent()
    {
        var i;
        t = this.b1v;
        void 0 !== t && (this.b1v = void 0; i = this.EQv(t.Visual), t.Adapter.Cancel(t.Visual, i), t.SourceView?.OnDragSourceEnd(); this._hy.Clear(); this.nx.ClearSelection(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragEnd), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlDragEndAnyWay))
    }
    ReleaseHoldingSourceView(i = void 0)
    {
        i?.OnDragSourceEnd();
        this._hy.Clear()
    }
    RepositionAfterRotate()
    {
        void 0 !== this.b1v && (this.b1v.Visual.MoveTo(DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(this.b1v.LastPointerPos)); this.wUS(this.b1v.LastPointerPos))
    }
    wUS(i)
    {
        void 0 !== this.b1v && this._hy.UpdateFromPointer(this.b1v.Visual, i)
    }
    EQv(i)
    {
        var t = this.Pe;
        return i.Source === DangoBrawlDefine_1.EDragSourceKind.Bag ? t.BagpackData?.GetItem(i.SourceUid)?.MyLastAnchor : i.Source === DangoBrawlDefine_1.EDragSourceKind.Bench ? t.BenchData?.GetItem(i.SourceUid)?.MyLastAnchor : void 0
    }
    Shy(i, t)
    {
        var e;
        s = this.yQv.GetZone(DangoBrawlDefine_1.EDragTargetKind.Bag);
        void 0 !== s?.BagExtra && void 0 !== (s = s.BagExtra.GetGridContainer()) && s.IsValid() && (e = DangoBrawlDefine_1.DangoBrawlConst.GridSize; s = DangoBrawlUtil_1.DangoBrawlUtil.CalcGridSnapByPointer(s, i, t, e), i.MoveTo(s.CorrectedPointer))
    }
}
exports.DangoBrawlDragCtrl = DangoBrawlDragCtrl;
//# sourceMappingURL=DangoBrawlDragCtrl.js.map
