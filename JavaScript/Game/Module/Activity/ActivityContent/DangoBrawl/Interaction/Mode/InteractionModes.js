"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LayerInteractionMode = exports.NormalInteractionMode = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlServerData_1 = require("../../DangoBrawlServerData");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
BatchedCommitStrategy_1 = require("../Commit/BatchedCommitStrategy");
ImmediateCommitStrategy_1 = require("../Commit/ImmediateCommitStrategy");
class NormalInteractionMode
{
    constructor(e)
    {
        this.Mly = void 0;
        this.niM = !1;
        this.Mly = new ImmediateCommitStrategy_1.ImmediateCommitStrategy(e)
    }
    get Kind()
    {
        return 0
    }
    get IsActive()
    {
        return this.niM
    }
    get CommitStrategy()
    {
        return this.Mly
    }
    AllowInteract(e)
    {
        return !0
    }
    AllowBuyShopSlot()
    {
        return !0
    }
    TryEnter()
    {
        return this.niM = !0
    }
    async TryExit()
    {
        return this.niM = !1, Promise.resolve(!0)
    }
    Discard()
    {}
    EnqueueBagToBench(e)
    {}
}
exports.NormalInteractionMode = NormalInteractionMode;
class LayerInteractionMode
{
    constructor(e, t, r)
    {
        this.Pe = void 0;
        this.siM = void 0;
        this._1y = void 0;
        this.niM = !1;
        this.Pe = e;
        this._1y = t;
        this.siM = new BatchedCommitStrategy_1.BatchedCommitStrategy(e)
    }
    get Kind()
    {
        return 1
    }
    get IsActive()
    {
        return this.niM
    }
    get CommitStrategy()
    {
        return this.siM
    }
    AllowInteract(e)
    {
        return !this.IsActive || this.Uly(e)
    }
    AllowBuyShopSlot()
    {
        return !1
    }
    Uly(e)
    {
        return ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigTypeById(e) === DangoBrawlDefine_1.EDangoBrawlItemType.Bag
    }
    TryEnter()
    {
        if (!this.IsActive)
        {
            if (this._1y.IsBlocking()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[LayerInteractionMode] TryEnter 拒绝：请先处理选中道具"), !1;
            if (ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.IsBagOperatePending) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[协议闸门] 拒绝进入分层：上一发背包操作未回包"), !1;
            this.niM = !0;
            this.siM.Start(), ModelManager_1.ModelManager.DangoBrawlModel?.GetDataController()?.SetViewLayerMode(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged, !0)
        }
        return !0
    }
    async TryExit()
    {
        if (this.IsActive)
        {
            if (this._1y.IsHolding()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[LayerInteractionMode] TryExit 拒绝：有道具放不下"), !1;
            if (this._1y.IsSticky()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[LayerInteractionMode] TryExit 拒绝：请先放下吸附物品"), !1;
            var e = this.aiM([]);
            if (!this.siM.IsEmpty() || 0 < e.length)
            {
                if (!await this.siM.Flush(e)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[LayerInteractionMode] TryExit 首次 Flush 失败：退出失败，请重试"), !1;
                for (let e = 0; !this.siM.IsEmpty(); e++)
                {
                    if (3 <= e)
                    {
                        Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[LayerInteractionMode] 退出补发超过 3 轮仍有新操作，剩余按服务器锚点回滚");
                        break
                    }
                    if (!await this.siM.Flush()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[LayerInteractionMode] TryExit 补发 Flush 失败：退出失败，请重试"), !1
                }
            }
            this.niM = !1, ModelManager_1.ModelManager.DangoBrawlModel?.GetDataController()?.SetViewLayerMode(!1);
            this.siM.Stop(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged, !1)
        }
        return !0
    }
    Discard()
    {
        this.niM && (this.niM = !1, ModelManager_1.ModelManager.DangoBrawlModel?.GetDataController()?.SetViewLayerMode(!1); this.siM.Stop(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged, !1))
    }
    EnqueueBagToBench(e)
    {
        this.siM.EnqueueBagToBench(e)
    }
    aiM(e)
    {
        var t = this.Pe.BagpackData;
        r = this.Pe.BenchData;
        if (void 0 === t || void 0 === r) return [];
        const o = e;
        i = new Set;
        var n, a;
        s = e =>
        {
            i.has(e.MyUid) || (i.add(e.MyUid), o.push(e))
        };
        for (const h of t.GetItemList())
            if (h.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag)
            {
                var g = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(h.MyConfigId, h.MyRotation);
                g = t.GetOverlapItems(h.MyLeftTopPos, g, h.MyTemplateType, [h.MyUid]);
                if (void 0 === g || 0 < g.length)
                {
                    s(h);
                    for (const c of t.GetBagFollowerItems(h.MyUid)) s(c)
                }
            } for (const D of t.GetItemList()) D.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item && !i.has(D.MyUid) && (n = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(D.MyConfigId, D.MyRotation), void 0 === (a = t.GetOverlapItems(D.MyLeftTopPos, n, D.MyTemplateType, [D.MyUid])) || 0 < a.length || !t.AreAllCellsHaveBag(D.MyLeftTopPos, n)) && s(D);
        if (0 === o.length) return [];
        var l = [];
        for (const f of o)
        {
            this.siM.DropPending(f.MyUid);
            var _ = DangoBrawlServerData_1.DangoBrawlBenchServerData.MakeData(f.MyUid, f.MyConfigId);
            _ = (t.RemoveItemData(f.MyUid), r.AddItemDataToMap(_), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BagToBench, f.MyUid), Protocol_1.Aki.Protocol.Sev.create());
            _.gz0 = f.MyUid;
            _.nKn = Protocol_1.Aki.Protocol.Yz0.vz0, l.push(_)
        }
        var e = o.filter(e => e.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag).length;
        u = o.filter(e => e.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item).length;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 109, `[LayerInteractionMode] 退出清理：${l.length} 个道具已移至备战席（其中 Bag=${e}，BagItem=${u}）`), [...l]
    }
}
exports.LayerInteractionMode = LayerInteractionMode;
//# sourceMappingURL=InteractionModes.js.map
