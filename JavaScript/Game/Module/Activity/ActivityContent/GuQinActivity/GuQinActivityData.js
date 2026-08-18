"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuQinActivityTaskData = exports.GuQinActivityTabData = exports.GuQinActivityData = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityData_1 = require("../../ActivityData");
class GuQinActivityData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.z30 = new Map;
        this.q6c = new Map
    }
    PhraseEx(t)
    {
        t = t.OKv?.nAu;
        if (t)
            for (const i of t)
            {
                var e = ConfigManager_1.ConfigManager.GuQinActivityConfig.GetGuQinActivityTaskById(i.s5n);
                e && (this.OSy(i.s5n, e).TaskState = i.H6n)
            }
    }
    OSy(t, e)
    {
        var i = this.q6c.get(t);
        return i || ((i = new GuQinActivityTaskData).Id = t; i.ActivityId = this.Id; this.q6c.set(t, i); this.FSy(Math.floor(e.OpenDay / 2)).TaskList.push(i)), i
    }
    FSy(t)
    {
        let e = this.z30.get(t);
        return e || (e = new GuQinActivityTabData; this.z30.set(t, e)), e
    }
    GetExDataRedPointShowState()
    {
        return this.IsUnLock() ? this.HasRedDot() : this.GetPreOpenFirstCheckRedDotState()
    }
    GetButtonRedPointShowState()
    {
        return !this.IsUnLock() && this.GetPreOpenFirstCheckRedDotState()
    }
    RefreshActivityRedDotState()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    HasRedDot()
    {
        for (const t of this.z30.values())
            for (const e of t.TaskList)
                if (e.GetIsRedDot()) return !0;
        return !1
    }
    HasNewQuestRedDot()
    {
        for (const t of this.z30.values())
            for (const e of t.TaskList)
                if (e.GetIsUnlockRedDot()) return !0;
        return !1
    }
    RemoveNewQuestRedDot(t)
    {
        1 === ModelManager_1.ModelManager.ActivityModel?.GetActivityCacheData(this.Id, 1, 0, 0, t) && (ModelManager_1.ModelManager.ActivityModel?.SaveActivityData(this.Id, 0, 0, t, 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    GetPreOpenFirstCheckRedDotState()
    {
        var t = this.CanPreOpen();
        e = this.HasPreOpenCondition();
        return !(!t || !e) && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 0, 0, 0)
    }
    SaveFirstCheckRedDotState(t; e = 0)
    {
        return 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, t, e, 0) || (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, t, e, 0, 1); this.RefreshActivityRedDotState(), !1)
    }
    GetExDataFinishShowState()
    {
        if (!this.IsUnLock()) return !1;
        if (!this.GetPreGuideQuestFinishState()) return !1;
        for (const t of this.z30.values())
            for (const e of t.TaskList)
                if (!e.Rewarded) return !1;
        return !0
    }
    GetGuQinActivityParamConfig()
    {
        return ConfigManager_1.ConfigManager.GuQinActivityConfig.GetGuQinActivityParamById(this.Id)
    }
    GetRecommendQuestLinkId()
    {
        var t = this.GetGuQinActivityParamConfig();
        e = [t.RecommendQuestId, ...t.RecommendQuestLinkList];
        for (let t = e.length - 1; 0 <= t;
            --t)
        {
            var i = e[t];
            r = ModelManager_1.ModelManager.QuestNewModel.GetQuest(i);
            n = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i);
            n = 2 === n || 1 === n;
            if (r && r.CanShowInUiPanel() && n) return i
        }
    }
    IsRecommendQuestFinished()
    {
        var t = this.GetGuQinActivityParamConfig().RecommendQuestId;
        return 0 === t || ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(t)
    }
    GetProgress()
    {
        let t = 0;
        e = 0;
        for (const i of this.z30.values())
            for (const r of i.TaskList) 2 === r.GetStatus() && t++, e++;
        return {
            Current: t,
            Total: e
        }
    }
    GetTabDataMap()
    {
        return this.z30
    }
}
exports.GuQinActivityData = GuQinActivityData;
class GuQinActivityTabData
{
    constructor()
    {
        this.TaskList = []
    }
    GetStatus()
    {
        return 0 === this.TaskList[0].GetStatus() ? 0 : 2 === this.TaskList[this.TaskList.length - 1].GetStatus() ? 2 : 1
    }
    GetLockTip()
    {
        return this.TaskList[0].GetLockTip()
    }
    GetIsRedDot()
    {
        for (const t of this.TaskList)
            if (t.GetIsRedDot()) return !0;
        return !1
    }
}
exports.GuQinActivityTabData = GuQinActivityTabData;
class GuQinActivityTaskData
{
    constructor()
    {
        this.Id = 0;
        this.TaskState = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning;
        this.ActivityId = 0
    }
    get Rewarded()
    {
        return this.TaskState === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken
    }
    GetConfig()
    {
        return ConfigManager_1.ConfigManager.GuQinActivityConfig.GetGuQinActivityTaskById(this.Id)
    }
    GetIsRedDot()
    {
        return this.GetIsUnlockRedDot() || this.GetIsRewardRedDot()
    }
    GetIsUnlockRedDot()
    {
        var t = this.GetConfig().QuestId;
        return 2 === ModelManager_1.ModelManager.QuestNewModel?.GetQuestState(t) && 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.ActivityId, 1, 0, 0; this.Id)
    }
    GetIsRewardRedDot()
    {
        return 2 === this.GetStatus() && !this.Rewarded
    }
    GetLockTip()
    {
        return this.GetIsTimeUnlock() ? this.GetIsPreQuestUnlock() ? "" : MultiTextLang_1.configMultiTextLang.GetLocalTextNew("GuQinActivity_PreQuestUnfinishedTips") : ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.TNe(), MultiTextLang_1.configMultiTextLang.GetLocalTextNew("GuQinActivity_UnlockTimeTips"))
    }
    GetStatus()
    {
        return ModelManager_1.ModelManager.QuestNewModel.GetQuestState(this.GetConfig().QuestId) < 2 ? 0 : this.TaskState === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning ? 1 : 2
    }
    TNe()
    {
        var t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.ActivityId).BeginOpenTime;
        t = new Date(t * TimeUtil_1.TimeUtil.InverseMillisecond);
        t = (t.setHours(TimeUtil_1.TimeUtil.CrossDayHour), t.getTime() * TimeUtil_1.TimeUtil.Millisecond);
        return t + this.GetOpenDay() * TimeUtil_1.TimeUtil.OneDaySeconds
    }
    GetIsTimeUnlock()
    {
        var t = TimeUtil_1.TimeUtil.GetServerTime();
        return this.TNe() <= t
    }
    GetOpenDay()
    {
        return ConfigManager_1.ConfigManager.GuQinActivityConfig.GetGuQinActivityTaskById(this.Id).OpenDay
    }
    GetIsPreQuestUnlock()
    {
        var t = this.GetConfig().PreQuestId;
        return 0 === t || 3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t)
    }
}
exports.GuQinActivityTaskData = GuQinActivityTaskData;
//# sourceMappingURL=GuQinActivityData.js.map
