"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BagSourceAdapter = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
ConfirmBoxController_1 = require("../../../../../ConfirmBox/ConfirmBoxController");
ConfirmBoxDefine_1 = require("../../../../../ConfirmBox/ConfirmBoxDefine");
ScrollingTipsController_1 = require("../../../../../ScrollingTips/ScrollingTipsController");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlServerData_1 = require("../../DangoBrawlServerData");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
RealVisual_1 = require("../RealVisual");
class BagSourceAdapter
{
    constructor(r, e, o)
    {
        this.Pe = void 0;
        this.nx = void 0;
        this.ZbS = void 0;
        this.Pe = r;
        this.nx = e;
        this.ZbS = o
    }
    get Kind()
    {
        return DangoBrawlDefine_1.EDragSourceKind.Bag
    }
    static get abS()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetRollbackController()
    }
    static get m7()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetViewRegistry()
    }
    async Build(r)
    {
        var r = r.MyUid;
        e = this.Pe.BagpackData?.GetItem(r);
        if (void 0 === e) return Promise.resolve(void 0);
        var o = BagSourceAdapter.m7?.GetView(r);
        if (void 0 === o) return Promise.resolve(void 0);
        var a = this.nx.DragLayer;
        t = o.GetDraggableRootItem();
        if (void 0 === a || !a.IsValid() || !t.IsValid()) return Promise.resolve(void 0);
        var i = [];
        n = ModelManager_1.ModelManager.DangoBrawlModel?.GetDataController()?.GetViewLayerMode() ?? !1;
        n = (e.MyTemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag || n || this.lQv(e, o, i), [...i]);
        i = t.GetLGUISpaceAbsolutePosition();
        i = new UE.Vector2D(i.X, i.Y);
        DangoBrawlUtil_1.DangoBrawlUtil.ReparentMoveKeepWorld(t, a);
        for (const v of n)
        {
            var l = v.View.GetDraggableRootItem();
            DangoBrawlUtil_1.DangoBrawlUtil.ReparentMoveKeepWorld(l, a)
        }
        t = new RealVisual_1.RealVisual(DangoBrawlDefine_1.EDragSourceKind.Bag, r, e.MyConfigId, e.MyTemplateType, e.MyRotation, o, n);
        return t.DragAnchorOffset = this.ZbS.DragAnchorOffset(e.MyTemplateType), Promise.resolve(new DangoBrawlInterface_1.BuildResult(t, i))
    }
    Cancel(r, e)
    {
        this.fUS(r)
    }
    async Commit(r, e, o; a = void 0)
    {
        var t = this.Pe.BagpackData;
        i = this.Pe.BenchData;
        if (void 0 === t || void 0 === i) return !1;
        var n = t.GetItem(r.SourceUid) ?? r.DraggableItem?.MyItemData;
        if (void 0 === n) return !1;
        var l = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController;
        if (l.IsBagOperatePending) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[协议闸门] 拦截落定 uid=${r.SourceUid} source=Bag target=${e.Kind}（上一发背包操作未回包）`), !1;
        switch (e.Kind)
        {
            case DangoBrawlDefine_1.EDragTargetKind.Bag:
                return this.uQv(r, e, n, l, a);
            case DangoBrawlDefine_1.EDragTargetKind.Bench:
                return this.cQv(r, e, n, l);
            case DangoBrawlDefine_1.EDragTargetKind.Shop:
                return this.dQv(r, l);
            default:
                return !1
        }
    }
    ApplyLocal(r, e, o)
    {
        var a = this.Pe.BagpackData;
        t = this.Pe.BenchData;
        if (void 0 !== a && void 0 !== t)
        {
            var i = a.GetItem(r.SourceUid);
            if (void 0 !== i) switch (e.Kind)
            {
                case DangoBrawlDefine_1.EDragTargetKind.Bag:
                    return this.Uay(r, e, i);
                case DangoBrawlDefine_1.EDragTargetKind.Bench:
                    return this.xay(r, e, i);
                default:
                    return
            }
        }
    }
    BuildServerOpInfo(r, e)
    {
        switch (e.Kind)
        {
            case DangoBrawlDefine_1.EDragTargetKind.Bag:
                var o = this.Pe.BagpackData;
                if (void 0 === o) return [];
                var a = o.GetItem(r.SourceUid);
                if (void 0 === a) return [];
                var t = [];
                t.push(BagSourceAdapter.CUS(r.SourceUid, a.MyLeftTopPos, a.MyRotation));
                for (const g of r.Followers)
                {
                    var i;
                    n = g.View.MyItemData?.MyUid;
                    void 0 === n || n <= 0 || void 0 !== (i = o.GetItem(n)) && t.push(BagSourceAdapter.CUS(n, i.MyLeftTopPos, i.MyRotation))
                }
                return [...t];
            case DangoBrawlDefine_1.EDragTargetKind.Bench:
                var l = [];
                l.push(BagSourceAdapter.pUS(r.SourceUid));
                for (const _ of r.Followers)
                {
                    var v = _.View.MyItemData?.MyUid;
                    void 0 === v || v <= 0 || l.push(BagSourceAdapter.pUS(v))
                }
                return [...l];
            default:
                return []
        }
    }
    static CUS(r, e, o)
    {
        var a = Protocol_1.Aki.Protocol.Sev.create();
        r = (a.gz0 = r, Protocol_1.Aki.Protocol.Mev.create());
        return r.iPs = e.ColIndex;
        r.rPs = e.RowIndex;
        r.g8n = o;
        a.nKn = Protocol_1.Aki.Protocol.Yz0.Proto_NormalChange;
        a.q6n = r, a
    }
    static pUS(r)
    {
        var e = Protocol_1.Aki.Protocol.Sev.create();
        return e.gz0 = r;
        e.nKn = Protocol_1.Aki.Protocol.Yz0.vz0, e
    }
    async uQv(r, e, o, a, t)
    {
        return this.vUS(r, e, o, a, t, !1)
    }
    async CommitToBagBestEffort(r, e, o; a = void 0)
    {
        var t = [];
        i = this.Pe.BagpackData;
        n = i?.GetItem(r.SourceUid) ?? r.DraggableItem?.MyItemData;
        return void 0 === i || void 0 === n ? [!1, t] : (i = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController).IsBagOperatePending ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[协议闸门] 拦截落定 uid=${r.SourceUid} source=Bag target=BestEffort（上一发背包操作未回包）`), [!1, t]) : [await this.vUS(r, e, n, i, a, !0, t), t]
    }
    async vUS(e, o, r, a, t, i; n = void 0)
    {
        if (void 0 === o.Bag) return !1;
        var l = this.Pe.BagpackData;
        if (void 0 === l) return !1;
        var v = r.MyLeftTopPos.RowIndex === o.Bag.LeftTopPos.RowIndex && r.MyLeftTopPos.ColIndex === o.Bag.LeftTopPos.ColIndex && r.MyRotation === o.Bag.Rotate;
        g = t?.length ?? 0;
        _ = void 0 !== l.GetItem(e.SourceUid);
        if (v && 0 === g && _) return this.fUS(e), !0;
        var v = DangoBrawlUtil_1.DangoBrawlUtil.GetRotatedLeftTopPos(r.MyLeftTopPos, r.MyRotation, o.Bag.Rotate, r.MyConfigId);
        s = o.Bag.LeftTopPos.RowIndex - v.RowIndex;
        f = o.Bag.LeftTopPos.ColIndex - v.ColIndex;
        B = r.MyLeftTopPos;
        c = r.MyRotation;
        u = this.Aay(e);
        D = [];
        D[0] = Object.assign(new DangoBrawlInterface_1.OpSnapshotItem,
        {
            Item: r,
            Pos: B,
            Rot: c
        });
        for (let r = 0; r < u.length; r++)
        {
            var d = u[r];
            D[r + 1] = Object.assign(new DangoBrawlInterface_1.OpSnapshotItem,
            {
                Item: d,
                Pos: d.MyLeftTopPos,
                Rot: d.MyRotation
            })
        }
        var w = BagSourceAdapter.abS.TakeSnapshot(D);
        l.RemoveItemData(e.SourceUid, !1);
        for (const A of u) l.RemoveItemData(A.MyUid, !1);
        if (r.MyLeftTopPos = o.Bag.LeftTopPos; r.MyRotation = o.Bag.Rotate, !l.AddItemData(r, !1)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[CommitToBagCore] 主体 uid=${e.SourceUid} AddItemData 失败被回退 target=[${o.Bag.LeftTopPos.RowIndex},${o.Bag.LeftTopPos.ColIndex}]r${o.Bag.Rotate} type=${r.MyTemplateType} cells=${BagSourceAdapter.yUS(l,o.Bag.LeftTopPos,r.MyPanelPosList)} → 全量回滚`), BagSourceAdapter.abS.RestoreSnapshot(w), !1;
        var p = [];
        m = i ? [] : void 0;
        for (let r = 0; r < u.length; r++)
        {
            var h = u[r],
                [S, C] = DangoBrawlUtil_1.DangoBrawlUtil.RotateFollower(h, B, e.ConfigId, c, o.Bag.Rotate, s, f);
            if (h.MyLeftTopPos = S; h.MyRotation = C, l.AddItemData(h, !1)) p.push(BagSourceAdapter.CUS(h.MyUid, S, C));
            else
            {
                if (!i) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[CommitToBagCore] follower uid=${h.MyUid} AddItemData 失败 new=[${S.RowIndex},${S.ColIndex}]r${C} cells=${BagSourceAdapter.yUS(l,S,h.MyPanelPosList)}，全量回滚`), BagSourceAdapter.abS.RestoreSnapshot(w), !1;
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[CommitToBagCore] follower uid=${h.MyUid} 落定失败入席 new=[${S.RowIndex},${S.ColIndex}]r${C} cells=` + BagSourceAdapter.yUS(l, S, h.MyPanelPosList));
                h.MyLeftTopPos = D[r + 1].Pos;
                this.SUS(h), m.push(BagSourceAdapter.pUS(h.MyUid)), n?.push(h)
            }
        }
        this.fUS(e);
        g = i && 0 < m.length ? BagSourceAdapter.MUS(m, t) : t;
        _ = await this.gQv(a, e.SourceUid, DangoBrawlDefine_1.EBagOpKind.BagToBag, o, [...p], g);
        return _ || (BagSourceAdapter.abS.RestoreToServerAnchor(BagSourceAdapter.EUS(e, u)), Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[CommitToBagCore] 主体 uid=${e.SourceUid} 本地已落定但服务端拒绝(RPC 失败)，已回滚至服务器锚点 target=[${o.Bag.LeftTopPos.RowIndex},${o.Bag.LeftTopPos.ColIndex}]r` + o.Bag.Rotate)), _
    }
    async cQv(r, e, o, a)
    {
        if (void 0 === e.Bench) return !1;
        var t = this.Pe.BagpackData;
        i = this.Pe.BenchData;
        n = this.Aay(r);
        l = DangoBrawlServerData_1.DangoBrawlBenchServerData.MakeData(o.MyUid, o.MyConfigId);
        v = (t.RemoveItemData(r.SourceUid), i.AddItemDataToMap(l, e.Bench.LguiPos, o.MyRotation), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BagToBench, r.SourceUid), []);
        for (const _ of n)
        {
            var g = DangoBrawlServerData_1.DangoBrawlBenchServerData.MakeData(_.MyUid, _.MyConfigId);
            g = (t.RemoveItemData(_.MyUid), i.AddItemDataToMap(g, void 0, _.MyRotation), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BagToBench, _.MyUid), Protocol_1.Aki.Protocol.Sev.create());
            g.gz0 = _.MyUid;
            g.nKn = Protocol_1.Aki.Protocol.Yz0.vz0, v.push(g)
        }
        l = await this.gQv(a, r.SourceUid, DangoBrawlDefine_1.EBagOpKind.BagToBench, e, [...v]);
        return l || (BagSourceAdapter.abS.RestoreToServerAnchor(BagSourceAdapter.EUS(r, n)), Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[BagSourceAdapter] Bag→Bench RPC 失败，已回滚至服务器锚点")), l
    }
    async dQv(r, e)
    {
        if (DangoBrawlUtil_1.DangoBrawlUtil.IsItemBlockSell(r.ConfigId)) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewCantSellText), !1;
        var o = this.Pe.BagpackData;
        a = this.Pe.BenchData;
        if (void 0 === o || void 0 === a) return !1;
        var t = this.Aay(r);
        if (!a.HasCapacityFor(t.length)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[BagSourceAdapter] Bag→Shop 取消：备战席容量不足以容纳 ${t.length} 个 followers`), !1;
        var i = BagSourceAdapter.m7?.GetBackpackView();
        if (0 < t.length)
        {
            i?.SetSellRaycastActive(!1);
            var n = await BagSourceAdapter.IUS();
            if (i?.SetSellRaycastActive(!0), !n) return !1
        }
        var l = [];
        for (let r = 0; r < t.length; r++) l[r] = t[r].MyUid;
        var n = void 0 !== i;
        v = 0 < DangoBrawlUtil_1.DangoBrawlUtil.GetSellPrice(r.ConfigId);
        g = i?.BeginSellCoinHold() ?? 0;
        if (!await e.RequestShopSell(r.SourceUid, !1, l, n)) return i?.CancelSell(g), Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[BagSourceAdapter] Bag → Shop 失败"), !1;
        for (const s of t)
        {
            var _ = DangoBrawlServerData_1.DangoBrawlBenchServerData.MakeData(s.MyUid, s.MyConfigId);
            o.RemoveItemData(s.MyUid), a.AddItemDataToMap(_)
        }
        for (const f of t) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BagToBench, f.MyUid);
        return await DangoBrawlUtil_1.DangoBrawlUtil.FinishSellAsync(r.SourceUid, g, DangoBrawlDefine_1.DangoBrawlConst.SellFlyDurationDrag, DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackShopSell, v), !0
    }
    Uay(r, e, o)
    {
        return this.TUS(r, e, o, !1, [])
    }
    ApplyLocalBagToBagBestEffort(r, e, o)
    {
        var a = this.Pe.BagpackData;
        t = a?.GetItem(r.SourceUid);
        return void 0 !== a && void 0 !== t && void 0 !== (r = this.TUS(r, e, t, !0; a = [])) ? [r, a] : void 0
    }
    TUS(e, o, r, a, t)
    {
        if (t = [], void 0 !== o.Bag)
        {
            var i = this.Pe.BagpackData;
            if (r.MyLeftTopPos.RowIndex === o.Bag.LeftTopPos.RowIndex && r.MyLeftTopPos.ColIndex === o.Bag.LeftTopPos.ColIndex && r.MyRotation === o.Bag.Rotate) return this.fUS(e), BagSourceAdapter.abS.TakeSnapshot([]);
            var n = DangoBrawlUtil_1.DangoBrawlUtil.GetRotatedLeftTopPos(r.MyLeftTopPos, r.MyRotation, o.Bag.Rotate, r.MyConfigId);
            l = o.Bag.LeftTopPos.RowIndex - n.RowIndex;
            v = o.Bag.LeftTopPos.ColIndex - n.ColIndex;
            g = r.MyLeftTopPos;
            _ = r.MyRotation;
            s = this.Aay(e);
            f = [];
            f[0] = Object.assign(new DangoBrawlInterface_1.OpSnapshotItem,
            {
                Item: r,
                Pos: g,
                Rot: _
            });
            for (let r = 0; r < s.length; r++)
            {
                var B = s[r];
                f[r + 1] = Object.assign(new DangoBrawlInterface_1.OpSnapshotItem,
                {
                    Item: B,
                    Pos: B.MyLeftTopPos,
                    Rot: B.MyRotation
                })
            }
            var c = BagSourceAdapter.abS.TakeSnapshot(f);
            i.RemoveItemData(e.SourceUid, !1);
            for (const w of s) i.RemoveItemData(w.MyUid, !1);
            if (r.MyLeftTopPos = o.Bag.LeftTopPos; r.MyRotation = o.Bag.Rotate, i.AddItemData(r, !1))
            {
                for (let r = 0; r < s.length; r++)
                {
                    var u = s[r],
                        [D, d] = DangoBrawlUtil_1.DangoBrawlUtil.RotateFollower(u, g, e.ConfigId, _, o.Bag.Rotate, l, v);
                    if (u.MyLeftTopPos = D; u.MyRotation = d, !i.AddItemData(u, !1))
                    {
                        if (!a) return void BagSourceAdapter.abS.RestoreSnapshot(c);
                        u.MyLeftTopPos = f[r + 1].Pos;
                        u.MyRotation = f[r + 1].Rot;
                        this.SUS(u), t.push(u.MyUid), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 109, `[ApplyLocalBagToBagCore] best-effort follower uid=${u.MyUid} 落地失败，移入备战席`)
                    }
                }
                return this.fUS(e), c
            }
            BagSourceAdapter.abS.RestoreSnapshot(c)
        }
    }
    xay(r, e, o)
    {
        if (void 0 !== e.Bench)
        {
            var a = this.Pe.BagpackData;
            t = this.Pe.BenchData;
            i = this.Aay(r);
            n = [];
            n[0] = Object.assign(new DangoBrawlInterface_1.OpSnapshotItem,
            {
                Item: o,
                Pos: o.MyLeftTopPos,
                Rot: o.MyRotation
            });
            for (let r = 0; r < i.length; r++)
            {
                var l = i[r];
                n[r + 1] = Object.assign(new DangoBrawlInterface_1.OpSnapshotItem,
                {
                    Item: l,
                    Pos: l.MyLeftTopPos,
                    Rot: l.MyRotation
                })
            }
            var v = BagSourceAdapter.abS.TakeSnapshot(n);
            g = DangoBrawlServerData_1.DangoBrawlBenchServerData.MakeData(o.MyUid, o.MyConfigId);
            a.RemoveItemData(r.SourceUid), t.AddItemDataToMap(g, e.Bench.LguiPos, o.MyRotation), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BagToBench, r.SourceUid);
            for (const s of i)
            {
                var _ = DangoBrawlServerData_1.DangoBrawlBenchServerData.MakeData(s.MyUid, s.MyConfigId);
                a.RemoveItemData(s.MyUid), t.AddItemDataToMap(_, void 0, s.MyRotation), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BagToBench, s.MyUid)
            }
            return v
        }
    }
    static async IUS()
    {
        const r = new CustomPromise_1.CustomPromise;
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(571);
        return e.FunctionMap.set(2, () =>
        {
            r.SetResult(!0)
        });
        e.DestroyFunction = () =>
        {
            r.SetResult(!1)
        }, ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(e), r.Promise
    }
    static EUS(r, e)
    {
        var o = [r.SourceUid];
        for (const a of e) o.push(a.MyUid);
        return o
    }
    static yUS(r, e, o)
    {
        var a = [];
        for (const l of o)
        {
            var t = new DangoBrawlInterface_1.PanelPos(e.RowIndex + l.RowIndex, e.ColIndex + l.ColIndex);
            i = r.GetBagIdAt(t);
            n = r.GetBagItemIdAt(t);
            i = i !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId ? "B=" + i : "B=无";
            n = n !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId ? "I=" + n : "I=空";
            a.push(`[${t.RowIndex},${t.ColIndex}]${i},` + n)
        }
        return a.join(" ")
    }
    fUS(r)
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BagToBag, r.SourceUid);
        for (const o of r.Followers)
        {
            var e = o.View.MyItemData?.MyUid;
            void 0 !== e && 0 < e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BagToBag, e)
        }
    }
    SUS(r)
    {
        var e;
        o = this.Pe.BenchData;
        void 0 !== o && (e = DangoBrawlServerData_1.DangoBrawlBenchServerData.MakeData(r.MyUid, r.MyConfigId), o.AddItemDataToMap(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BagToBench, r.MyUid))
    }
    static MUS(e, r)
    {
        if (0 === e.length) return r;
        var o = [];
        for (let r = 0; r < e.length; r++) o[r] = e[r];
        return o.push(...r ?? []), o
    }
    async gQv(r, e, o, a, t; i = void 0)
    {
        var n = Protocol_1.Aki.Protocol.Sev.create();
        switch (n.gz0 = e, o)
        {
            case DangoBrawlDefine_1.EBagOpKind.BagToBag:
                if (void 0 === a.Bag) return !1;
                var l = Protocol_1.Aki.Protocol.Mev.create();
                l.iPs = a.Bag.LeftTopPos.ColIndex;
                l.rPs = a.Bag.LeftTopPos.RowIndex;
                l.g8n = a.Bag.Rotate;
                n.nKn = Protocol_1.Aki.Protocol.Yz0.Proto_NormalChange;
                n.q6n = l;
                break;
            case DangoBrawlDefine_1.EBagOpKind.BagToBench:
                n.nKn = Protocol_1.Aki.Protocol.Yz0.vz0;
                break;
            default:
                return !1
        }
        e = [];
        return void 0 !== i && e.push(...i), e.push(n, ...t), r.RequestBagOperate(e)
    }
    Aay(r)
    {
        var e = this.Pe.BagpackData;
        if (void 0 === e) return [];
        var o = [];
        for (const t of r.Followers)
        {
            var a = t.View.MyItemData?.MyUid;
            void 0 === a || a <= 0 || void 0 !== (a = e.GetItem(a) ?? t.View.MyItemData) && o.push(a)
        }
        return o
    }
    lQv(r, e, o)
    {
        var a = this.Pe.BagpackData;
        if (void 0 !== a && void 0 !== BagSourceAdapter.m7)
        {
            var t = new Set;
            for (const v of r.MyPanelPosList) t.add(r.MyLeftTopPos.RowIndex + v.RowIndex + "," + (r.MyLeftTopPos.ColIndex + v.ColIndex));
            e = e.GetDraggableRootItem();
            if (e.IsValid())
            {
                var i, n;
                l = e.GetLGUISpaceAbsolutePosition();
                for (const g of a.GetItemList())
                    if (g.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item)
                    {
                        let r = !1;
                        for (const _ of g.MyPanelPosList)
                            if (t.has(g.MyLeftTopPos.RowIndex + _.RowIndex + "," + (g.MyLeftTopPos.ColIndex + _.ColIndex)))
                            {
                                r = !0;
                                break
                            } r && (n = (i = BagSourceAdapter.m7.GetView(g.MyUid))?.GetDraggableRootItem(), void 0 !== i) && void 0 !== n && n.IsValid() && (n = n.GetLGUISpaceAbsolutePosition(), o.push(Object.assign(new DangoBrawlInterface_1.DragPayloadFollower,
                        {
                            View: i,
                            OffsetToPrimary: new UE.Vector2D(n.X - l.X, n.Y - l.Y)
                        })))
                    }
            }
        }
    }
}
exports.BagSourceAdapter = BagSourceAdapter;
//# sourceMappingURL=BagSourceAdapter.js.map
