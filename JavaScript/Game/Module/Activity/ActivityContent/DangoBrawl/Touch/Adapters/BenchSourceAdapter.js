"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BenchSourceAdapter = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
ScrollingTipsController_1 = require("../../../../../ScrollingTips/ScrollingTipsController");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlServerData_1 = require("../../DangoBrawlServerData");
DangoBrawlBackpackItemData_1 = require("../../Datas/DangoBrawlBackpackItemData");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
RealVisual_1 = require("../RealVisual");
class BenchSourceAdapter
{
    constructor(e, r, a)
    {
        this.Pe = void 0;
        this.nx = void 0;
        this.T7S = void 0;
        this.Pe = e;
        this.nx = r;
        this.T7S = a
    }
    get Kind()
    {
        return DangoBrawlDefine_1.EDragSourceKind.Bench
    }
    static get U8S()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetRollbackController()
    }
    static get m7()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetViewRegistry()
    }
    async Build(e)
    {
        var e = e.MyUid;
        r = this.Pe.BenchData?.GetItem(e);
        if (void 0 === r) return Promise.resolve(void 0);
        var a = BenchSourceAdapter.m7?.GetView(e);
        if (void 0 === a) return Promise.resolve(void 0);
        var o = this.nx.DragLayer;
        t = a.GetDraggableRootItem();
        if (void 0 === o || !o.IsValid() || !t.IsValid()) return Promise.resolve(void 0);
        DangoBrawlUtil_1.DangoBrawlUtil.ReparentMoveKeepWorld(t, o);
        t = new RealVisual_1.RealVisual(DangoBrawlDefine_1.EDragSourceKind.Bench, e, r.MyConfigId, r.MyTemplateType, r.MyRotation, a, []);
        return t.DragAnchorOffset = this.T7S.DragAnchorOffset(r.MyTemplateType), Promise.resolve(new DangoBrawlInterface_1.BuildResult(t))
    }
    Cancel(e, r)
    {
        var a;
        e.DraggableItem.SetDraggableActive(!0), void 0 !== r && r.SourceKind === DangoBrawlDefine_1.EDragSourceKind.Bench && void 0 !== (a = this.Pe.BenchData?.GetItem(e.SourceUid)) && void 0 !== r.BenchPos && (r = r.BenchPos; a.MyDropLguiPos = new UE.Vector2D(r.X, r.Y)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BenchToBench, e.SourceUid)
    }
    async Commit(e, r, a; o = void 0)
    {
        var t = this.Pe.BagpackData;
        n = this.Pe.BenchData;
        if (void 0 === t || void 0 === n) return !1;
        var i = n.GetItem(e.SourceUid);
        if (void 0 === i) return !1;
        var l = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController;
        switch (r.Kind)
        {
            case DangoBrawlDefine_1.EDragTargetKind.Bench:
                return this.qly(e, r);
            case DangoBrawlDefine_1.EDragTargetKind.Bag:
                return this.XQv(l, e, r, i, o);
            case DangoBrawlDefine_1.EDragTargetKind.Shop:
                return BenchSourceAdapter.Oly(l, e);
            default:
                return !1
        }
    }
    qly(e, r)
    {
        return void 0 !== r.Bench && (this.Pe.BenchData.MoveItem(e.SourceUid, r.Bench.LguiPos, r.Bench.Rotate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BenchToBench, e.SourceUid), !0)
    }
    async XQv(e, r, a, o, t)
    {
        var n = this.Pe.BagpackData;
        i = this.Pe.BenchData;
        if (void 0 === a.Bag) return !1;
        if (e.IsBagOperatePending) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[协议闸门] 拦截落定 uid=${r.SourceUid} source=Bench target=Bag（上一发背包操作未回包）`), !1;
        var l = DangoBrawlServerData_1.DangoBrawlBackPackItemServerData.MakeData(o.MyUid, o.MyConfigId, a.Bag.LeftTopPos, a.Bag.Rotate);
        l = new DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData(l);
        _ = o.MyDropLguiPos;
        if (i.DelItemDataFromMap(r.SourceUid), !n.AddItemData(l)) return i.AddItemDataToMap(o.MyServerData, _), !1;
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BenchToBag, r.SourceUid);
        n = Protocol_1.Aki.Protocol.Sev.create();
        n.gz0 = r.SourceUid;
        l = Protocol_1.Aki.Protocol.Mev.create();
        l.iPs = a.Bag.LeftTopPos.ColIndex;
        l.rPs = a.Bag.LeftTopPos.RowIndex;
        l.g8n = a.Bag.Rotate;
        n.nKn = Protocol_1.Aki.Protocol.Yz0.Proto_BenchToNormal;
        n.q6n = l;
        i = [], void 0 !== t && i.push(...t), i.push(n);
        o = await e.RequestBagOperate(i);
        return o || (BenchSourceAdapter.U8S.RestoreToServerAnchor([r.SourceUid]), Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[BenchSourceAdapter] RPC 失败，已回滚至服务器锚点")), o
    }
    static async Oly(e, r)
    {
        var a, o, t, n;
        return DangoBrawlUtil_1.DangoBrawlUtil.IsItemBlockSell(r.ConfigId) ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewCantSellText), !1) : (o = void 0 !== (a = ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry()?.GetBackpackView()); t = 0 < DangoBrawlUtil_1.DangoBrawlUtil.GetSellPrice(r.ConfigId); n = a?.BeginSellCoinHold() ?? 0, await e.RequestShopSell(r.SourceUid, !0, void 0, o) ? (await DangoBrawlUtil_1.DangoBrawlUtil.FinishSellAsync(r.SourceUid, n, DangoBrawlDefine_1.DangoBrawlConst.SellFlyDurationDrag, DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackShopSell, t), !0) : (a?.CancelSell(n), !1))
    }
    ApplyLocal(e, r, a)
    {
        var o = this.Pe.BagpackData;
        t = this.Pe.BenchData;
        if (void 0 !== o && void 0 !== t)
        {
            var n = t.GetItem(e.SourceUid);
            if (void 0 !== n) switch (r.Kind)
            {
                case DangoBrawlDefine_1.EDragTargetKind.Bench:
                    return this.Fly(e, r);
                case DangoBrawlDefine_1.EDragTargetKind.Bag:
                    return this.Nly(e, r, n);
                default:
                    return
            }
        }
    }
    BuildServerOpInfo(e, r)
    {
        var a;
        return r.Kind !== DangoBrawlDefine_1.EDragTargetKind.Bag || void 0 === r.Bag ? [] : ((a = Protocol_1.Aki.Protocol.Sev.create()).gz0 = e.SourceUid, (e = Protocol_1.Aki.Protocol.Mev.create()).iPs = r.Bag.LeftTopPos.ColIndex; e.rPs = r.Bag.LeftTopPos.RowIndex; e.g8n = r.Bag.Rotate; a.nKn = Protocol_1.Aki.Protocol.Yz0.Proto_BenchToNormal; a.q6n = e, [a])
    }
    Fly(e, r)
    {
        if (void 0 !== r.Bench) return this.Pe.BenchData.MoveItem(e.SourceUid, r.Bench.LguiPos, r.Bench.Rotate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BenchToBench, e.SourceUid), BenchSourceAdapter.U8S.TakeSnapshot([])
    }
    Nly(e, r, a)
    {
        if (void 0 !== r.Bag)
        {
            var o = this.Pe.BagpackData;
            t = this.Pe.BenchData;
            n = a.MyDropLguiPos;
            r = DangoBrawlServerData_1.DangoBrawlBackPackItemServerData.MakeData(a.MyUid, a.MyConfigId, r.Bag.LeftTopPos, r.Bag.Rotate);
            r = new DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData(r);
            if (t.DelItemDataFromMap(e.SourceUid), o.AddItemData(r)) return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BenchToBag, e.SourceUid), BenchSourceAdapter.U8S.TakeSnapshot([Object.assign(new DangoBrawlInterface_1.OpSnapshotItem,
            {
                Item: r,
                RestoreTo: DangoBrawlDefine_1.ERestoreZone.Bench,
                BenchDropPos: n
            })]);
            t.AddItemDataToMap(a.MyServerData, n)
        }
    }
}
exports.BenchSourceAdapter = BenchSourceAdapter;
const UE = require("ue");
//# sourceMappingURL=BenchSourceAdapter.js.map
