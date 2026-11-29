"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PendingOp = exports.BatchedCommitStrategy = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
BagSourceAdapter_1 = require("../../Touch/Adapters/BagSourceAdapter");
DangoBrawlPlaceUtil_1 = require("../../Util/DangoBrawlPlaceUtil");
DangoBrawlRollbackController_1 = require("./DangoBrawlRollbackController");
class BatchedCommitStrategy
{
    constructor(e)
    {
        this.Pe = void 0;
        this.x7o = !1;
        this.f6 = new Map;
        this.Pe = e
    }
    static get GtM()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetRollbackController()
    }
    IsEmpty()
    {
        return 0 === this.f6.size
    }
    Start()
    {
        this.x7o = !0;
        this.f6.clear()
    }
    Stop()
    {
        this.x7o && (this.OtM(void 0); this.x7o = !1)
    }
    async Commit(e, r, o, a)
    {
        if (void 0 === o) return Promise.resolve(DangoBrawlDefine_1.EPlaceResult.Reject);
        switch (o.Kind)
        {
            case DangoBrawlDefine_1.EDragTargetKind.Bench:
                return this.VQv(e, r, o, a);
            case DangoBrawlDefine_1.EDragTargetKind.Bag:
                return this.NQv(e, r, o, a);
            default:
                return Promise.resolve(DangoBrawlDefine_1.EPlaceResult.Reject)
        }
    }
    async VQv(e, r, o, a)
    {
        return r.Source === DangoBrawlDefine_1.EDragSourceKind.Bench ? await e.Commit(r, o, a) ? DangoBrawlDefine_1.EPlaceResult.Success : DangoBrawlDefine_1.EPlaceResult.Reject : void 0 === e.ApplyLocal(r, o, a) ? DangoBrawlDefine_1.EPlaceResult.Reject : (this.Ily(e, r, o), DangoBrawlDefine_1.EPlaceResult.Success)
    }
    async NQv(e, r, o, a)
    {
        var t = this.sXv(r, o);
        return t !== DangoBrawlDefine_1.EPlaceResult.Success ? Promise.resolve(t) : void 0 === e.ApplyLocal(r, o, a) ? Promise.resolve(DangoBrawlDefine_1.EPlaceResult.Reject) : (this.Ily(e, r, o), Promise.resolve(DangoBrawlDefine_1.EPlaceResult.Success))
    }
    async CommitBestEffort(e, r, o, a)
    {
        if (void 0 === o) return Promise.resolve(DangoBrawlDefine_1.EPlaceResult.Reject);
        switch (o.Kind)
        {
            case DangoBrawlDefine_1.EDragTargetKind.Bench:
                return this.VQv(e, r, o, a);
            case DangoBrawlDefine_1.EDragTargetKind.Bag:
                return this.qtM(e, r, o, a);
            default:
                return Promise.resolve(DangoBrawlDefine_1.EPlaceResult.Reject)
        }
    }
    async qtM(e, r, o, a)
    {
        var t = this.FtM(r, o);
        if (t !== DangoBrawlDefine_1.EPlaceResult.Success) return Promise.resolve(t);
        if (!(e instanceof BagSourceAdapter_1.BagSourceAdapter)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[CommitToBagBestEffort] adapter 不是 BagSourceAdapter，降级为常规落地");
        this.NQv(e, r, o, a);
        t = e.ApplyLocalBagToBagBestEffort(r, o, a);
        if (void 0 === t) return Promise.resolve(DangoBrawlDefine_1.EPlaceResult.Reject);
        var [, a] = t;
        for (const i of a) this.EnqueueBagToBench(i);
        return this.Ily(e, r, o), Promise.resolve(DangoBrawlDefine_1.EPlaceResult.Success)
    }
    async Flush(e = void 0)
    {
        var r = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController;
        o = e?.length ?? 0;
        if (0 === this.f6.size && 0 === o) return !0;
        var o = [...this.f6.values()];
        a = new Set;
        for (const i of o) a.add(i.SourceUid);
        this.f6.clear();
        var t = [];
        void 0 !== e && t.push(...e);
        for (const n of o)
            for (const l of n.BuildOp()) t.push(l);
        for (const s of t) a.add(s.gz0);
        return !!await r.RequestBagOperate([...t]) || (0 < a.size && BatchedCommitStrategy.GtM?.RestoreToServerAnchor([...a]), Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[Flush] RequestBagOperate 失败，涉事道具已还原至服务器锚点"), BatchedCommitStrategy.GtM?.Audit("flush-failed"), !1)
    }
    OtM(e)
    {
        var r = new Set(this.f6.keys());
        if (void 0 !== e)
            for (const o of e) r.add(o.gz0);
        0 < r.size && BatchedCommitStrategy.GtM?.RestoreToServerAnchor([...r]);
        this.f6.clear()
    }
    DropPending(e)
    {
        this.f6.delete(e)
    }
    EnqueueBagToBench(e)
    {
        this.NtM(e)
    }
    Ily(e, r, o)
    {
        this.NtM(r.SourceUid)
    }
    NtM(e)
    {
        this.f6.set(e, Object.assign(new PendingOp,
        {
            SourceUid: e,
            BuildOp: () => this.VtM(e)
        }))
    }
    VtM(e)
    {
        var r = BatchedCommitStrategy.GtM;
        o = r?.ResolveServerZone(e) ?? DangoBrawlRollbackController_1.EItemZone.None;
        switch (r?.ResolveZone(e) ?? DangoBrawlRollbackController_1.EItemZone.None)
        {
            case DangoBrawlRollbackController_1.EItemZone.Bag:
                var a, t;
                i = this.Pe.BagpackData?.GetItem(e);
                return void 0 === i ? [] : ((a = Protocol_1.Aki.Protocol.Sev.create()).gz0 = e; a.nKn = o === DangoBrawlRollbackController_1.EItemZone.Bench ? Protocol_1.Aki.Protocol.Yz0.Proto_BenchToNormal : Protocol_1.Aki.Protocol.Yz0.Proto_NormalChange, (t = Protocol_1.Aki.Protocol.Mev.create()).iPs = i.MyLeftTopPos.ColIndex; t.rPs = i.MyLeftTopPos.RowIndex; t.g8n = i.MyRotation; a.q6n = t, [a]);
            case DangoBrawlRollbackController_1.EItemZone.Bench:
                return o !== DangoBrawlRollbackController_1.EItemZone.Bag ? [] : ((i = Protocol_1.Aki.Protocol.Sev.create()).gz0 = e; i.nKn = Protocol_1.Aki.Protocol.Yz0.vz0, [i]);
            default:
                return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[BatchedCommit] uid=${e} 终态不在两区，跳过 op 构建（serverZone=${o}）`), []
        }
    }
    sXv(e, r)
    {
        var o = this.Pe.BagpackData;
        return void 0 === o || void 0 === r.Bag ? DangoBrawlDefine_1.EPlaceResult.Reject : DangoBrawlPlaceUtil_1.DangoBrawlPlaceUtil.EvaluatePrimaryMode(o, e, r.Bag.LeftTopPos, r.Bag.Rotate) === DangoBrawlPlaceUtil_1.EDangoBrawlPlaceMode.Direct ? DangoBrawlDefine_1.EPlaceResult.Success : DangoBrawlDefine_1.EPlaceResult.Holding
    }
    FtM(e, r)
    {
        var o = this.Pe.BagpackData;
        return void 0 === o || void 0 === r.Bag ? DangoBrawlDefine_1.EPlaceResult.Reject : DangoBrawlPlaceUtil_1.DangoBrawlPlaceUtil.EvaluatePrimaryMode(o, e, r.Bag.LeftTopPos, r.Bag.Rotate) !== DangoBrawlPlaceUtil_1.EDangoBrawlPlaceMode.Cannot ? DangoBrawlDefine_1.EPlaceResult.Success : DangoBrawlDefine_1.EPlaceResult.Holding
    }
}
exports.BatchedCommitStrategy = BatchedCommitStrategy;
class PendingOp
{
    constructor()
    {
        this.SourceUid = 0;
        this.BuildOp = void 0
    }
}
exports.PendingOp = PendingOp;
//# sourceMappingURL=BatchedCommitStrategy.js.map
