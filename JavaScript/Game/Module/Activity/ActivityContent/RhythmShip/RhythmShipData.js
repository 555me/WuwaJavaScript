"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData");
class RhythmShipData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.CurrentRole = 0, this.RoleUnlockList = [], this.TaskInfoMap = new Map, this.LimitTaskInfoMap = new Map, this.SubLevelInfoMap = new Map, this.PlanetOpenTime = new Map, this.RedDotInfo = void 0, this.FriendLevelRatingInfoList = void 0, this.SelfLevelRatingInfoList = void 0, this.TaskTabList = []
    }
    PhraseEx(t) {
        var o = t.rzg,
            o = (this.CurrentRole = o?.ozg ?? 0, t.rzg?.lzg ?? []);
        for (const i of o) this.AZg(i);
        var o = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetIdListByType(1, this.Id),
            r = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetIdListByType(3, this.Id);
        for (const a of [...o, ...r])
            for (const n of ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelIdListByPlanet(a)) {
                var e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelIdByLevelId(n) ?? [];
                ModelManager_1.ModelManager.RhythmShipModel.LevelSubLevelInfoMap.set(n, e)
            }
        for (const s of t.rzg?.azg ?? []) {
            if (s.clu === Protocol_1.Aki.Protocol.wzg.Proto_Resident)
                for (const h of s.vlu) this.TaskInfoMap.set(h.s5n, h);
            if (s.clu === Protocol_1.Aki.Protocol.wzg.Proto_Limit)
                for (const f of s.vlu) this.LimitTaskInfoMap.set(f.s5n, f)
        }
        this.RoleUnlockList = t.rzg?.gxf ?? [], this.RedDotInfo = t.rzg?.qKc ?? new Protocol_1.Aki.Protocol.Izg, this.YfC()
    }
    AZg(t) {
        for (const o of t.uzg)
            for (const r of o.czg) this.SubLevelInfoMap.set(r.dPf, r);
        this.PlanetOpenTime.set(t._zg, MathUtils_1.MathUtils.LongToNumber(t.pDs))
    }
    YfC() {
        this.TaskTabList = [];
        for (const o of ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipTaskIdByTypeAndActivityId(Protocol_1.Aki.Protocol.wzg.Proto_Resident, ModelManager_1.ModelManager.RhythmShipModel.ActivityId)) {
            var t = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipTaskById(o)?.TaskTab;
            t && !this.TaskTabList.includes(t) && this.TaskTabList.push(t)
        }
    }
    GetCanTaskGetReward(t) {
        var o;
        for ([, o] of t === Protocol_1.Aki.Protocol.wzg.Proto_Resident ? this.TaskInfoMap : this.LimitTaskInfoMap)
            if (o.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish) return !0;
        return !1
    }
    GetGotoRhythmShipBtnRedDotActive() {
        var t, o;
        if (this.IsUnLock())
            for ([t, o] of ModelManager_1.ModelManager.RhythmShipModel.LevelSubLevelInfoMap) {
                var r = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(t),
                    r = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetById(r.Planet);
                if (2 !== r.Type)
                    for (const e of o)
                        if (ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelRedDotActive(e)) return !0
            }
        return !1
    }
    GetExDataRedPointShowState() {
        return this.GetGotoRhythmShipBtnRedDotActive() || this.GetCanTaskGetReward(Protocol_1.Aki.Protocol.wzg.Proto_Resident) || this.GetCanTaskGetReward(Protocol_1.Aki.Protocol.wzg.Proto_Limit)
    }
    GetRecommendQuestId() {
        var t = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipActivity(this.Id)?.RecommendQuestId;
        return t || 0
    }
    IsRecommendQuestFinish() {
        var t = this.GetRecommendQuestId();
        return !t || ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(t)
    }
    GetRecommendQuestIdTips() {
        return ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipActivity(this.Id)?.RecommendQuestTips ?? ""
    }
    GetExDataFinishShowState() {
        if (this.CheckIfInLimitTime())
            for (var [, t] of this.LimitTaskInfoMap)
                if (t.H6n !== Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken) return !1;
        for (var [, o] of this.TaskInfoMap)
            if (o.H6n !== Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken) return !1;
        return !0
    }
}
exports.RhythmShipData = RhythmShipData;
//# sourceMappingURL=RhythmShipData.js.map