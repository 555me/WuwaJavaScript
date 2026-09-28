"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RotateOperation = exports.UidSourceViewStub = exports.RollbackOnCancelAdapter = exports.RotatePlan = exports.RotatedItemSnapshot = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../../../Core/Common/Log");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlBackpackItemData_1 = require("../../Datas/DangoBrawlBackpackItemData");
DangoBrawlPlaceUtil_1 = require("../../Util/DangoBrawlPlaceUtil");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
class RotatedItemSnapshot extends DangoBrawlInterface_1.OpSnapshotItem
{
    constructor()
    {
        super(...arguments);
        this.NewPos = void 0;
        this.NewRotate = void 0
    }
}
exports.RotatedItemSnapshot = RotatedItemSnapshot;
class RotatePlan
{
    constructor(a, t, o, e)
    {
        this.ToRotate = a;
        this.NewLeftTop = t;
        this.Snapshots = o;
        this.Target = e
    }
}
exports.RotatePlan = RotatePlan;
class RollbackOnCancelAdapter
{
    constructor(a, t)
    {
        this.GbS = void 0;
        this.ObS = void 0;
        this.GbS = a;
        this.ObS = t
    }
    get Kind()
    {
        return this.GbS.Kind
    }
    async Build(a)
    {
        return this.GbS.Build(a)
    }
    async Commit(a, t, o; e = void 0)
    {
        return this.GbS.Commit(a, t, o, e)
    }
    Cancel(a, t)
    {
        this.ObS();
        this.GbS.Cancel(a, t)
    }
    ApplyLocal(a, t, o)
    {
        return this.GbS.ApplyLocal(a, t, o)
    }
    BuildServerOpInfo(a, t)
    {
        return this.GbS.BuildServerOpInfo(a, t)
    }
}
exports.RollbackOnCancelAdapter = RollbackOnCancelAdapter;
class UidSourceViewStub
{
    constructor(a, t)
    {
        this._A = 0;
        this.AQo = 0;
        this._A = a;
        this.AQo = t
    }
    get MyUid()
    {
        return this._A
    }
    get MyType()
    {
        return DangoBrawlDefine_1.EDangoBrawlTemplateType.Item
    }
    get MyItemData()
    {}
    GetDraggableRootItem()
    {}
    SetDraggableRotation(a)
    {}
    SetDraggableActive(a)
    {}
    get MyConfigId()
    {
        return this.AQo
    }
    OnMoving()
    {}
    OnDragSourceBegin()
    {}
    OnDragSourceEnd()
    {}
}
exports.UidSourceViewStub = UidSourceViewStub;
class RotateOperation
{
    get Type()
    {
        return DangoBrawlDefine_1.EDangoBrawlOptionType.Rotate
    }
    static get wTv()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()
    }
    CanExecute(a)
    {
        return a.TargetUid !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
    }
    async Execute(a)
    {
        return RotateOperation.vYl(a.TargetUid)
    }
    static lZo(a)
    {
        return `[Rotate.${a}]#` + RotateOperation.qbS
    }
    static async vYl(a)
    {
        return ++RotateOperation.qbS, void 0 === RotateOperation.wTv ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[Rotate.Dispatch]#${RotateOperation.qbS} TouchController 为空 uid=` + a), !1) : (AudioSystem_1.AudioSystem.PostEvent(DangoBrawlDefine_1.DangoBrawlAudioEvent.BackpackItemRotate); RotateOperation.wTv.DraggingUid === a ? RotateOperation.FbS(a, RotateOperation.wTv) : RotateOperation.wTv.GetInteractionFsm().IsSticky() && RotateOperation.wTv.FsmSourceUid === a ? (RotateOperation.wTv.RotateSticky(), !0) : RotateOperation.wTv.IsFsmBlocking && RotateOperation.wTv.FsmSourceUid === a ? RotateOperation.wTv.FsmPayLoadSource === DangoBrawlDefine_1.EDragSourceKind.Bag ? RotateOperation.NbS(a, RotateOperation.wTv) : RotateOperation.VbS(RotateOperation.wTv) : RotateOperation.HbS(a, RotateOperation.wTv))
    }
    static async FbS(a, t)
    {
        var o = t.DraggingVisual;
        if (void 0 === o) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, RotateOperation.lZo(DangoBrawlDefine_1.EDragSourceKind.Bag) + " DraggingVisual 为空 uid=" + a), !1;
        var a = o.DraggableItem?.MyItemData;
        e = a instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData ? a : void 0;
        if (void 0 !== e && e.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag)
        {
            var r = o.Rotate;
            i = DangoBrawlUtil_1.DangoBrawlUtil.NextRotate(r);
            n = DangoBrawlUtil_1.DangoBrawlUtil.GetRotatedLeftTopPos(e.MyLeftTopPos, e.MyRotation, r, e.MyConfigId);
            a = DangoBrawlUtil_1.DangoBrawlUtil.GetRotatedLeftTopPos(n, r, i, e.MyConfigId);
            l = [Object.assign(new RotatedItemSnapshot,
            {
                Item: e,
                Pos: n,
                Rot: r,
                NewPos: a,
                NewRotate: i
            })];
            g = t.Data.BagpackData;
            if (void 0 !== g)
            {
                var s = (i - r + 4) % 4;
                for (const w of o.Followers)
                {
                    var c, _, D, d;
                    p = w.View.MyItemData?.MyUid;
                    void 0 === p || p <= 0 || void 0 !== (p = g.GetItem(p) ?? w.View.MyItemData) && ([c, _] = DangoBrawlUtil_1.DangoBrawlUtil.RotateFollower(p, e.MyLeftTopPos, e.MyConfigId, e.MyRotation, r); D = DangoBrawlUtil_1.DangoBrawlUtil.RotateChildLeftTopAroundParent(c, p.MyConfigId, _, n, e.MyConfigId, r, i); d = (_ + s + 4) % 4, l.push(Object.assign(new RotatedItemSnapshot,
                    {
                        Item: p,
                        Pos: c,
                        Rot: _,
                        NewPos: D,
                        NewRotate: d
                    })))
                }
            }
            RotateOperation.jbS(i, l, o), RotateOperation.$bS(l, o)
        }
        else
        {
            a = DangoBrawlUtil_1.DangoBrawlUtil.NextRotate(o.Rotate);
            o.Rotate = a, o.DraggableItem?.SetDraggableRotation(a)
        }
        return t.RotateDrag(), Promise.resolve(!1)
    }
    static async HbS(a, t)
    {
        var o = RotateOperation.lZo(DangoBrawlDefine_1.EDragSourceKind.Bag);
        e = t.Data.BagpackData;
        if (void 0 === e) Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, o + " BagpackData 为空 uid=" + a);
        else
        {
            var r = e.GetItem(a);
            if (void 0 === r) Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, o + ` bag.GetItem(${a}) → null`);
            else
            {
                var i = t.GetSourceAdapter(DangoBrawlDefine_1.EDragSourceKind.Bag);
                if (void 0 === i) Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, o + " Bag adapter 为空 uid=" + a);
                else
                {
                    var n = await i.Build(new UidSourceViewStub(a, r.MyConfigId));
                    if (void 0 === n) Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, o + " adapter.Build 失败 uid=" + a);
                    else
                    {
                        var l, g;
                        n = n.Visual;
                        s = r.MyLastAnchor;
                        r = RotateOperation.WbS(r, n, r.MyRotation);
                        if (RotateOperation.jbS(r.ToRotate, r.Snapshots, n), RotateOperation.$bS(r.Snapshots, n), RotateOperation.KbS(n, r.NewLeftTop), DangoBrawlPlaceUtil_1.DangoBrawlPlaceUtil.EvaluateMode(e, n, r.NewLeftTop, r.ToRotate) === DangoBrawlPlaceUtil_1.EDangoBrawlPlaceMode.Direct) return t.GetHighlight().Clear(), (g = (l = await t.TryCommit(i, n, r.Target, s)) === DangoBrawlDefine_1.EPlaceResult.Success) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, o + ` Commit 失败 uid=${a} result=` + l), g;
                        for (const c of r.Snapshots) e.RemoveItemData(c.Item.MyUid, !1);
                        for (const _ of r.Snapshots) _.Item.MyRotation = _.NewRotate;
                        _.Item.MyLeftTopPos = _.NewPos;
                        o = RotateOperation.QbS(i, r.Snapshots);
                        t.GetInteractionFsm().EnterHolding(o, n, s, r.Target, n.DraggableItem);
                        t.GetHighlight().Update(n, r.Target)
                    }
                }
            }
        }
        return !1
    }
    static async NbS(a, t)
    {
        var o = RotateOperation.lZo(DangoBrawlDefine_1.EDragSourceKind.Bag);
        e = t.GetInteractionFsm();
        r = e.GetPayLoad();
        if (void 0 === r) Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, o + " Holding GetHolding 为空 uid=" + a);
        else
        {
            var i = r.Visual.DraggableItem?.MyItemData;
            if (void 0 === i || i.MyUid !== a) Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, o + " Holding primary not found in visual uid=" + a);
            else
            {
                var n = t.Data.BagpackData;
                if (void 0 === n) Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, o + " Holding BagpackData 为空 uid=" + a);
                else
                {
                    RotateOperation.XbS(r, n);
                    i = RotateOperation.WbS(i, r.Visual, i.MyRotation);
                    if (RotateOperation.jbS(i.ToRotate, i.Snapshots, r.Visual), RotateOperation.$bS(i.Snapshots, r.Visual), RotateOperation.KbS(r.Visual, i.NewLeftTop), DangoBrawlPlaceUtil_1.DangoBrawlPlaceUtil.EvaluateMode(n, r.Visual, i.NewLeftTop, i.ToRotate) === DangoBrawlPlaceUtil_1.EDangoBrawlPlaceMode.Direct)
                        if (RotateOperation.YbS(n, i.Snapshots))
                        {
                            e = e.ExitBlocking();
                            if (void 0 !== e) return RotateOperation.zbS(t, e, i.Target, o);
                            Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, o + " Holding ExitBlocking 失败 uid=" + a);
                            for (const l of i.Snapshots) n.RemoveItemData(l.Item.MyUid, !1)
                        }
                    else
                    {
                        Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, o + " Holding 回退 anchor 失败，保持悬浮 uid=" + a);
                        for (const g of i.Snapshots) n.RemoveItemData(g.Item.MyUid, !1)
                    }
                    else
                    {
                        for (const s of i.Snapshots) s.Item.MyRotation = s.NewRotate;
                        s.Item.MyLeftTopPos = s.NewPos;
                        r.LastTarget = i.Target;
                        t.GetHighlight().Update(r.Visual, i.Target)
                    }
                }
            }
        }
        return !1
    }
    static async VbS(a)
    {
        var t = a.GetInteractionFsm();
        o = t.GetPayLoad();
        if (void 0 === o || void 0 === o.LastTarget?.Bag) Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[Rotate.NonBag]#${RotateOperation.qbS} 早返回: entry=${void 0!==o} lastTarget=${void 0!==o?.LastTarget} bagNull=${void 0===o?.LastTarget?.Bag} uid=` + o?.Visual?.SourceUid);
        else
        {
            var e = RotateOperation.lZo(o.Visual.Source);
            r = o.Visual.ConfigId;
            if (r <= 0) Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, e + " configId 无效，取消旋转 uid=" + o.Visual.SourceUid);
            else
            {
                var i = o.LastTarget.Bag.Rotate;
                n = DangoBrawlUtil_1.DangoBrawlUtil.NextRotate(i);
                l = o.LastTarget.Bag.LeftTopPos;
                l = DangoBrawlUtil_1.DangoBrawlUtil.GetRotatedLeftTopPos(l, i, n, r);
                i = o.LastTarget.Bag;
                r = (i.Rotate = n; i.LeftTopPos = l; o.LastTarget.Bag = i; o.Visual.Rotate = n, o.Visual.DraggableItem?.MyItemData instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData ? o.Visual.DraggableItem?.MyItemData : void 0);
                i = (r instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData && (r.MyRotation = n), o.Visual.DraggableItem?.SetDraggableRotation(n), RotateOperation.KbS(o.Visual, l), a.Data.BagpackData);
                if (void 0 !== i && DangoBrawlPlaceUtil_1.DangoBrawlPlaceUtil.EvaluateMode(i, o.Visual, l, n) === DangoBrawlPlaceUtil_1.EDangoBrawlPlaceMode.Direct) return r = o.LastTarget, void 0 === (i = t.ExitBlocking()) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, e + " ExitBlocking 失败 uid=" + o.Visual.SourceUid); a.GetHighlight().Update(o.Visual, o.LastTarget), !1) : RotateOperation.zbS(a, i, r, e);
                a.GetHighlight().Update(o.Visual, o.LastTarget)
            }
        }
        return !1
    }
    static async zbS(a, t, o, e)
    {
        var o = await a.TryCommit(t.Adapter, t.Visual, o, t.LastSucAnchor);
        r = o === DangoBrawlDefine_1.EPlaceResult.Success;
        return r || Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `${e} Commit 失败 uid=${t.Visual.SourceUid} result=` + o), a.ReleaseHoldingSourceView(t.SourceView), r
    }
    static WbS(a, t, o)
    {
        var e = DangoBrawlUtil_1.DangoBrawlUtil.NextRotate(o);
        r = DangoBrawlUtil_1.DangoBrawlUtil.GetRotatedLeftTopPos(a.MyLeftTopPos, o, e, a.MyConfigId);
        i = [Object.assign(new RotatedItemSnapshot,
        {
            Item: a,
            Pos: a.MyLeftTopPos,
            Rot: o,
            NewPos: r,
            NewRotate: e
        })];
        if (a.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag)
        {
            var n = RotateOperation.wTv?.Data.BagpackData;
            if (void 0 !== n)
                for (const c of t.Followers)
                {
                    var l, g;
                    s = c.View.MyItemData?.MyUid;
                    void 0 === s || s <= 0 || void 0 !== (s = n.GetItem(s) ?? c.View.MyItemData) && ([l, g] = DangoBrawlUtil_1.DangoBrawlUtil.RotateFollower(s, a.MyLeftTopPos, a.MyConfigId, o, e), i.push(Object.assign(new RotatedItemSnapshot,
                    {
                        Item: s,
                        Pos: s.MyLeftTopPos,
                        Rot: s.MyRotation,
                        NewPos: l,
                        NewRotate: g
                    })))
                }
        }
        t = Object.assign(new DangoBrawlInterface_1.DragTarget,
        {
            Kind: DangoBrawlDefine_1.EDragTargetKind.Bag,
            Bag: Object.assign(new DangoBrawlInterface_1.DragTargetBag,
            {
                LeftTopPos: r,
                Rotate: e
            })
        });
        return new RotatePlan(e, r, i, t)
    }
    static jbS(a, t, o)
    {
        o.Rotate = a, o.DraggableItem?.SetDraggableRotation(a);
        for (let a = 1; a < t.length; a++)
        {
            var e = t[a];
            for (const r of o.Followers)
                if (r.View.MyItemData?.MyUid === e.Item.MyUid)
                {
                    r.View.SetDraggableRotation(e.NewRotate);
                    break
                }
        }
    }
    static $bS(t, o)
    {
        if (!(t.length <= 1))
        {
            var e = t[0];
            r = DangoBrawlDefine_1.DangoBrawlConst.GridSize;
            for (let a = 1; a < t.length; a++)
            {
                var i = t[a];
                for (const n of o.Followers)
                    if (n.View.MyItemData?.MyUid === i.Item.MyUid)
                    {
                        n.OffsetToPrimary = new UE.Vector2D((i.NewPos.ColIndex - e.NewPos.ColIndex) * r, -(i.NewPos.RowIndex - e.NewPos.RowIndex) * r);
                        break
                    }
            }
        }
    }
    static KbS(a, t)
    {
        var o, e, r;
        i = (RotateOperation.wTv?.GetBagDropZoneExtra())?.GetGridContainer();
        n = a.DraggableItem?.GetDraggableRootItem();
        void 0 !== i && i.IsValid() && void 0 !== n && n.IsValid() ? (o = DangoBrawlDefine_1.DangoBrawlConst.GridSize; o = DangoBrawlUtil_1.DangoBrawlUtil.PanelPosToLguiTopLeft(i, o, t); t = n.GetWidth(); e = n.GetHeight(); r = a.DragAnchorOffset, a.MoveTo(new UE.Vector2D(o.X + .5 * t + r.X, o.Y - .5 * e - r.Y))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `${RotateOperation.lZo(a.Source)} 视觉对齐失败 uid=${a.SourceUid} container=${void 0===i?"null":"ok"} root=` + (void 0 === n ? "null" : "ok"))
    }
    static XbS(a, t)
    {
        var o = a.LastTarget?.Bag;
        if (void 0 !== o)
        {
            var e = a.Visual.DraggableItem?.MyItemData;
            if (void 0 !== e)
                if (void 0 === t.GetItem(e.MyUid))
                {
                    var r = o.LeftTopPos.RowIndex - e.MyLeftTopPos.RowIndex;
                    i = o.LeftTopPos.ColIndex - e.MyLeftTopPos.ColIndex;
                    if (0 != r || 0 != i)
                    {
                        e.MyLeftTopPos = o.LeftTopPos;
                        for (const d of a.Visual.Followers)
                        {
                            var n = d.View.MyItemData;
                            n instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData && (n.MyLeftTopPos = new DangoBrawlInterface_1.PanelPos(n.MyLeftTopPos.RowIndex + r, n.MyLeftTopPos.ColIndex + i))
                        }
                    }
                }
            else
            {
                var l = o.LeftTopPos.RowIndex - e.MyLeftTopPos.RowIndex;
                g = o.LeftTopPos.ColIndex - e.MyLeftTopPos.ColIndex;
                s = [Object.assign(new RotatedItemSnapshot,
                {
                    Item: e,
                    Pos: e.MyLeftTopPos,
                    Rot: e.MyRotation,
                    NewPos: o.LeftTopPos,
                    NewRotate: o.Rotate
                })];
                t.RemoveItemData(e.MyUid, !1);
                e.MyLeftTopPos = o.LeftTopPos;
                e.MyRotation = o.Rotate;
                for (const p of a.Visual.Followers)
                {
                    var c, _;
                    D = p.View.MyItemData?.MyUid;
                    void 0 === D || D <= 0 || void 0 !== (c = t.GetItem(D)) && (_ = new DangoBrawlInterface_1.PanelPos(c.MyLeftTopPos.RowIndex + l, c.MyLeftTopPos.ColIndex + g), s.push(Object.assign(new RotatedItemSnapshot,
                    {
                        Item: c,
                        Pos: c.MyLeftTopPos,
                        Rot: c.MyRotation,
                        NewPos: _,
                        NewRotate: c.MyRotation
                    })), t.RemoveItemData(D, !1); c.MyLeftTopPos = _)
                }
                a.Adapter = RotateOperation.QbS(a.Adapter, s)
            }
        }
    }
    static QbS(a, o)
    {
        return new RollbackOnCancelAdapter(a, () =>
        {
            var a = ModelManager_1.ModelManager.DangoBrawlModel?.GetRollbackController();
            if (void 0 !== a)
            {
                var t = [];
                for (let a = 0; a < o.length; a++) t[a] = o[a];
                a.RestoreSnapshot(a.TakeSnapshot(t))
            }
        })
    }
    static YbS(a, t)
    {
        var o = [];
        for (const n of t)
        {
            var e = n.Item;
            r = e.MyLastAnchor?.BagPos;
            if (void 0 === r)
            {
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `${RotateOperation.lZo(DangoBrawlDefine_1.EDragSourceKind.Bag)} Rollback uid=${e.MyUid} 无 BagPos anchor`);
                for (const l of o) a.RemoveItemData(l.MyUid, !1);
                return !1
            }
            var [r, i] = r;
            if (e.MyLeftTopPos = r; e.MyRotation = i, !a.AddItemData(e, !1))
            {
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `${RotateOperation.lZo(DangoBrawlDefine_1.EDragSourceKind.Bag)} Rollback uid=${e.MyUid} AddItemData 失败 at [${r.RowIndex},${r.ColIndex}]`);
                for (const g of o) a.RemoveItemData(g.MyUid, !1);
                return !1
            }
            o.push(e)
        }
        return !0
    }
}(exports.RotateOperation = RotateOperation).qbS = 0;
//# sourceMappingURL=RotateOperation.js.map
