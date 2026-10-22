"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ReplaceOperation = exports.ReplacePlan = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
ScrollingTipsController_1 = require("../../../../../ScrollingTips/ScrollingTipsController");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlMigrateUtil_1 = require("../../Util/DangoBrawlMigrateUtil");
DangoBrawlPlaceUtil_1 = require("../../Util/DangoBrawlPlaceUtil");
class ReplacePlan
{
    constructor()
    {
        this.AllItemsToMove = void 0;
        this.DraggingPos = void 0;
        this.LeftTopPos = void 0;
        this.PrimaryExclude = 0
    }
}
exports.ReplacePlan = ReplacePlan;
class ReplaceOperation
{
    get Type()
    {
        return DangoBrawlDefine_1.EDangoBrawlOptionType.Confim
    }
    static get wTv()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()
    }
    static get nx()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.GetContext()
    }
    static get bly()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.GetInteractionFsm()
    }
    static get CVa()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetRollbackController()
    }
    async Execute(e)
    {
        return ReplaceOperation.s7S()
    }
    CanExecute(e)
    {
        var a;
        r = ReplaceOperation.nx;
        o = ReplaceOperation.bly;
        return void 0 !== r && void 0 !== o && !(void 0 === (r = o.GetPayLoad()) || !ReplaceOperation.Vly(r)) && (o = ReplaceOperation.wTv?.Data.BagpackData; a = ReplaceOperation.wTv?.Data.BenchData, void 0 !== o) && void 0 !== a && (a = r.LastTarget.Bag, DangoBrawlPlaceUtil_1.DangoBrawlPlaceUtil.EvaluatePrimaryMode(o, r.Visual, a.LeftTopPos, a.Rotate) !== DangoBrawlPlaceUtil_1.EDangoBrawlPlaceMode.Cannot)
    }
    static async s7S()
    {
        var e, a, r;
        o = ReplaceOperation.wTv;
        t = ReplaceOperation.nx;
        i = ReplaceOperation.bly;
        return void 0 !== o && void 0 !== t && void 0 !== i && (void 0 === (t = i.GetPayLoad()) || !ReplaceOperation.Vly(t) || (e = o.Data.BagpackData; a = o.Data.BenchData, void 0 === e) || void 0 === a || void 0 === (a = ReplaceOperation.a7S(t, e, a, !0)) ? (o.CancelBlockingInAny(), !1) : o.IsLayerMode ? ((r = await ReplaceOperation.h7S(i, t, e, a)) || ReplaceOperation.CVa?.Audit("replace-layered-failed"), r) : ((r = await ReplaceOperation.$ly(o, i, t, e, a)) || ReplaceOperation.CVa?.Audit("replace-failed"), r))
    }
    static Vly(e)
    {
        e = e.LastTarget;
        return void 0 !== e && e.Kind === DangoBrawlDefine_1.EDragTargetKind.Bag && void 0 !== e.Bag
    }
    static a7S(e, a, r, o)
    {
        var t = e.LastTarget.Bag;
        e = e.Visual;
        a = DangoBrawlPlaceUtil_1.DangoBrawlPlaceUtil.EvaluatePlan(a, e, t.LeftTopPos, t.Rotate, !0);
        if (a.Mode !== DangoBrawlPlaceUtil_1.EDangoBrawlPlaceMode.Cannot)
        {
            var i = ReplaceOperation.wTv?.IsLayerMode ?? !1;
            l = [];
            for (const n of a.ItemsToReplace) i && n.Item.MyTemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag || l.push(n.Item);
            return o && !r.HasCapacityFor(l.length + e.Followers.length) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[Replace] 备战席容量预估不足（主物品驱逐 ${l.length} + follower 最坏 ${e.Followers.length} 个），将由 Sticky 手持兜底`), Object.assign(new ReplacePlan,
            {
                AllItemsToMove: l,
                DraggingPos: a.PrimaryDraggingPos,
                LeftTopPos: t.LeftTopPos,
                PrimaryExclude: e.Source === DangoBrawlDefine_1.EDragSourceKind.Bag || e.Source === DangoBrawlDefine_1.EDragSourceKind.Bench ? e.SourceUid : DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
            })
        }
        o && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText("越界，无法替换")
    }
    static async h7S(e, a, r, o)
    {
        if (void 0 === ReplaceOperation.wTv) return !1;
        var t = ReplaceOperation.wTv?.Data.BenchData;
        i = ReplaceOperation.CVa;
        if (void 0 === ReplaceOperation.nx || void 0 === t || void 0 === i) return ReplaceOperation.wTv.CancelBlockingInAny(), !1;
        var l = [];
        for (const d of o.AllItemsToMove)
        {
            var n = i.TakeSnapshot([Object.assign(new DangoBrawlInterface_1.OpSnapshotItem,
            {
                Item: d,
                Pos: d.MyLeftTopPos,
                Rot: d.MyRotation
            })]);
            l.push([d, n])
        }
        if (DangoBrawlMigrateUtil_1.DangoBrawlMigrateUtil.MoveItemsToBenchDataOnly(o.AllItemsToMove), !r.CanPlaceItem(o.LeftTopPos, o.DraggingPos, a.Visual.TemplateType, o.PrimaryExclude))
        {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[ReplaceLayered] CanPlaceItem 二次校验失败，还原快照");
            for (var [c, p] of l) i.RestoreSnapshot(p);
            return ReplaceOperation.wTv.CancelBlockingInAny(), !1
        }
        t = e.ExitBlocking();
        if (void 0 === t)
        {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[ReplaceLayered] ExitBlocking 返回 null，还原快照");
            for (var [g, _] of l) i.RestoreSnapshot(_);
            return !1
        }
        var v, s;
        r = await ReplaceOperation.wTv.TryCommit(t.Adapter, t.Visual, a.LastTarget, t.LastSucAnchor);
        if (r !== DangoBrawlDefine_1.EPlaceResult.Success)
        {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[ReplaceLayered] TryCommit 失败(result=${r})，还原快照`);
            var f, R;
            D = [];
            for ([f, R] of l) D.push(R);
            return i.RestoreWithVisualCancel(D, t), !1
        }
        for ([v, s] of l) ReplaceOperation.wTv.EnqueueLayerBagToBench(v.MyUid);
        return DangoBrawlMigrateUtil_1.DangoBrawlMigrateUtil.EmitBagToBenchForItems(o.AllItemsToMove), ReplaceOperation.nx.ClearSelection(), ReplaceOperation.wTv.ReleaseHoldingSourceView(a.SourceView), ReplaceOperation.wTv.TryEnterReplaceSticky(void 0, o.AllItemsToMove), !0
    }
    static async $ly(e, a, r, o, t)
    {
        var i = r.Adapter;
        l = r.Visual;
        n = r.LastSucAnchor;
        c = r.LastTarget;
        p = [];
        for (const u of t.AllItemsToMove) p.push(Object.assign(new DangoBrawlInterface_1.OpSnapshotItem,
        {
            Item: u,
            Pos: u.MyLeftTopPos,
            Rot: u.MyRotation
        }));
        if (l.Source === DangoBrawlDefine_1.EDragSourceKind.Bag)
        {
            var g = o.GetItem(l.SourceUid);
            void 0 !== g && p.push(Object.assign(new DangoBrawlInterface_1.OpSnapshotItem,
            {
                Item: g,
                Pos: g.MyLeftTopPos,
                Rot: g.MyRotation
            }));
            for (const B of l.Followers)
            {
                var _ = B.View.MyItemData?.MyUid;
                void 0 !== _ && 0 < _ && void 0 !== (_ = o.GetItem(_)) && p.push(Object.assign(new DangoBrawlInterface_1.OpSnapshotItem,
                {
                    Item: _,
                    Pos: _.MyLeftTopPos,
                    Rot: _.MyRotation
                }))
            }
        }
        var g = ReplaceOperation.nx;
        v = ReplaceOperation.CVa;
        s = v.TakeSnapshot([...p]);
        if (DangoBrawlMigrateUtil_1.DangoBrawlMigrateUtil.MoveItemsToBenchDataOnly(t.AllItemsToMove), !o.CanPlaceItem(t.LeftTopPos, t.DraggingPos, l.TemplateType, t.PrimaryExclude)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[Replace] CanPlaceItem 二次校验失败，还原快照"), v.RestoreSnapshot(s), e.CancelBlockingInAny(), !1;
        a.ExitBlocking();
        var a = ReplaceOperation.Kly(t.AllItemsToMove);
        f = [l.SourceUid];
        for (const O of l.Followers)
        {
            var R = O.View.MyItemData?.MyUid;
            void 0 !== R && 0 < R && f.push(R)
        }
        for (const P of t.AllItemsToMove) f.push(P.MyUid);
        let D = !1;
        d = [];
        if (l.Source === DangoBrawlDefine_1.EDragSourceKind.Bag)
        {
            var w = e.GetBagSourceAdapter();
            if (void 0 === w) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[Replace] GetBagSourceAdapter 返回 null，还原快照"), v.RestoreSnapshot(s), e.CancelBlockingInAny(), !1;
[D, d] = await w.CommitToBagBestEffort(l, c, n, a)
        }
        else D = await i.Commit(l, c, n, a);
        return D ? (DangoBrawlMigrateUtil_1.DangoBrawlMigrateUtil.EmitBagToBenchForItems(t.AllItemsToMove), g.ClearSelection(), e.ReleaseHoldingSourceView(r.SourceView), e.TryEnterReplaceSticky(d, t.AllItemsToMove), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[Replace] Commit 失败，涉事道具还原至服务器锚点"), v.RestoreToServerAnchorWithVisualCancel(f, r), g.ClearSelection(), !1)
    }
    static Kly(e)
    {
        var a = [];
        for (const o of e)
        {
            var r = Protocol_1.Aki.Protocol.Sev.create();
            r.gz0 = o.MyUid;
            r.nKn = Protocol_1.Aki.Protocol.Yz0.vz0, a.push(r)
        }
        return [...a]
    }
}
exports.ReplaceOperation = ReplaceOperation;
//# sourceMappingURL=ReplaceOperation.js.map
