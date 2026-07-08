"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder");
LogicNodeBase_1 = require("../GeneralLogicTree/BehaviorNode/LogicNode/LogicNodeBase");
MapDefine_1 = require("../Map/MapDefine");
SheriffDefine_1 = require("./SheriffDefine");
class SheriffModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.ClueListMap = new Map;
        this.AnomalyInfoMap = new Map;
        this.CriminalInfoMap = new Map;
        this.ZoneItemCountMap = new Map;
        this.GmAnomalyStateMap = new Map;
        this.LastCacheAnomaly = 0;
        this.LastCacheClue = 0;
        this.pTv = !0
    }
    GetActivityData()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.SheriffController.GetActivityData()
    }
    GetClueListByAnomalyId(e)
    {
        if (0 === this.ClueListMap.size)
            for (const r of ConfigManager_1.ConfigManager.SheriffConfig.GetAllClueConfig()) this.ClueListMap.has(r.SheriffAnomalyId) || this.ClueListMap.set(r.SheriffAnomalyId, []);
        this.ClueListMap.get(r.SheriffAnomalyId).push(r.Id);
        return this.ClueListMap.get(e) ?? []
    }
    GetAnomalyProgressPercent(e)
    {
        return this.GetAnomalyInfo(e)?.Progress ?? 0
    }
    CheckGameplayActivated(e)
    {
        e = this.GetAnomalyInfo(e);
        return !!e && 1 < e.State
    }
    CheckInBehaviorTreeRange(e)
    {
        e = ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigById(e);
        return void 0 !== ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay, e.MainBTId)
    }
    IsBehaviorTreeTracking(e)
    {
        e = ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigById(e);
        return ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay, e.MainBTId)?.IsTracking() ?? !1
    }
    GetCurrentBehaviorTreeNodeText(e)
    {
        e = ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigById(e);
        e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay, e.MainBTId);
        if (!e) return "";
        let r = "";
        for (const t of e.GetCurrentActiveChildQuestNodes()) StringUtils_1.StringUtils.IsBlank(t.MultiTrackText) || void 0 === t.TrackTextConfig || (r = t.TrackTextConfig);
        return r
    }
    CheckInReasoningNode(e)
    {
        var e = ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigById(e);
        r = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay, e.MainBTId);
        return void 0 !== r && (e = e.BTParamName, !!(r = r.GetTreeVarByKey(e))) && (r.rTs ?? !1)
    }
    get ShopId()
    {
        return 225
    }
    GetShopDataList(e)
    {
        return ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(this.ShopId, e)
    }
    GetShopGoodsPriceInfo()
    {
        var e = ModelManager_1.ModelManager.PayShopModel.GetPayShopInfoMoney(this.ShopId)[0] ?? 0;
        r = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e);
        let t = 0;
        o = 0;
        for (const a of ModelManager_1.ModelManager.PayShopModel.GetPayShopTabIdList(this.ShopId, !1))
            for (const s of ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(this.ShopId, a, !1))
            {
                var n;
                i = s.GetPriceData();
                i.CurrencyId === e && (n = s.GetGoodsData(), o += i.NowPrice * n.BuyLimit, t += i.NowPrice * n.BoughtCount)
            }
        return {
            Spent: t,
            AllNum: o,
            Held: r
        }
    }
    GetShopItemCount()
    {
        let e = 0;
        for (const r of this.ZoneItemCountMap.values()) e += r;
        return e
    }
    GetShopCurrencyId()
    {
        return ModelManager_1.ModelManager.PayShopModel.GetPayShopInfoMoney(this.ShopId)[0] ?? 0
    }
    vTv()
    {
        var e = this.GetShopCurrencyId();
        r = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e);
        for (const o of ModelManager_1.ModelManager.PayShopModel.GetPayShopTabIdList(this.ShopId, !1))
            for (const n of ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(this.ShopId, o, !1))
                if (!n.IsLocked() && n.IfCanBuy() && !n.IsSoldOut() && n.CheckGoodIfShow())
                {
                    var t = n.GetPriceData();
                    if (t.CurrencyId === e && r >= t.NowPrice) return !0
                } return !1
    }
    CheckShopRedDot()
    {
        return !this.pTv && this.vTv()
    }
    ReArmShopRedDot()
    {
        UiManager_1.UiManager.IsViewOpen("SheriffShopView") || (this.pTv = !1; this.yTv())
    }
    ClearShopRedDot()
    {
        this.pTv = !0;
        this.yTv()
    }
    yTv()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.SheriffController?.ActivityId ?? 0;
        0 < e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSheriffShopRedDotRefresh)
    }
    CheckNeedOpenReportPop()
    {
        for (var [, e] of this.AnomalyInfoMap)
            if (e.NeedOpenReport)
            {
                e.NeedOpenReport = !1, ActivityControllerHolder_1.ActivityControllerHolder.SheriffController.OpenSheriffReportPop(e.CriminalId, !1);
                break
            }
    }
    UpdateZoneInfo(e)
    {
        for (const r of e) this.UpdateAnomalyInfo(r.Ni0, r.Fi0);
        this.UpdateCriminalInfo(r.Vi0, r.Fi0);
        this.ZoneItemCountMap.set(r.Fi0, MathUtils_1.MathUtils.LongToNumber(r.n9n))
    }
    UpdateZoneItemCount(e, r)
    {
        this.ZoneItemCountMap.set(e, r)
    }
    UpdateAnomalyInfo(r, t)
    {
        var o = r.length - 1;
        for (let e = 0; e < r.length; e++)
        {
            var n = r[e];
            i = (this.AnomalyInfoMap.has(n.qi0) || this.AnomalyInfoMap.set(n.qi0, new SheriffDefine_1.SheriffAnomalyInfo); this.AnomalyInfoMap.get(n.qi0));
            if (e === o)
            {
                var a = i.ClueIds;
                s = (this.LastCacheAnomaly = n.qi0, n.Gi0 ?? []);
                let e = 0;
                for (const f of s)
                    if (!a.includes(f))
                    {
                        e = f;
                        break
                    } this.LastCacheClue = e
            }
            i.UpdateByProto(n, t)
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Sheriff", 77, `UpdateAnomalyInfo LastCacheAnomaly=${this.LastCacheAnomaly} LastCacheClue=` + this.LastCacheClue)
    }
    UpdateCriminalInfo(e, r)
    {
        for (const o of e)
        {
            this.CriminalInfoMap.has(o.ki0) || this.CriminalInfoMap.set(o.ki0, new SheriffDefine_1.SheriffCriminalInfo);
            var t = this.CriminalInfoMap.get(o.ki0);
            t.UpdateByProto(o, r);
            this.AnomalyInfoMap.get(t.AnomalyId)?.CalAnomalyState()
        }
    }
    GetAnomalyInfo(e)
    {
        return this.AnomalyInfoMap.get(e)
    }
    GetCriminalInfo(e)
    {
        return this.CriminalInfoMap.get(e)
    }
    GetAnomalyProgress()
    {
        let e = 0;
        r = 0;
        for (const t of this.AnomalyInfoMap.values()) 0 !== t.MarkId && (r++; 4 === t.State) && e++;
        return {
            CompletedCount: e,
            TotalCount: r
        }
    }
    GetCriminalList(r)
    {
        return Array.from(this.CriminalInfoMap.values()).filter(e => e.ZoneId === r && 0 !== this.GetAnomalyInfo(e.AnomalyId)?.MarkId)
    }
    GetQuestState(e, r)
    {
        const t = [];
        o = [];
        return ConfigManager_1.ConfigManager.SheriffConfig?.GetQuestConfigByZoneId(e)?.forEach(e =>
        {
            e.QuestType === r && (o.push(e.QuestId), ModelManager_1.ModelManager.QuestNewModel?.CheckQuestFinished(e.QuestId) || t.push(e.QuestId))
        }),
        {
            UnFinishList: t,
            TotalList: o
        }
    }
    GetTodoCount()
    {
        let e = 0;
        for (const r of this.AnomalyInfoMap.values()) 0 !== r.MarkId && 4 !== r.State && 0 !== r.State && e++;
        return e
    }
    GetTargetAnomalyMarkId()
    {
        for (const r of this.AnomalyInfoMap.values())
            if (this.CheckInBehaviorTreeRange(r.AnomalyId) || ModelManager_1.ModelManager.MapModel?.IsMarkTracking(r.MarkId)) return r.MarkId;
        let e = 0;
        for (const t of this.AnomalyInfoMap.values())
            if (0 !== t.MarkId && (0 === e && (e = t.MarkId), 4 !== t.State) && 0 !== t.State) return t.MarkId;
        return e
    }
    GetAnomalyCurrentPercent(e)
    {
        e = this.GetAnomalyInfo(e);
        return e ? e.Progress : 0
    }
    GetTargetMapMarkIdByQuestIds(e)
    {
        let r = 0;
        if (0 === e.length) return r;
        var t = ModelManager_1.ModelManager.WorldMapModel.GetPlayerPosition();
        t.DivisionEqual(1e3);
        let o = Number.MAX_VALUE;
        for (const a of e)
        {
            var n = ConfigManager_1.ConfigManager.SheriffConfig.GetQuestConfigByQuestId(a);
            n = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(n.MarkId);
            if (ModelManager_1.ModelManager.QuestNewModel.IsTrackingQuest(a))
            {
                r = n.MarkId;
                break
            }
            var i = ModelManager_1.ModelManager.MapModel.GetMarkByQuestId(a);
            if (void 0 !== i?.MarkId && ModelManager_1.ModelManager.MapModel.GetCurTrackMark()?.MarkId === i.MarkId)
            {
                r = n.MarkId;
                break
            }
            i = ModelManager_1.ModelManager.WorldMapModel.GetEntityPosition(n.EntityConfigId, n.MapId);
            i = (i.DivisionEqual(1e3 * MapDefine_1.UNIT), Vector_1.Vector.DistSquared(t, i));
            i < o && (o = i; r = n.MarkId)
        }
        return 0 === r ? ConfigManager_1.ConfigManager.SheriffConfig.GetQuestConfigByQuestId(e[0]).MarkId : r
    }
    IsShortcutShowMainBoard(e)
    {
        if (e.GetCurrentNodeCustomTrackBoard()?.SheriffMainBoard) return !0;
        for (const r of e.GetCurrentActiveLogicNodes())
            if (r instanceof LogicNodeBase_1.LogicNodeBase)
                if (r.TrackCustomBoard?.SheriffMainBoard) return !0;
        return !1
    }
}
exports.SheriffModel = SheriffModel;
//# sourceMappingURL=SheriffModel.js.map
