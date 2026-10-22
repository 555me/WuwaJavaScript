"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DeferredShopBuyParams = exports.ShopSourceAdapter = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
ProxyVisual_1 = require("../ProxyVisual");
class ShopSourceAdapter
{
    constructor(e, r, o)
    {
        this.Pe = void 0;
        this.nx = void 0;
        this.T7S = void 0;
        this.Pe = e;
        this.nx = r;
        this.T7S = o
    }
    get Kind()
    {
        return DangoBrawlDefine_1.EDragSourceKind.Shop
    }
    async Build(e)
    {
        var r = e.MyUid;
        e = e.MyConfigId;
        if (!(r <= 0 || e <= 0))
        {
            var o = DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateType(DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateId(e));
            a = this.nx.DragLayer;
            i = ModelManager_1.ModelManager.DangoBrawlModel.GetViewRegistry()?.GetProxyTemplate(o);
            if (void 0 !== a && a.IsValid() && void 0 !== i)
            {
                i = await ProxyVisual_1.ProxyVisual.CreateProxyVisualAsync(this.Pe, i, a, r, e, o);
                if (void 0 !== i) return i.DragAnchorOffset = this.T7S.DragAnchorOffset(o), new DangoBrawlInterface_1.BuildResult(i)
            }
        }
    }
    Cancel(e, r)
    {
        e.Destroy()
    }
    async Commit(e, r, o; a = void 0)
    {
        var i = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController;
        t = r.Kind === DangoBrawlDefine_1.EDragTargetKind.Bench;
        let l = void 0;
        if (r.Kind === DangoBrawlDefine_1.EDragTargetKind.Bag && void 0 !== r.Bag)(l = Protocol_1.Aki.Protocol.Mev.create()).iPs = r.Bag.LeftTopPos.ColIndex;
        l.rPs = r.Bag.LeftTopPos.RowIndex;
        l.g8n = r.Bag.Rotate;
        else if (!t) return e.Destroy(), !1;
        t && void 0 !== r.Bench?.LguiPos && void 0 !== (n = this.Pe.BackpackViewData) && (n.PendingBenchDropLguiPos = Object.assign(new DangoBrawlInterface_1.DragTargetBench,
        {
            LguiPos: r.Bench.LguiPos
        }));
        var n = ModelManager_1.ModelManager.DangoBrawlModel.GetViewRegistry();
        r = (n?.RegisterPendingProxy(e.SourceUid, e), a?.map(e => e.gz0) ?? []);
        a = await i.RequestShopBuy(e.SourceUid, e.ConfigId, t, l, r);
        return a || (n?.ConsumePendingProxy(e.SourceUid))?.Destroy(), a
    }
    ApplyLocal(e, r, o)
    {
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[ShopSourceAdapter] ApplyLocal 不支持：商店源应走 ImmediateCommitStrategy")
    }
    BuildServerOpInfo(e, r)
    {
        return []
    }
    SetupLocalDeferred(e, r)
    {
        var o;
        a = r.Kind === DangoBrawlDefine_1.EDragTargetKind.Bench;
        let i = void 0;
        if (r.Kind === DangoBrawlDefine_1.EDragTargetKind.Bag && void 0 !== r.Bag)(i = Protocol_1.Aki.Protocol.Mev.create()).iPs = r.Bag.LeftTopPos.ColIndex;
        i.rPs = r.Bag.LeftTopPos.RowIndex;
        i.g8n = r.Bag.Rotate;
        else if (!a) return void e.Destroy();
        return a && void 0 !== r.Bench?.LguiPos && void 0 !== (o = this.Pe.BackpackViewData) && (o.PendingBenchDropLguiPos = Object.assign(new DangoBrawlInterface_1.DragTargetBench,
        {
            LguiPos: r.Bench.LguiPos
        })), ModelManager_1.ModelManager.DangoBrawlModel.GetViewRegistry()?.RegisterPendingProxy(e.SourceUid, e), Object.assign(new DeferredShopBuyParams,
        {
            SlotUid: e.SourceUid,
            ConfigId: e.ConfigId,
            ToBench: a,
            BagSlot: i
        })
    }
}
exports.ShopSourceAdapter = ShopSourceAdapter;
class DeferredShopBuyParams
{
    constructor()
    {
        this.SlotUid = 0;
        this.ConfigId = 0;
        this.ToBench = !1;
        this.BagSlot = void 0
    }
}
exports.DeferredShopBuyParams = DeferredShopBuyParams;
//# sourceMappingURL=ShopSourceAdapter.js.map
