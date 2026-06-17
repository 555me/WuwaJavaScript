"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityFishingData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    ActivityCommonDefine_1 = require("../../../ActivityCommonDefine"),
    ActivityData_1 = require("../../../ActivityData"),
    ActivityFishingDefine_1 = require("./ActivityFishingDefine");
class ActivityFishingData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.tcl = 0, this.icl = 0, this.ix_ = new Map, this.rx_ = new Map, this.lVl = (t,
            e) => {
            var i, r;
            return t.Status === e.Status ? (i = ConfigManager_1.ConfigManager.FishingConfig
                .GetFishingActivityLimitTask(t.Id), r = ConfigManager_1.ConfigManager.FishingConfig
                .GetFishingActivityLimitTask(e.Id), i.SortId === r.SortId ? t.Id - e.Id : i.SortId - r
                .SortId) : t.Status - e.Status
        }, this.ox_ = new Map, this.nx_ = 0, this.MilestoneRewardMaxCount = 0
    }
    OnInit(t) {
        this.sx_()
    }
    PhraseEx(t) {
        t = t.YS_;
        t && (this.tcl = MathUtils_1.MathUtils.LongToNumber(t._M_), this.icl = MathUtils_1.MathUtils
            .LongToNumber(t.cM_), this.RefreshLimitTimeTaskDataList(t.$M_, !1), this
            .MilestoneRewardItemAccumulate = t.QM_, this.RefreshMilestoneReward(t.WM_, !1))
    }
    GetActivityConfig() {
        return ConfigManager_1.ConfigManager.FishingConfig.GetFishingActivityConfig(this.Id)
    }
    GetExDataFinishShowState() {
        return !!ModelManager_1.ModelManager.FishingModel.IsAllHandBookRewardTaken()
    }
    GetExDataRedPointShowState() {
        return this.IsUnLock() ? !!this.GetTimeLimitRedDotState() || !!this.GetHandBookRedDotState() : this
            .GetPreOpenFirstCheckRedDotState()
    }
    GetButtonRedPointShowState() {
        return !this.IsUnLock() && this.GetPreOpenFirstCheckRedDotState()
    }
    GetExternalButtonRedPointState() {
        return this.GetButtonRedPointShowState()
    }
    RefreshActivityRedDotState() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    GetTimeLimitRedDotState() {
        return !!this.IsLimitTimeRewardOn() && (this.GetTimeLimitRewardRedDotState() || this
            .GetLimitTimeShopRedDotState())
    }
    GetTimeLimitRewardRedDotState() {
        var e = this.GetRewardTargetTabList();
        for (let t = 0; t < e.length; t++) {
            var i = t + 1;
            if (this.GetTimeLimitTasksRedDotStateByGroupId(i)) return !0
        }
        return 0 < this.GetAllAvailableGetMilestoneRewardIds()
            .length
    }
    GetHandBookRedDotState() {
        return ModelManager_1.ModelManager.FishingModel.GetHandBookRewardRedDotState()
    }
    GetLimitTimeShopRedDotState() {
        return ModelManager_1.ModelManager.PayShopModel.CheckShopItemCheckFlag(209)
    }
    GetPreOpenFirstCheckRedDotState() {
        var t = this.CanPreOpen(),
            e = this.HasPreOpenCondition();
        return !(!t || !e) && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0,
            0, 0, 0)
    }
    SaveFirstCheckRedDotState(t, e = 0) {
        return 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, t, e, 0) || (
            ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, t, e, 0, 1), this
            .RefreshActivityRedDotState(), !1)
    }
    GetRewardTargetTabList() {
        return ConfigManager_1.ConfigManager.FishingConfig.GetAllFishingActivityGroupConfig()
    }
    GetRewardTabList() {
        return ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList("FishingTimeLimitView")
    }
    IsLimitTimeRewardOn() {
        var t;
        return !!this.IsUnLock() && (t = TimeUtil_1.TimeUtil.GetServerTime()) >= this.tcl && t <= this.icl
    }
    GetLimitTimeEndTime() {
        return this.icl
    }
    RefreshLimitTimeTaskDataList(t, e) {
        for (const i of t) this.ax_(i);
        e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FishingTimeLimitRewardListRefresh)
    }
    ax_(e) {
        let i = this.ix_.get(e.s5n);
        if (!i) {
            i = new ActivityCommonDefine_1.ActivityTaskData;
            var r = ConfigManager_1.ConfigManager.FishingConfig.GetFishingActivityLimitTask(e.s5n);
            if (!r) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Fishing", 37,
                "[FishingActivity] 限时奖励无配置", ["TaskId", e.s5n]));
            let t = this.rx_.get(r.GroupId);
            t || (t = new Set, this.rx_.set(r.GroupId, t)), t.add(e.s5n), this.ix_.set(e.s5n, i)
        }
        i.Refresh(e)
    }
    SetTimeLimitTaskDone(t) {
        this.ix_.get(t)
            .Status = 2, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .FishingTimeLimitRewardProgressRefresh)
    }
    GetTimeLimitTasksByGroupId(t) {
        var e = [],
            t = this.rx_.get(t);
        if (!t) return e;
        for (const i of t.values()) e.push(this.ix_.get(i));
        return e.sort(this.lVl)
    }
    GetTimeLimitTasksRedDotStateByGroupId(t) {
        for (const e of this.GetTimeLimitTasksByGroupId(t))
            if (0 === e.Status) return !0;
        return !1
    }
    set MilestoneRewardItemAccumulate(t) {
        this.nx_ = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .FishingTimeLimitRewardProgressRefresh)
    }
    get MilestoneRewardItemAccumulate() {
        return this.nx_
    }
    get MilestoneRewardItemId() {
        return this.GetActivityConfig()
            .MilestonItemId
    }
    sx_() {
        this.ox_.clear();
        let t = -1;
        for (const i of ConfigManager_1.ConfigManager.FishingConfig.GetAllFishingActivityMilestone()) {
            var e = new ActivityFishingDefine_1.FishingRewardProgressData(i.Id, i.ItemNum);
            this.ox_.set(i.Id, e), t = Math.max(t, i.ItemNum)
        }
        this.MilestoneRewardMaxCount = t
    }
    RefreshMilestoneReward(t, e) {
        for (const a of Object.keys(t)) {
            var i = Number.parseInt(a),
                r = t[a],
                n = this.ox_.get(i);
            n ? n.State = r : Log_1.Log.CheckError() && Log_1.Log.Error("Fishing", 37,
                "[FishingActivity] 里程碑奖励无配置", ["Id", i])
        }
        e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FishingTimeLimitRewardProgressRefresh)
    }
    GetAllMilestoneReward() {
        return Array.from(this.ox_.values())
            .sort((t, e) => t.Id - e.Id)
    }
    GetAllAvailableGetMilestoneRewardIds() {
        var t, e, i = [];
        for ([t, e] of this.ox_.entries()) e.IsReceivable() && i.push(t);
        return i
    }
    GetShopDataList() {
        var t = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(209);
        return ModelManager_1.ModelManager.PayShopModel.ReadShopItemCheckFlag(209) && (EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.FishingTimeLimitShopRefresh), this.RefreshActivityRedDotState()),
            t
    }
    GetRecommendQuestLinkId() {
        var t = this.GetActivityConfig(),
            e = [t.RecommendQuestId, ...t.RecommendQuestLinkList];
        for (let t = e.length - 1; 0 <= t; --t) {
            var i = e[t],
                r = ModelManager_1.ModelManager.QuestNewModel.GetQuest(i),
                n = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i),
                n = 2 === n || 1 === n;
            if (r && r.CanShowInUiPanel() && n) return i
        }
    }
    IsRecommendQuestFinished() {
        var t = this.GetActivityConfig()
            .RecommendQuestId;
        return ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(t)
    }
}
exports.ActivityFishingData = ActivityFishingData;
//# sourceMappingURL=ActivityFishingData.js.map
