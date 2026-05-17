"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.Collaborative34TaskData = exports.Collaborative34Data = void 0;
const EdgeRunnerLordGymByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerLordGymByActivityId"),
    EdgeRunnerTagAll_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerTagAll"),
    EdgeRunnerTrialByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerTrialByActivityId"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData");
class Collaborative34Data extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.N3p = new Map, this.V3p = new Map, this.H3p = [], this.j3p = 0, this.$3p = [], this.D6p = new Set, this.P7p = new Set, this.q6c = new Map, this.x6p = new Map
    }
    PhraseEx(t) {
        t = t.Mqp;
        if (t) {
            this.H3p = [...t.Eqp ?? []], this.$3p = [...t.nAu ?? []], this.j3p = t.Iqp ?? 0, this.N3p.clear(), this.x6p.clear(), this.D6p.clear(), this.P7p.clear(), this.q6c.clear();
            for (const e of t.h5p) this.P7p.add(e);
            this.KKp(t), this.QKp(t), this.XKp(t), this.YKp(t), this.zKp(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCollaborative34Update), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
        }
    }
    KKp(t) {
        for (const e of t.Tqp ?? []) this.N3p.set(e.y7n, e)
    }
    QKp(t) {
        for (const e of t.Eqp) this.D6p.add(e)
    }
    XKp(t) {
        for (const e of t.Tqp ?? []) void 0 !== e.y7n && this.x6p.set(e.y7n, e.Qxs ?? 0)
    }
    YKp(t) {
        for (const e of t.nAu ?? []) this.RefreshSingleTaskData(e)
    }
    zKp(t) {
        for (const e of t.h5p ?? []) this.P7p.add(e)
    }
    GetRewardScoreId() {
        return this.j3p
    }
    UpdateRewardScoreId(t) {
        t !== this.j3p && (this.j3p = t)
    }
    AddUnlockedFunctionId(t) {
        this.D6p.add(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCollaborative34Update), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    AddPreUnlockedQuestIds(t) {
        for (const e of t) this.P7p.add(e);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCollaborative34Update), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    IsFunctionUnlocked(t) {
        return this.D6p.has(t)
    }
    IsFunctionPreUnlocked(t) {
        return this.P7p.has(t)
    }
    GetUnlockedFunctionIds() {
        return Array.from(this.D6p)
    }
    GetPreUnlockedQuestIds() {
        return Array.from(this.P7p)
    }
    IsLordGymPassed(t) {
        return this.x6p.has(t)
    }
    GetLordGymPassTime(t) {
        return this.x6p.get(t) ?? 0
    }
    GetAllLordGymPassRecords() {
        return this.x6p
    }
    RefreshSingleTaskData(t) {
        let e = this.q6c.get(t.s5n);
        e || (e = new Collaborative34TaskData, this.q6c.set(t.s5n, e));
        var r = e.IsClaimed();
        e.Refresh(t), r && e.SetClaimed(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCollaborative34TaskRefresh), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    MarkTaskAsClaimed(t) {
        t = this.q6c.get(t);
        t && t.SetClaimed()
    }
    GetAllTaskData() {
        return Array.from(this.q6c.values())
    }
    GetTaskDataById(t) {
        return this.q6c.get(t)
    }
    GetFinishedTaskCount() {
        let t = 0;
        for (const e of this.q6c.values())(e.IsFinished() || e.IsClaimed()) && t++;
        return t
    }
    GetTotalTaskCount() {
        return this.q6c.size
    }
    GetClaimableTaskCount() {
        let t = 0;
        for (const e of this.q6c.values()) e.IsFinished() && t++;
        return t
    }
    HasClaimableTask() {
        return 0 < this.GetClaimableTaskCount()
    }
    GetClaimableTaskIds() {
        var t = [];
        for (const e of this.q6c.values()) e.IsFinished() && t.push(e.Id);
        return t
    }
    GetOverallProgressText() {
        return this.GetFinishedTaskCount() + "/" + this.GetTotalTaskCount()
    }
    IsAllCompleted() {
        return this.GetFinishedTaskCount() >= this.GetTotalTaskCount()
    }
    GetTaskProgress() {
        return [this.GetFinishedTaskCount(), this.GetTotalTaskCount()]
    }
    GetExDataRedPointShowState() {
        return this.GetPreGuideQuestFinishState() && this.HasClaimableTask()
    }
    GetRecommendTaskId() {
        var t = this.GetPreGuideQuestIds();
        return t && 0 < t.length ? t[0] : 0
    }
    IsRecommendTaskAccepted() {
        var t = this.GetRecommendTaskId();
        return !t || 1 <= ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t)
    }
    GetRecommendTaskDisplayName() {
        var t = this.GetRecommendTaskId();
        return t ? ModelManager_1.ModelManager.QuestNewModel.GetQuestName(t) || ((t = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(t)?.TidName) ? PublicUtil_1.PublicUtil.GetConfigTextByKey(t) ?? "" : "") : ""
    }
    IsConditionGroupFinished() {
        var t = ConfigManager_1.ConfigManager.Collaborative34Config?.GetAllEdgeRunnerUnlockConfigList() ?? [];
        if (!t || 0 === t.length) return !1;
        for (const e of t)
            if (1 === e.ConditionGroup && !this.IsFunctionUnlocked(e.Id)) return !1;
        return !0
    }
    IsCharacterTrialAllCompleted() {
        var t = EdgeRunnerTrialByActivityId_1.configEdgeRunnerTrialByActivityId.GetConfigList(this.Id);
        if (!t || 0 === t.length) return !1;
        for (const e of t)
            if (!this.IsFunctionUnlocked(e.Id)) return !1;
        return !0
    }
    IsLordGymAllCompleted() {
        var t = EdgeRunnerLordGymByActivityId_1.configEdgeRunnerLordGymByActivityId.GetConfigList(this.Id);
        if (!t || 0 === t.length) return !1;
        for (const e of t)
            if (!this.IsLordGymPassed(e.Id)) return !1;
        return !0
    }
    GetExDataFinishShowState() {
        return !!(this.IsConditionGroupFinished() && this.IsCharacterTrialAllCompleted() && this.IsLordGymAllCompleted() && this.IsAllCompleted())
    }
    GetCyberPunkTaskTabDataList() {
        var t = this.Id,
            e = ConfigManager_1.ConfigManager.Collaborative34Config?.GetAllEdgeRunnerRewardConfigList() ?? [],
            r = EdgeRunnerTagAll_1.configEdgeRunnerTagAll.GetConfigList() ?? [],
            s = new Map;
        for (const o of e) o.ActivityId !== t || o.TabId <= 0 || (s.get(o.TabId) ?? s.set(o.TabId, []).get(o.TabId)).push(o);
        var i = [];
        for (const h of [...r].sort((t, e) => t.Id - e.Id)) {
            var n, a = s.get(h.Id);
            a && 0 < a.length && (n = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(h.TextKey) ?? "", i.push({
                TabId: h.Id,
                TabName: n,
                RewardIds: a.map(t => t.Id)
            }))
        }
        return i
    }
    GetCyberPunkTaskListByTabId(e) {
        const r = this.Id;
        var t = ConfigManager_1.ConfigManager.Collaborative34Config?.GetAllEdgeRunnerRewardConfigList() ?? [],
            s = this.GetAllTaskData(),
            i = new Map;
        for (const h of s) i.set(h.Id, h);
        s = t.filter(t => t.ActivityId === r && t.TabId === e);
        const n = new Map;
        for (const u of s) n.set(u.Id, u.Sort ?? 0);
        var a = [];
        for (const d of s) {
            var o = i.get(d.Id);
            o ? a.push(o) : ((o = new Collaborative34TaskData).Id = d.Id, o.Current = 0, o.Target = 1, o.Status = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning, o.InitQuestName(), o.InitRewardList(), a.push(o))
        }
        return a.sort((t, e) => t.IsClaimed() !== e.IsClaimed() ? t.IsClaimed() ? 1 : -1 : t.IsFinished() !== e.IsFinished() ? t.IsFinished() ? -1 : 1 : (n.get(t.Id) ?? 0) - (n.get(e.Id) ?? 0))
    }
    HasCyberPunkTaskRedDot(r) {
        const s = this.Id;
        var t = ConfigManager_1.ConfigManager.Collaborative34Config?.GetAllEdgeRunnerRewardConfigList() ?? [];
        const i = this.GetAllTaskData();
        return t.some(e => {
            var t;
            return e.ActivityId === s && e.TabId === r && !!(t = i.find(t => t.Id === e.Id)) && t.IsFinished() && !t.IsClaimed()
        })
    }
    GetCyberPunkTaskSliderConfig() {
        return ConfigManager_1.ConfigManager.Collaborative34Config?.GetEdgeRunnerScoreRewardConfigById(1)
    }
    GetCyberPunkTaskSliderData() {
        var t = this.GetCyberPunkTaskSliderConfig(),
            e = (ConfigManager_1.ConfigManager.Collaborative34Config?.GetEdgeRunnerConfigById(this.Id))?.ScoreItemId ?? 0,
            e = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e),
            t = {
                Id: t?.Id ?? 0,
                Target: t?.Score ?? 0,
                Current: e,
                Status: Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning
            };
        return t.Target <= e && (this.j3p >= t.Id && 0 < this.j3p ? t.Status = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken : t.Status = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish), t
    }
    GetAdamSmasherData(t) {
        return this.N3p.get(t)
    }
    UpdateAdamSmasherPassRecord(t) {
        this.N3p.set(t.y7n, t), void 0 !== t.y7n && void 0 !== t.Qxs && this.x6p.set(t.y7n, t.Qxs)
    }
    GetTrialRewardState(t) {
        return this.V3p.get(t) ?? 0
    }
    SetTrialRewardState(t, e) {
        this.V3p.set(t, e)
    }
    GetEdgeRunnerFunctionIds() {
        return this.H3p
    }
    GetConditionTasks() {
        return this.$3p
    }
    IsEntranceUnlockedByProtocol(t, e) {
        switch (t) {
            case 1:
            case 2:
            case 3:
                return this.IsFunctionUnlocked(e);
            case 4:
                return 0 < this.GetFinishedTaskCount();
            default:
                return !1
        }
    }
    IsConditionGroupCompletedByProtocol(t) {
        switch (t) {
            case 1:
                return this.IsConditionGroupFinished();
            case 2:
                return this.IsCharacterTrialAllCompleted();
            case 3:
                return this.IsLordGymAllCompleted();
            case 4:
                return this.IsAllCompleted();
            default:
                return !1
        }
    }
}
exports.Collaborative34Data = Collaborative34Data;
class Collaborative34TaskData {
    constructor() {
        this.Id = 0, this.Current = 0, this.Target = 1, this.Status = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning, this.RewardList = [], this.QuestName = ""
    }
    Refresh(t) {
        this.Id = t.s5n, this.Current = t.lMs, this.Target = t.j6n, this.Status = t.H6n, this.InitRewardList(), this.InitQuestName()
    }
    InitRewardList() {
        var t = ConfigManager_1.ConfigManager.Collaborative34Config?.GetEdgeRunnerRewardConfigById(this.Id);
        t && 0 < t.DropId ? this.RewardList = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t.DropId) : this.RewardList = []
    }
    InitQuestName() {
        var t = ConfigManager_1.ConfigManager.Collaborative34Config?.GetEdgeRunnerRewardConfigById(this.Id);
        this.QuestName = t?.Desc ?? ""
    }
    SetClaimed() {
        this.Status = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken
    }
    GetProgressText() {
        return this.Current + "/" + this.Target
    }
    IsFinished() {
        return this.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish
    }
    IsClaimed() {
        return this.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken
    }
    IsActive() {
        return this.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning
    }
}
exports.Collaborative34TaskData = Collaborative34TaskData;
//# sourceMappingURL=Collaborative34Data.js.map