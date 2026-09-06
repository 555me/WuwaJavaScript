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
ScrollingTipsController_1 = require("../../../../../ScrollingTips/ScrollingTipsController");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlServerData_1 = require("../../DangoBrawlServerData");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
BatchedCommitStrategy_1 = require("../Commit/BatchedCommitStrategy");
ImmediateCommitStrategy_1 = require("../Commit/ImmediateCommitStrategy");
class NormalInteractionMode
{
    constructor(e)
    {
        this.Cay = void 0;
        this.PbS = !1;
        this.Cay = new ImmediateCommitStrategy_1.ImmediateCommitStrategy(e)
    }
    get Kind()
    {
        return 0
    }
    get IsActive()
    {
        return this.PbS
    }
    get CommitStrategy()
    {
        return this.Cay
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
        return this.PbS = !0
    }
    async TryExit()
    {
        return this.PbS = !1, Promise.resolve(!0)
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
        this.bbS = void 0;
        this.lhy = void 0;
        this.PbS = !1;
        this.Pe = e;
        this.lhy = t;
        this.bbS = new BatchedCommitStrategy_1.BatchedCommitStrategy(e)
    }
    get Kind()
    {
        return 1
    }
    get IsActive()
    {
        return this.PbS
    }
    get CommitStrategy()
    {
        return this.bbS
    }
    AllowInteract(e)
    {
        return !this.IsActive || this.Lay(e)
    }
    AllowBuyShopSlot()
    {
        return !1
    }
    Lay(e)
    {
        return ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigTypeById(e) === DangoBrawlDefine_1.EDangoBrawlItemType.Bag
    }
    TryEnter()
    {
        if (!this.IsActive)
        {
            if (this.lhy.IsBlocking()) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText("临时文本：请先处理选中道具"), !1;
            this.PbS = !0;
            this.bbS.Start(), ModelManager_1.ModelManager.DangoBrawlModel?.GetDataController()?.SetViewLayerMode(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged, !0)
        }
        return !0
    }
    async TryExit()
    {
        if (this.IsActive)
        {
            if (this.lhy.IsHolding()) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText("临时文本：有道具放不下"), !1;
            if (this.lhy.IsSticky()) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText("临时文本：请先放下吸附物品"), !1;
            var e = this.DbS([]);
            if (!this.bbS.IsEmpty() || 0 < e.length)
            {
                if (!await this.bbS.Flush(e)) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText("临时文本：退出失败，请重试"), !1;
                for (let e = 0; !this.bbS.IsEmpty(); e++)
                {
                    if (3 <= e)
                    {
                        Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[LayerInteractionMode] 退出补发超过 3 轮仍有新操作，剩余按服务器锚点回滚");
                        break
                    }
                    if (!await this.bbS.Flush()) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText("临时文本：退出失败，请重试"), !1
                }
            }
            this.PbS = !1, ModelManager_1.ModelManager.DangoBrawlModel?.GetDataController()?.SetViewLayerMode(!1);
            this.bbS.Stop(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged, !1)
        }
        return !0
    }
    Discard()
    {
        this.PbS && (this.PbS = !1, ModelManager_1.ModelManager.DangoBrawlModel?.GetDataController()?.SetViewLayerMode(!1); this.bbS.Stop(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged, !1))
    }
    EnqueueBagToBench(e)
    {
        this.bbS.EnqueueBagToBench(e)
    }
    DbS(e)
    {
        var t = this.Pe.BagpackData;
        r = this.Pe.BenchData;
        if (void 0 === t || void 0 === r) return [];
        const i = e;
        o = new Set;
        var n, a;
        s = e =>
        {
            o.has(e.MyUid) || (o.add(e.MyUid), i.push(e))
        };
        for (const c of t.GetItemList())
            if (c.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag)
            {
                var l = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(c.MyConfigId, c.MyRotation);
                l = t.GetOverlapItems(c.MyLeftTopPos, l, c.MyTemplateType, [c.MyUid]);
                if (void 0 === l || 0 < l.length)
                {
                    s(c);
                    for (const h of t.GetBagFollowerItems(c.MyUid)) s(h)
                }
            } for (const m of t.GetItemList()) m.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item && !o.has(m.MyUid) && (n = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(m.MyConfigId, m.MyRotation), void 0 === (a = t.GetOverlapItems(m.MyLeftTopPos, n, m.MyTemplateType, [m.MyUid])) || 0 < a.length || !t.AreAllCellsHaveBag(m.MyLeftTopPos, n)) && s(m);
        if (0 === i.length) return [];
        var g = [];
        for (const f of i)
        {
            this.bbS.DropPending(f.MyUid);
            var _ = DangoBrawlServerData_1.DangoBrawlBenchServerData.MakeData(f.MyUid, f.MyConfigId);
            _ = (t.RemoveItemData(f.MyUid), r.AddItemDataToMap(_), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BagToBench, f.MyUid), Protocol_1.Aki.Protocol.Sev.create());
            _.gz0 = f.MyUid;
            _.nKn = Protocol_1.Aki.Protocol.Yz0.vz0, g.push(_)
        }
        var e = i.filter(e => e.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag).length;
        u = i.filter(e => e.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item).length;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 109, `[LayerInteractionMode] 退出清理：${g.length} 个道具已移至备战席（其中 Bag=${e}，BagItem=${u}）`), [...g]
    }
}
exports.LayerInteractionMode = LayerInteractionMode;
//# sourceMappingURL=InteractionModes.js.map
