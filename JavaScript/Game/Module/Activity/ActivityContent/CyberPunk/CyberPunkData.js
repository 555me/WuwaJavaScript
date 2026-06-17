"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CyberPunkTaskData = exports.CyberPunkData = void 0;
const EdgeRunnerTagAll_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerTagAll");
EdgeRunnerTrialByCyberPunkActivityId_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerTrialByCyberPunkActivityId");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine");
PublicUtil_1 = require("../../../../Common/PublicUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityData_1 = require("../../ActivityData");
CyberPunkDefine_1 = require("./CyberPunkDefine");
class CyberPunkData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.N3p = new Map;
        this.V3p = new Map;
        this.H3p = [];
        this.j3p = 0;
        this.$3p = [];
        this.D6p = new Set;
        this.P7p = new Set;
        this.q6c = new Map;
        this.x6p = new Map
    }
    PhraseEx(e)
    {

        e = e.Mqp;
        if (e)
        {

            this.H3p = [...e.Eqp ?? []];
            this.$3p = [...e.nAu ?? []];
            this.j3p = e.Iqp ?? 0;
            this.N3p.clear();
            this.x6p.clear();
            this.D6p.clear();
            this.P7p.clear();
            this.q6c.clear();
            for (const t of e.h5p) this.P7p.add(t);
            this.KKp(e);
            this.QKp(e);
            this.XKp(e);
            this.YKp(e);
            this.zKp(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCyberPunkUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCyberPunkTaskRefresh), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
        }
    }
    KKp(e)
    {

        for (const t of e.Tqp ?? []) this.N3p.set(t.y7n, t)
    }
    QKp(e)
    {

        for (const t of e.Eqp) this.D6p.add(t)
    }
    XKp(e)
    {

        for (const t of e.Tqp ?? []) void 0 !== t.y7n && this.x6p.set(t.y7n, t.Qxs ?? 0)
    }
    YKp(e)
    {

        for (const t of e.nAu ?? []) this.N_0(t)
    }
    zKp(e)
    {

        for (const t of e.h5p ?? []) this.P7p.add(t)
    }
    GetRewardScoreId()
    {

        return this.j3p
    }
    UpdateRewardScoreId(e)
    {

        e !== this.j3p && (this.j3p = e)
    }
    AddUnlockedFunctionId(e)
    {

        this.D6p.add(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCyberPunkUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    AddPreUnlockedQuestIds(e)
    {

        for (const t of e) this.P7p.add(t);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCyberPunkUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    IsFunctionUnlocked(e)
    {

        return this.D6p.has(e)
    }
    IsFunctionPreUnlocked(e)
    {

        return this.P7p.has(e)
    }
    GetUnlockedFunctionIds()
    {

        return Array.from(this.D6p)
    }
    GetPreUnlockedQuestIds()
    {

        return Array.from(this.P7p)
    }
    IsLordGymPassed(e)
    {

        return this.x6p.has(e)
    }
    GetLordGymPassTime(e)
    {

        return this.x6p.get(e) ?? 0
    }
    GetAllLordGymPassRecords()
    {

        return this.x6p
    }
    RefreshSingleTaskData(e)
    {

        this.N_0(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCyberPunkTaskRefresh), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    N_0(e)
    {

        let t = this.q6c.get(e.s5n);
        t || (t = new CyberPunkTaskData; this.q6c.set(e.s5n, t));
        var r = t.IsClaimed();
        t.Refresh(e), r && t.SetClaimed()
    }
    MarkTaskAsClaimed(e)
    {

        e = this.q6c.get(e);
        e && e.SetClaimed()
    }
    GetAllTaskData()
    {

        return Array.from(this.q6c.values())
    }
    GetTaskDataById(e)
    {

        return this.q6c.get(e)
    }
    GetFinishedTaskCount()
    {

        let e = 0;
        for (const t of this.q6c.values())(t.IsFinished() || t.IsClaimed()) && e++;
        return e
    }
    GetTotalTaskCount()
    {

        return this.q6c.size
    }
    GetClaimableTaskCount()
    {

        let e = 0;
        for (const t of this.q6c.values()) t.IsFinished() && e++;
        return e
    }
    HasClaimableTask()
    {

        return 0 < this.GetClaimableTaskCount()
    }
    GetClaimableTaskIds()
    {

        var e = [];
        for (const t of this.q6c.values()) t.IsFinished() && e.push(t.Id);
        return e
    }
    GetOverallProgressText()
    {

        return this.GetFinishedTaskCount() + "/" + this.GetTotalTaskCount()
    }
    IsAllCompleted()
    {

        return this.GetFinishedTaskCount() >= this.GetTotalTaskCount()
    }
    GetTaskProgress()
    {

        return [this.GetFinishedTaskCount();
this.GetTotalTaskCount()]
    }
    GetExDataRedPointShowState()
    {

        return !(!this.GetPreGuideQuestFinishState() || !this.HasClaimableTask()) || !!this.uJp() || this.GetCyberPunkTaskSliderData().Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish || this.ql0()
    }
    ql0()
    {

        return !!this.IsFunctionUnlocked(CyberPunkDefine_1.ADAMSMASHER_FUNCTION_ID) && !LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.CyberPunkBossEntranceFirstClicked, !1)
    }
    uJp()
    {

        var e = EdgeRunnerTrialByCyberPunkActivityId_1.configEdgeRunnerTrialByCyberPunkActivityId.GetConfigList(this.Id);
        if (e && 0 !== e.length)
            for (const r of e)
            {

                var t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(r.ActivityId);
                if (t && 1 === t.GetRewardStateByRoleId(r.Id)) return !0
            }
        return !1
    }
    GetRecommendTaskId()
    {

        var e = this.GetPreGuideQuestIds();
        return e && 0 < e.length ? e[0] : 0
    }
    IsRecommendTaskAccepted()
    {

        var e = this.GetRecommendTaskId();
        return !e || 1 <= ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e)
    }
    GetRecommendTaskDisplayName()
    {

        var e = this.GetRecommendTaskId();
        return e ? ModelManager_1.ModelManager.QuestNewModel.GetQuestName(e) || ((e = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(e)?.TidName) ? PublicUtil_1.PublicUtil.GetConfigTextByKey(e) ?? "" : "") : ""
    }
    GetCyberPunkTaskTabDataList()
    {

        var e = this.Id;
        t = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetAllEdgeRunnerRewardConfigList() ?? [];
        r = EdgeRunnerTagAll_1.configEdgeRunnerTagAll.GetConfigList() ?? [];
        s = new Map;
        for (const o of t) o.ActivityId !== e || o.TabId <= 0 || (s.get(o.TabId) ?? s.set(o.TabId, []).get(o.TabId)).push(o);
        var i = [];
        for (const h of [...r].sort((e, t) => e.Id - t.Id))
        {

            var n;
            a = s.get(h.Id);
            a && 0 < a.length && (n = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(h.TextKey) ?? "", i.push(
            {

                TabId: h.Id,
                TabName: n,
                RewardIds: a.map(e => e.Id)
            }))
        }
        return i
    }
    GetCyberPunkTaskListByTabId(t)
    {

        const r = this.Id;
        var e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetAllEdgeRunnerRewardConfigList() ?? [];
        s = this.GetAllTaskData();
        i = new Map;
        for (const h of s) i.set(h.Id, h);
        s = e.filter(e => e.ActivityId === r && e.TabId === t);
        const n = new Map;
        for (const u of s) n.set(u.Id, u.Sort ?? 0);
        var a = [];
        for (const c of s)
        {

            var o = i.get(c.Id);
            o ? a.push(o) : ((o = new CyberPunkTaskData).Id = c.Id; o.Current = 0; o.Target = 1; o.Status = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning, o.InitQuestName(), o.InitRewardList(), a.push(o))
        }
        return a.sort((e, t) => e.IsClaimed() !== t.IsClaimed() ? e.IsClaimed() ? 1 : -1 : e.IsFinished() !== t.IsFinished() ? e.IsFinished() ? -1 : 1 : (n.get(e.Id) ?? 0) - (n.get(t.Id) ?? 0))
    }
    HasCyberPunkTaskRedDot(r)
    {

        const s = this.Id;
        var e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetAllEdgeRunnerRewardConfigList() ?? [];
        const i = this.GetAllTaskData();
        return e.some(t =>
        {

            var e;
            return t.ActivityId === s && t.TabId === r && !!(e = i.find(e => e.Id === t.Id)) && e.IsFinished() && !e.IsClaimed()
        })
    }
    GetCyberPunkTaskSliderConfig()
    {

        return ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerScoreRewardConfigById(1)
    }
    GetCyberPunkTaskSliderData()
    {

        var e = this.GetCyberPunkTaskSliderConfig();
        t = (ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerConfigById(this.Id))?.ScoreItemId ?? 0;
        t = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t);
        e = {

            Id: e?.Id ?? 0,
            Target: e?.Score ?? 0,
            Current: t,
            Status: Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning
        };
        return e.Target <= t && (this.j3p >= e.Id && 0 < this.j3p ? e.Status = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken : e.Status = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish), e
    }
    GetAdamSmasherData(e)
    {

        return this.N3p.get(e)
    }
    UpdateAdamSmasherPassRecord(e)
    {

        this.N3p.set(e.y7n, e), void 0 !== e.y7n && void 0 !== e.Qxs && this.x6p.set(e.y7n, e.Qxs)
    }
    GetTrialRewardState(e)
    {

        return this.V3p.get(e) ?? 0
    }
    SetTrialRewardState(e, t)
    {

        this.V3p.set(e, t)
    }
    GetEdgeRunnerFunctionIds()
    {

        return this.H3p
    }
    GetConditionTasks()
    {

        return this.$3p
    }
    IsEntranceUnlockedByProtocol(e, t)
    {

        switch (e)
        {

            case 1:
            case 2:
            case 3:
                return this.IsFunctionUnlocked(t);
            case 4:
                return 0 < this.GetFinishedTaskCount();
            default:
                return !1
        }
    }
}
exports.CyberPunkData = CyberPunkData;
class CyberPunkTaskData
{

    constructor()
    {

        this.Id = 0;
        this.Current = 0;
        this.Target = 1;
        this.Status = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning;
        this.RewardList = [];
        this.QuestName = ""
    }
    Refresh(e)
    {

        this.Id = e.s5n;
        this.Current = e.lMs;
        this.Target = e.j6n;
        this.Status = e.H6n;
        this.InitRewardList();
        this.InitQuestName()
    }
    InitRewardList()
    {

        var e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerRewardConfigById(this.Id);
        e && 0 < e.DropId ? this.RewardList = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e.DropId) : this.RewardList = []
    }
    InitQuestName()
    {

        var e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerRewardConfigById(this.Id);
        this.QuestName = e?.Desc ?? ""
    }
    SetClaimed()
    {

        this.Status = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken
    }
    GetProgressText()
    {

        return this.Current + "/" + this.Target
    }
    IsFinished()
    {

        return this.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish
    }
    IsClaimed()
    {

        return this.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken
    }
    IsActive()
    {

        return this.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning
    }
}
exports.CyberPunkTaskData = CyberPunkTaskData;
//# sourceMappingURL=CyberPunkData.js.map
