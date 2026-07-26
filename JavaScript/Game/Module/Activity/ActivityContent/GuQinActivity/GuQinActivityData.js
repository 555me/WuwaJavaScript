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
        this.z30 = new Map
    }
    PhraseEx(t)
    {
        t = t.OKv?.nAu;
        if (t)
        {
            this.z30.clear();
            for (const r of t)
            {
                var e = ConfigManager_1.ConfigManager.GuQinActivityConfig.GetGuQinActivityTaskById(r.s5n);
                if (e)
                {
                    var i = new GuQinActivityTaskData;
                    e = (i.Id = r.s5n; i.ActivityId = this.Id; i.Rewarded = r.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken, Math.floor(e.OpenDay / 2));
                    let t = this.z30.get(e);
                    t || (t = new GuQinActivityTabData; this.z30.set(e, t)), t.TaskList.push(i)
                }
            }
        }
    }
    GetExDataRedPointShowState()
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
        1 === ModelManager_1.ModelManager.ActivityModel?.GetActivityCacheData(this.Id, 1, t, 0, 0) && (ModelManager_1.ModelManager.ActivityModel?.SaveActivityData(this.Id, t, 0, 0, 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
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
        this.Rewarded = !1;
        this.ActivityId = 0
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
        return 2 === ModelManager_1.ModelManager.QuestNewModel?.GetQuestState(t) && 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.ActivityId, 1, t, 0, 0)
    }
    GetIsRewardRedDot()
    {
        return 2 === this.GetStatus() && !this.Rewarded
    }
    GetLockTip()
    {
        return this.GetIsTimeUnlock() ? this.GetIsPreQuestUnlock() ? "" : MultiTextLang_1.configMultiTextLang.GetLocalTextNew("PreQuestUnfinishedTips") : ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.TNe(), MultiTextLang_1.configMultiTextLang.GetLocalTextNew("GuQinActivity_UnlockTimeTips"))
    }
    GetStatus()
    {
        var t = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(this.GetConfig().QuestId);
        return t < 2 ? 0 : 2 === t ? 1 : 2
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
