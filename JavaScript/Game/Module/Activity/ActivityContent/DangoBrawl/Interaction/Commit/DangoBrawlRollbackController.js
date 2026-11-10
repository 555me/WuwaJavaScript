"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlRollbackController = exports.AnchorRestoreEntry = exports.RestoreReport = exports.EItemZone = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlServerData_1 = require("../../DangoBrawlServerData");
DangoBrawlBackpackItemData_1 = require("../../Datas/DangoBrawlBackpackItemData");
var EItemZone;
! function (e)
{
    e[e.None = 0] = "None";
    e[e.Bag = 1] = "Bag";
    e[e.Bench = 2] = "Bench"
}(EItemZone = exports.EItemZone || (exports.EItemZone = {}));
class RestoreReport
{
    constructor()
    {
        this.FailedUids = []
    }
    get HasFailure()
    {
        return 0 < this.FailedUids.length
    }
}
exports.RestoreReport = RestoreReport;
class AnchorRestoreEntry
{
    constructor()
    {
        this.Uid = 0;
        this.ConfigId = 0;
        this.BagItem = void 0;
        this.FromZone = void 0;
        this.Anchor = void 0
    }
}
exports.AnchorRestoreEntry = AnchorRestoreEntry;
class DangoBrawlRollbackController
{
    constructor(e)
    {
        this.Pe = void 0;
        this.q8S = new Map;
        this.Pe = e
    }
    Start()
    {
        this.RebuildFromServerData()
    }
    Stop()
    {}
    ResolveZone(e)
    {
        return void 0 !== this.Pe.BagpackData?.GetItem(e) ? EItemZone.Bag : void 0 !== this.Pe.BenchData?.GetItem(e) ? EItemZone.Bench : EItemZone.None
    }
    ResolveServerZone(e)
    {
        e = this.q8S.get(e);
        return void 0 === e ? EItemZone.None : e.SourceKind === DangoBrawlDefine_1.EDragSourceKind.Bench ? EItemZone.Bench : EItemZone.Bag
    }
    static DeriveOpKind(e, o)
    {
        return e === EItemZone.Bench && o === EItemZone.Bag ? DangoBrawlDefine_1.EBagOpKind.BenchToBag : e === EItemZone.Bag && o === EItemZone.Bag ? DangoBrawlDefine_1.EBagOpKind.BagToBag : e === EItemZone.Bag && o === EItemZone.Bench ? DangoBrawlDefine_1.EBagOpKind.BagToBench : e === EItemZone.Bench && o === EItemZone.Bench ? DangoBrawlDefine_1.EBagOpKind.BenchToBench : e === EItemZone.None && o === EItemZone.Bag ? DangoBrawlDefine_1.EBagOpKind.BenchToBag : e === EItemZone.None && o === EItemZone.Bench ? DangoBrawlDefine_1.EBagOpKind.BagToBench : DangoBrawlDefine_1.EBagOpKind.BagToBag
    }
    F8S(e, o, r)
    {
        this.q8S.set(e, Object.assign(new DangoBrawlInterface_1.ItemSucAnchor,
        {
            SourceKind: DangoBrawlDefine_1.EDragSourceKind.Bag,
            BagPos: [o, r]
        }))
    }
    N8S(e)
    {
        var o = this.Pe.BenchData?.GetItem(e);
        this.q8S.set(e, Object.assign(new DangoBrawlInterface_1.ItemSucAnchor,
        {
            SourceKind: DangoBrawlDefine_1.EDragSourceKind.Bench,
            BenchPos: o?.MyDropLguiPos
        }))
    }
    RebuildFromServerData()
    {
        this.q8S.clear();
        var e = this.Pe.BagpackData;
        o = this.Pe.BenchData;
        if (void 0 !== e)
            for (const r of e.GetItemList()) this.F8S(r.MyUid, r.MyLeftTopPos, r.MyRotation);
        if (void 0 !== o)
            for (const t of o.GetItemList()) this.N8S(t.MyUid);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 109, `[ServerAnchor] 全量重建锚点表：${this.q8S.size} 项`)
    }
    RestoreToServerAnchor(e)
    {
        var o = new RestoreReport;
        r = this.Pe.BagpackData;
        t = this.Pe.BenchData;
        if (void 0 !== r && void 0 !== t && 0 !== e.length)
        {
            var a, n, i;
            l = new Set;
            s = [];
            for (const _ of e) _ <= 0 || l.has(_) || (l.add(_); a = r.GetItem(_); n = t.GetItem(_), (n = a?.MyConfigId ?? n?.MyConfigId ?? 0) <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[ServerAnchor] uid=${_} 两区数据均无，跳过锚点还原`) : (i = this.q8S.get(_), s.push(Object.assign(new AnchorRestoreEntry,
            {
                Uid: _,
                ConfigId: n,
                BagItem: a,
                FromZone: this.ResolveZone(_),
                Anchor: i
            }))));
            if (0 !== s.length)
            {
                for (const f of s) t.DelItemDataFromMap(f.Uid), r.RemoveItemData(f.Uid, !1);
                let e = !1;
                for (const v of DangoBrawlRollbackController.V8S(s))
                {
                    if (void 0 !== v.Anchor?.BagPos)
                    {
                        var [g, D] = v.Anchor.BagPos;
                        c = v.BagItem ?? new DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData(DangoBrawlServerData_1.DangoBrawlBackPackItemServerData.MakeData(v.Uid, v.ConfigId, g, D));
                        if (c.MyLeftTopPos = g; c.MyRotation = D, r.AddItemData(c, !1)) continue;
                        o.FailedUids.push(v.Uid), Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[ServerAnchor] uid=${v.Uid} 锚点格被占（未确认乐观操作），降级入备战席 pos=[${g.RowIndex},${g.ColIndex}]`)
                    }
                    else
                    {
                        if (v.Anchor?.SourceKind === DangoBrawlDefine_1.EDragSourceKind.Bench)
                        {
                            t.AddItemDataToMap(DangoBrawlServerData_1.DangoBrawlBenchServerData.MakeData(v.Uid, v.ConfigId), v.Anchor.BenchPos);
                            continue
                        }
                        Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[ServerAnchor] uid=${v.Uid} 无服务器锚点（确认点覆盖有漏？），降级入备战席`)
                    }
                    t.AddItemDataToMap(DangoBrawlServerData_1.DangoBrawlBenchServerData.MakeData(v.Uid, v.ConfigId));
                    e = !0
                }
                for (const B of s) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlRollbackController.DeriveOpKind(B.FromZone; this.ResolveZone(B.Uid)), B.Uid);
                e && this.Audit("anchor-restore-degraded")
            }
        }
        return o
    }
    RestoreToServerAnchorWithVisualCancel(e, o)
    {
        this.RestoreToServerAnchor(e), o.Adapter.Cancel(o.Visual, o.LastSucAnchor), ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.ReleaseHoldingSourceView(o.SourceView)
    }
    static V8S(e)
    {
        var o = [];
        for (const r of e) ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigTypeById(r.ConfigId) === DangoBrawlDefine_1.EDangoBrawlItemType.Bag && o.push(r);
        for (const t of e) ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigTypeById(t.ConfigId) !== DangoBrawlDefine_1.EDangoBrawlItemType.Bag && o.push(t);
        return o
    }
    TakeSnapshot(e)
    {
        return Object.assign(new DangoBrawlInterface_1.OpSnapshot,
        {
            Items: e
        })
    }
    RestoreSnapshot(e)
    {
        var o = new RestoreReport;
        r = this.Pe.BagpackData;
        t = this.Pe.BenchData;
        if (void 0 !== r && void 0 !== t)
        {
            var a = DangoBrawlRollbackController.H8S(e.Items);
            n = [];
            for (let e = 0; e < a.length; e++)
            {
                var i, l;
                s = a[e];
                n[e] = EItemZone.None, void 0 === s.Item || (i = s.Item.MyUid) <= 0 || (n[e] = this.ResolveZone(i); s.RestoreTo === DangoBrawlDefine_1.ERestoreZone.Bench ? (r.RemoveItemData(i, !1), t.DelItemDataFromMap(i)) : (l = r.GetItem(i) ?? s.Item, t.DelItemDataFromMap(i), r.RemoveItemData(i, !1); l.MyLeftTopPos = s.Pos; l.MyRotation = s.Rot; s.Item = l))
            }
            for (const D of a) void 0 === D.Item || D.Item.MyUid <= 0 || (D.RestoreTo === DangoBrawlDefine_1.ERestoreZone.Bench ? DangoBrawlRollbackController.j8S(t, D) : DangoBrawlRollbackController.$8S(r, D, o));
            for (let e = 0; e < a.length; e++)
            {
                var g = a[e];
                void 0 === g.Item || g.Item.MyUid <= 0 || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlRollbackController.DeriveOpKind(n[e]; this.ResolveZone(g.Item.MyUid)), g.Item.MyUid)
            }
        }
        return o
    }
    RestoreWithVisualCancel(e, o)
    {
        for (const r of e) this.RestoreSnapshot(r);
        o.Adapter.Cancel(o.Visual, o.LastSucAnchor), ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.ReleaseHoldingSourceView(o.SourceView)
    }
    static $8S(e, o, r)
    {
        e.AddItemData(o.Item, !1) || (r.FailedUids.push(o.Item.MyUid), Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[RollbackController] uid=${o.Item.MyUid} 还原回背包失败（格子被占/越界），pos=[${o.Pos.RowIndex},${o.Pos.ColIndex}]`))
    }
    static j8S(e, o)
    {
        var r = DangoBrawlServerData_1.DangoBrawlBenchServerData.MakeData(o.Item.MyUid, o.Item.MyConfigId);
        e.AddItemDataToMap(r, o.BenchDropPos)
    }
    static H8S(e)
    {
        var o = [];
        for (const r of e) r.Item?.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag && o.push(r);
        for (const t of e) t.Item?.MyTemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag && o.push(t);
        return o
    }
    Audit(o)
    {
        var r = this.Pe.BagpackData;
        t = this.Pe.BenchData;
        if (void 0 !== r && void 0 !== t)
        {
            var a = ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController();
            n = ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry();
            i = n?.GetItemZone(DangoBrawlDefine_1.EDragTargetKind.Bag);
            l = n?.GetItemZone(DangoBrawlDefine_1.EDragTargetKind.Bench);
            if (void 0 === a || void 0 === i || void 0 === l) Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 109, `[RollbackController] 面板未在场，跳过对账（${o}）`);
            else
            {
                var s = new Set;
                n = a.FsmSourceUid;
                n = (void 0 !== n && s.add(n), a.DraggingUid);
                void 0 !== n && s.add(n);
                let e = 0;
                for (const g of r.GetItemList()) e += this.W8S(g.MyUid, g, EItemZone.Bag, i, l, s, o);
                for (const D of t.GetItemList()) e += this.W8S(D.MyUid, D, EItemZone.Bench, l, i, s, o);
                0 < (e = (e += this.K8S(EItemZone.Bag, i, s, o)) + this.K8S(EItemZone.Bench, l, s, o)) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[RollbackController] 对账修正 ${e} 处（${o}）`)
            }
        }
    }
    W8S(e, o, r, t, a, n, i)
    {
        return n.has(e) || t.TryRefreshPanel(e) ? 0 : (void 0 !== (n = a.DetachPanel(e)) ? (t.AcceptPanel(n, o, !1), Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[RollbackController] uid=${e} panel 区域错位，已迁回 ${r}（${i}）`)) : (t.FallbackAddItemPanel(e, !1), Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[RollbackController] uid=${e} panel 缺失，已按数据重建于 ${r}（${i}）`)), 1)
    }
    K8S(e, o, r, t)
    {
        var a = [];
        o.CollectPanelUids(a);
        let n = 0;
        for (const i of a) r.has(i) || this.ResolveZone(i) === EItemZone.None && (o.RemoveItemPanel(i), Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[RollbackController] uid=${i} 幽灵视图（两区数据均无），已从 ${e} 删除（${t}）`), n++);
        return n
    }
}
exports.DangoBrawlRollbackController = DangoBrawlRollbackController;
//# sourceMappingURL=DangoBrawlRollbackController.js.map
