"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffModel = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder"),
    MapDefine_1 = require("../Map/MapDefine"),
    SheriffDefine_1 = require("./SheriffDefine");
class SheriffModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.ClueListMap = new Map, this.AnomalyInfoMap = new Map, this.CriminalInfoMap =
            new Map, this.GmAnomalyStateMap = new Map
    }
    GetActivityData() {
        return ActivityControllerHolder_1.ActivityControllerHolder.SheriffController.GetActivityData()
    }
    GetClueListByAnomalyId(e) {
        if (0 === this.ClueListMap.size)
            for (const r of ConfigManager_1.ConfigManager.SheriffConfig.GetAllClueConfig()) this.ClueListMap
                .has(r.SheriffAnomalyId) || this.ClueListMap.set(r.SheriffAnomalyId, []), this.ClueListMap.get(r
                    .SheriffAnomalyId)
                .push(r.Id);
        return this.ClueListMap.get(e) ?? []
    }
    GetAnomalyProgressPercent(e) {
        return this.GetAnomalyInfo(e)
            ?.Progress ?? 0
    }
    CheckGameplayActivated(e) {
        e = this.GetAnomalyInfo(e);
        return !!e && 1 < e.State
    }
    CheckInBehaviorTreeRange(e) {
        e = ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigById(e);
        return void 0 !== ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1
            .Aki.Protocol.hps.Proto_BtTypeLevelPlay, e.MainBTId)
    }
    GetCurrentBehaviorTreeNodeText(e) {
        e = ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigById(e), e = ModelManager_1.ModelManager
            .GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay,
                e.MainBTId);
        if (!e) return "";
        let r = "";
        for (const t of e.GetCurrentActiveChildQuestNodes()) StringUtils_1.StringUtils.IsBlank(t
            .MultiTrackText) || void 0 === t.TrackTextConfig || (r = t.TrackTextConfig);
        return r
    }
    CheckInReasoningNode(e) {
        var e = ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigById(e),
            r = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeByConfigId(Protocol_1.Aki
                .Protocol.hps.Proto_BtTypeLevelPlay, e.MainBTId);
        return void 0 !== r && (e = e.BTParamName, !!(r = r.GetTreeVarByKey(e))) && (r.rTs ?? !1)
    }
    get ShopId() {
        return 225
    }
    GetShopDataList(e) {
        return ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(this.ShopId, e)
    }
    GetShopGoodsPriceInfo() {
        var e = ModelManager_1.ModelManager.PayShopModel.GetPayShopInfoMoney(this.ShopId)[0] ?? 0;
        let r = 0,
            t = 0;
        for (const i of ModelManager_1.ModelManager.PayShopModel.GetPayShopTabIdList(this.ShopId, !1))
            for (const a of ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(this.ShopId, i, !1)) {
                var o, n = a.GetPriceData();
                n.CurrencyId === e && (o = a.GetGoodsData(), t += n.NowPrice * o.BuyLimit, r += n.NowPrice * o
                    .BoughtCount)
            }
        return {
            Spent: r,
            AllNum: t
        }
    }
    UpdateZoneInfo(e) {
        for (const r of e) this.UpdateAnomalyInfo(r.Ni0, r.Fi0), this.UpdateCriminalInfo(r.Vi0, r.Fi0)
    }
    UpdateAnomalyInfo(e, r) {
        for (const t of e) this.AnomalyInfoMap.has(t.qi0) || this.AnomalyInfoMap.set(t.qi0, new SheriffDefine_1
                .SheriffAnomalyInfo), this.AnomalyInfoMap.get(t.qi0)
            .UpdateByProto(t, r)
    }
    UpdateCriminalInfo(e, r) {
        for (const o of e) {
            this.CriminalInfoMap.has(o.ki0) || this.CriminalInfoMap.set(o.ki0, new SheriffDefine_1
                .SheriffCriminalInfo);
            var t = this.CriminalInfoMap.get(o.ki0);
            t.UpdateByProto(o, r), this.AnomalyInfoMap.get(t.AnomalyId)
                ?.CalAnomalyState()
        }
    }
    GetAnomalyInfo(e) {
        return this.AnomalyInfoMap.get(e)
    }
    GetCriminalInfo(e) {
        return this.CriminalInfoMap.get(e)
    }
    GetCriminalProgress() {
        let e = 0,
            r = 0;
        for (const o of this.CriminalInfoMap.values()) {
            var t = this.GetAnomalyInfo(o.AnomalyId);
            t && 0 !== t.MarkId && (r++, 2 === o.State) && e++
        }
        return {
            ArrestedCount: e,
            TotalCount: r
        }
    }
    GetCriminalList(r) {
        return Array.from(this.CriminalInfoMap.values())
            .filter(e => e.ZoneId === r && 0 !== this.GetAnomalyInfo(e.AnomalyId)
                ?.MarkId)
    }
    GetQuestState(e, r) {
        const t = [],
            o = [];
        return ConfigManager_1.ConfigManager.SheriffConfig?.GetQuestConfigByZoneId(e)
            ?.forEach(e => {
                e.QuestType === r && (o.push(e.QuestId), ModelManager_1.ModelManager.QuestNewModel
                    ?.CheckQuestFinished(e.QuestId) || t.push(e.QuestId))
            }), {
                UnFinishList: t,
                TotalList: o
            }
    }
    GetTodoCount() {
        let e = 0;
        for (const r of this.AnomalyInfoMap.values()) 5 !== r.State && 0 !== r.State && e++;
        return e
    }
    GetTargetAnomalyMarkId() {
        for (const r of this.AnomalyInfoMap.values())
            if (this.CheckInBehaviorTreeRange(r.AnomalyId) || ModelManager_1.ModelManager.MapModel
                ?.IsMarkTracking(r.MarkId)) return r.MarkId;
        let e = 0;
        for (const t of this.AnomalyInfoMap.values())
            if (0 !== t.MarkId && (0 === e && (e = t.MarkId), 5 !== t.State) && 0 !== t.State) return t.MarkId;
        return e
    }
    GetAnomalyCurrentPercent(e) {
        e = this.GetAnomalyInfo(e);
        return e ? e.Progress : 0
    }
    GetTargetMapMarkIdByQuestIds(e) {
        let r = 0;
        if (0 === e.length) return r;
        var t = ModelManager_1.ModelManager.WorldMapModel.GetPlayerPosition();
        t.DivisionEqual(1e3);
        let o = Number.MAX_VALUE;
        for (const a of e) {
            var n = ConfigManager_1.ConfigManager.SheriffConfig.GetQuestConfigByQuestId(a),
                n = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(n.MarkId);
            if (!ModelManager_1.ModelManager.QuestNewModel.IsTrackingQuest(a)) {
                r = n.MarkId;
                break
            }
            var i = ModelManager_1.ModelManager.WorldMapModel.GetEntityPosition(n.EntityConfigId, n.MapId),
                i = (i.DivisionEqual(1e3 * MapDefine_1.UNIT), Vector_1.Vector.DistSquared(t, i));
            i < o && (o = i, r = n.MarkId)
        }
        return 0 === r ? ConfigManager_1.ConfigManager.SheriffConfig.GetQuestConfigByQuestId(e[0])
            .MarkId : r
    }
}
exports.SheriffModel = SheriffModel;
//# sourceMappingURL=SheriffModel.js.map
