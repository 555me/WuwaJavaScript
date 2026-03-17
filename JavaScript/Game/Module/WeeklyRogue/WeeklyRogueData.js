"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueData = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ActivityData_1 = require("../Activity/ActivityData");
class WeeklyRogueData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.Score = 0, this.LastInstInfo = void 0, this.AwardsInfoList = void 0, this.CycleId = 0, this.WorldLevel = 0, this.FreeCount = 0, this.FreeCountMax = 0, this.HasNewSettle = !1
    }
    get NeedOpenActivityMainView() {
        var e = this.HasNewSettle && this.HasScoreRewardEnable();
        return this.HasNewSettle = !1, e
    }
    GetExDataRedPointShowState() {
        return this.HasScoreRewardEnable() || this.HasNewCycle()
    }
    GetRogueRedDotState() {
        return !!this.CheckIfInShowTime() && (this.HasScoreRewardEnable() || this.HasNewCycle())
    }
    SaveFirstCheckRedDotState() {
        return 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, this.CycleId, 0, 0) || (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, this.CycleId, 0, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyRogueRedDotInfoRefresh), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotAdventurePeriodicityTabUpdate), !1)
    }
    HasNewCycle() {
        return !!this.GetPreGuideQuestFinishState() && !this.IsScoreRewardAllReceive() && !ModelManager_1.ModelManager.ActivityModel?.GetActivityCacheData(this.Id, 0, this.CycleId, 0, 0)
    }
    HasScoreRewardEnable() {
        return this.AwardsInfoList?.some(e => e.zps === Protocol_1.Aki.Protocol.zps.CMs) ?? !1
    }
    IsScoreRewardAllDone() {
        return !this.AwardsInfoList || !this.AwardsInfoList.some(e => e.zps === Protocol_1.Aki.Protocol.zps.Z6n)
    }
    IsScoreRewardAllReceive() {
        return !this.AwardsInfoList || this.AwardsInfoList.every(e => e.zps === Protocol_1.Aki.Protocol.zps.ovs)
    }
    SetScoreRewardState(t, e) {
        var i = this.AwardsInfoList?.find(e => e.v9n === t);
        i && (i.zps = e)
    }
    GetScoreRewardStateById(t) {
        var e = this.AwardsInfoList?.find(e => e.v9n === t);
        return e?.zps === Protocol_1.Aki.Protocol.zps.ovs ? 2 : e?.zps === Protocol_1.Aki.Protocol.zps.Z6n ? 0 : 1
    }
    GetCycleConfig() {
        return ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeeklyCycleConfig(this.CycleId)
    }
    GetCycleRemainTime() {
        return this.EndShowTime - Time_1.Time.ServerTimeStamp / CommonDefine_1.MILLIONSECOND_PER_SECOND
    }
    GetCycleBlackFlowerCost() {
        if (0 < this.FreeCount) return 0;
        var e = this.GetCycleConfig();
        let i = 999,
            r = 0,
            t = (e.BlackFlowerCost.forEach((e, t) => {
                t < i && (i = t), t > r && (r = t)
            }), 0);
        return t = ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel < i ? e.BlackFlowerCost.get(i) ?? 0 : ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel > r ? e.BlackFlowerCost.get(r) ?? 0 : e.BlackFlowerCost.get(ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel) ?? 0
    }
    GetLvInfo() {
        var e = this.GetCycleConfig();
        let i = 999,
            r = 0,
            t = (e.Diff.forEach((e, t) => {
                t < i && (i = t), t > r && (r = t)
            }), 0);
        return t = ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel < i ? e.Diff.get(i) ?? 0 : ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel > r ? e.Diff.get(r) ?? 0 : e.Diff.get(ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel) ?? 0
    }
    GetScoreRate() {
        var e = this.GetCycleConfig();
        return Math.round(e.ScoreRate / 100)
    }
    GetCycleCountDownData() {
        let e = this.GetCycleRemainTime();
        var t = (e = e <= 1 ? 1 : e) >= CommonDefine_1.SECOND_PER_DAY ? 3 : e >= CommonDefine_1.SECOND_PER_HOUR ? 2 : 1,
            i = e >= CommonDefine_1.SECOND_PER_DAY ? 2 : e >= CommonDefine_1.SECOND_PER_HOUR ? 1 : 0;
        return TimeUtil_1.TimeUtil.GetCountDownDataFormat2(e, t, i)
    }
    OnQuestStateChange(e, t) {
        !this.LocalConfig.PreShowGuideQuest.includes(e) || t < Protocol_1.Aki.Protocol.hTs.a3_ || (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyRogueRedDotInfoRefresh))
    }
    PhraseEx(e) {
        var t = e.TN_;
        t ? (this.CheckIfInShowTime() && (ModelManager_1.ModelManager.WeeklyRogueModel.CurrentActivityId = e.s5n), e = this.CycleId, this.CycleId = t.bN_, e !== t.bN_ && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyRogueCycleRefresh), this.LastInstInfo = t.LN_, this.Score = t.SMs, this.AwardsInfoList = t.wN_, this.WorldLevel = t.cSs, this.FreeCount = Math.max(0, t.rAf - t.iAf), this.FreeCountMax = t.rAf, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyRogueRefreshScoreRedDot), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyRogueRedDotInfoRefresh), this.HasNewCycle() && ModelManager_1.ModelManager.AdventureGuideModel?.ReportPeriodicActivityRedAppear(29)) : Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 34, "WeeklyRogueData无周常数据")
    }
    GetExDataFinishShowState() {
        return !(!this.IsUnLock() || !this.GetPreGuideQuestFinishState() || !this.AwardsInfoList || this.AwardsInfoList.some(e => e.zps !== Protocol_1.Aki.Protocol.zps.ovs))
    }
}
exports.WeeklyRogueData = WeeklyRogueData;
//# sourceMappingURL=WeeklyRogueData.js.map