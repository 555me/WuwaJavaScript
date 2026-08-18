"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityRealmBetweenData = exports.PHANTOM_ID_OFFSET = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityCommonDefine_1 = require("../../ActivityCommonDefine");
ActivityData_1 = require("../../ActivityData");
ActivityRealmBetweenDefine_1 = require("./ActivityRealmBetweenDefine");
exports.PHANTOM_ID_OFFSET = 6e6;
class ActivityRealmBetweenData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.TravelLevelData = new Map;
        this.TravelLevel = 0;
        this.tVl = 0;
        this.iVl = 0;
        this.rVl = 0;
        this.AreaDataMap = new Map;
        this.AreaTaskMap = new Map;
        this.TaskFinalRewardData = void 0;
        this.PhantomDataMap = new Map;
        this.MotorChallengeRewardDataMap = new Map;
        this.MotorChallengePlayDataMap = new Map;
        this.CheckMotorItemRedDot = t =>
        {
            for (const e of t)
                if (0 === this.MotorChallengeRewardDataMap.get(e).Status) return !0;
            return !1
        };
        this.CheckMotorItemFinished = t =>
        {
            for (const e of t)
                if (2 !== this.MotorChallengeRewardDataMap.get(e).Status) return !1;
            return !0
        }
    }
    OnInit(t)
    {
        this.oVl();
        this.nVl();
        this.aVl();
        this.DHm();
        t = t.NJp;
        t && (this.TravelLevel = t.VJp; this.tVl = t.VJp; this.rVl = this.GetCurrentExp(); this.iVl = this.GetExpItemCount())
    }
    PhraseEx(t)
    {
        t = t.NJp;
        t && this.RefreshRealmBetweenData(t)
    }
    RefreshRealmBetweenData(t)
    {
        this.TravelLevel = t.VJp;
        for (const e of t.CE_) this.UnlockAreaData(e);
        for (const r of t.E$s) this.RefreshTravelTaskData(r);
        this.TaskFinalRewardData.IsReceived = t.mE_;
        for (const i of t.dE_) this.UnlockPhantom(i);
        for (const s of t.gE_) this.RefreshMotorChallengePlayData(s);
        for (const a of this.MotorChallengePlayDataMap.keys()) this.RefreshMotorChallengeUnlockState(a)
    }
    GetExDataRedPointShowState()
    {
        return !!this.CanTravelLevelUp() || !!this.GetTaskRedDotState(!0) || !!this.GetAllMotorItemRedDot()
    }
    GetExDataFinishShowState()
    {
        if (!(this.MaxTravelLevel === this.TravelLevel)) return !1;
        if (this.TaskFinalRewardData && !this.TaskFinalRewardData.IsReceived) return !1;
        for (const t of this.AreaTaskMap.values())
            if (2 !== t.Status) return !1;
        for (const e of this.MotorChallengeRewardDataMap.values())
            if (2 !== e.Status) return !1;
        return !0
    }
    SaveFirstCheckRedDotState(t; e = 0)
    {
        return 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, t, e, 0) || (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, t, e, 0, 1); this.RefreshActivityRedDotState(), !1)
    }
    GetTypeProgress(t)
    {
        let [e, r] = [0, 1];
        switch (t)
        {
            case 1:
                e = this.GetFinishedAreaTaskCount();
                r = this.AreaTaskMap.size;
                break;
            case 3:
                for (const i of this.PhantomDataMap.values()) i && e++;
                r = this.PhantomDataMap.size;
                break;
            case 4:
                for (const s of this.MotorChallengeRewardDataMap.values()) 2 === s.Status && e++;
                r = this.MotorChallengeRewardDataMap.size
        }
        return [e, r]
    }
    GetTypeRedDotState(t)
    {
        switch (t)
        {
            case 1:
                return this.GetTaskRedDotState(!1);
            case 4:
                return this.GetAllMotorItemRedDot()
        }
        return !1
    }
    GetTypeNewState(t)
    {
        switch (t)
        {
            case 1:
                return this.GetAllAreaNewUnlockState();
            case 3:
                return this.GetAllPhantomNewUnlockState();
            case 4:
                return this.RefreshAndGetAllMotorItemNewUnlock()
        }
        return !1
    }
    RefreshActivityRedDotState()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    GetActivityConfig()
    {
        return ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetActivityConfig(this.Id)
    }
    lVl()
    {
        return (t, e) => t.Status === e.Status ? t.Id - e.Id : t.Status - e.Status
    }
    get LastTravelLevel()
    {
        var t = this.tVl;
        return this.tVl = this.TravelLevel, t
    }
    get LastCurrentExpCount()
    {
        var t = this.rVl;
        return this.rVl = this.GetCurrentExp(), t
    }
    get LastExpCount()
    {
        var t = this.iVl;
        return this.iVl = this.GetExpItemCount(), t
    }
    get MaxTravelLevel()
    {
        return this.GetActivityConfig().MaxLevel
    }
    oVl()
    {
        this.TravelLevelData.clear();
        let t = 0;
        for (const r of ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetAllLevelExpConfig(this.Id))
        {
            var e = {
                Id: r.Id,
                Level: r.Level,
                AccumulateExp: t,
                TargetExp: r.NeedExp
            };
            this.TravelLevelData.set(r.Level, e), t += r.NeedExp
        }
    }
    GetExpItemCount()
    {
        var t = this.GetActivityConfig().ExpItemId;
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t)
    }
    GetCurrentExp()
    {
        var t = this.GetExpItemCount();
        e = this.TravelLevelData.get(this.TravelLevel);
        return t - (e ? e.AccumulateExp : 0)
    }
    GetCurrentTargetExp()
    {
        var t = this.MaxTravelLevel === this.TravelLevel;
        e = this.TravelLevelData.get(this.TravelLevel);
        return t ? e.AccumulateExp : e.TargetExp
    }
    CanTravelLevelUp()
    {
        var t, e;
        return this.MaxTravelLevel !== this.TravelLevel && (t = this.GetExpItemCount(), !!(e = this.TravelLevelData.get(this.TravelLevel))) && e.AccumulateExp + e.TargetExp <= t
    }
    nVl()
    {
        this.AreaDataMap.clear();
        this.TaskFinalRewardData = new ActivityRealmBetweenDefine_1.FinalTravelTaskData;
        var t = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetAllRealmBetweenTaskConfig(this.Id);
        t = (this.TaskFinalRewardData.Target = t.length, ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetAllAreaConfig(this.Id));
        for (const r of t)
        {
            var e = new ActivityRealmBetweenDefine_1.RealmBetweenAreaData(r.Id);
            this.AreaDataMap.set(r.Id, e)
        }
    }
    UnlockAreaData(t)
    {
        t = this.AreaDataMap.get(t);
        t && (t.IsUnlock = !0)
    }
    OnNewAreaUnlocked(t)
    {
        this.UnlockAreaData(t), ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, 5, t, 0, 0)
    }
    GetAllAreaData()
    {
        return Array.from(this.AreaDataMap.values()).sort((t, e) =>
        {
            var r = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetAreaConfig(t.AreaId);
            i = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetAreaConfig(e.AreaId);
            return r.Sort === i.Sort ? t.AreaId - e.AreaId : r.Sort - i.Sort
        })
    }
    GetAllAreaNewUnlockState()
    {
        for (const t of this.AreaDataMap.keys())
            if (this.GetAreaNewUnlockState(t)) return !0;
        return !1
    }
    RefreshTravelTaskData(i)
    {
        let t = this.AreaTaskMap.get(i.s5n);
        var e;
        t || (t = new ActivityCommonDefine_1.ActivityTaskData; e = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetRealmBetweenTaskConfig(i.s5n); this.AreaDataMap.get(e.AreaId).TravelTaskIdSet.add(i.s5n); this.AreaTaskMap.set(i.s5n, t)), t.Refresh(i, (t, e, r) =>
        {
            t && 2 === r && this.TaskFinalRewardData.FinishedIdSet.add(i.s5n)
        })
    }
    SetTravelTaskDataDone(t)
    {
        this.AreaTaskMap.get(t).Status = 2;
        this.TaskFinalRewardData.FinishedIdSet.add(t)
    }
    IsAreaTaskFinish(t)
    {
        for (const e of this.AreaDataMap.get(t).TravelTaskIdSet)
            if (2 !== this.AreaTaskMap.get(e).Status) return !1;
        return !0
    }
    GetFinishedAreaTaskCount()
    {
        let t = 0;
        for (const e of this.AreaTaskMap.values()) 2 === e.Status && t++;
        return t
    }
    GetAreaTaskDataList(t)
    {
        var e = [];
        for (const i of this.AreaDataMap.get(t).TravelTaskIdSet)
        {
            var r = this.AreaTaskMap.get(i);
            e.push(r)
        }
        return e.sort(this.lVl()), e
    }
    GetAreaNewUnlockState(t)
    {
        var e = this.AreaDataMap.get(t).IsUnlock;
        r = 0 < this.AreaDataMap.get(t).TravelTaskIdSet.size;
        i = this.IsAreaTaskFinish(t);
        return !(!e || i || !r) && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 5, t, 0)
    }
    GetAreaRewardState(t)
    {
        t = this.AreaDataMap.get(t);
        if (t.IsUnlock)
            for (const e of t.TravelTaskIdSet)
                if (0 === this.AreaTaskMap.get(e).Status) return !0;
        return !1
    }
    GetTaskRedDotState(t = !1)
    {
        if (this.TaskFinalRewardData && this.TaskFinalRewardData.CanReceive()) return !0;
        for (const e of this.AreaDataMap.keys())
        {
            if (t && this.GetAreaNewUnlockState(e)) return !0;
            if (this.GetAreaRewardState(e)) return !0
        }
        return !1
    }
    aVl()
    {
        this.PhantomDataMap.clear();
        for (const t of ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetAllPhantomConfig(this.Id)) this.PhantomDataMap.set(t.Id, !1)
    }
    UnlockPhantom(t)
    {
        this.PhantomDataMap.set(t, !0)
    }
    GetAllPhantomNewUnlockState()
    {
        for (var [t, e] of this.PhantomDataMap.entries())
            if (e && this.GetPhantomNewUnlockState(t)) return !0;
        return !1
    }
    GetPhantomNewUnlockState(t)
    {
        t -= exports.PHANTOM_ID_OFFSET;
        return 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 4, t, 0)
    }
    DHm()
    {
        this.MotorChallengeRewardDataMap.clear();
        let e = 0;
        for (const i of ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetAllMotorChallengeConfig())
        {
            var r = new ActivityCommonDefine_1.ActivityTaskData;
            r.Id = i.Id;
            r.Target = i.NeedScore;
            this.MotorChallengeRewardDataMap.set(i.Id, r);
            let t = this.MotorChallengePlayDataMap.get(i.LevelPlayId);
            t || ((t = new ActivityRealmBetweenDefine_1.MotorChallengePlayData).TabIndex = e; t.PlayId = i.LevelPlayId; t.NameTextId = i.Name; t.CheckRedDot = this.CheckMotorItemRedDot; t.CheckFinished = this.CheckMotorItemFinished; t.JumpId = i.JumpId; t.ClassId = i.ClassificationId; this.MotorChallengePlayDataMap.set(i.LevelPlayId, t), e++), t.RewardIds.push(i.Id)
        }
    }
    RefreshMotorChallengePlayData(t)
    {
        var e = this.MotorChallengePlayDataMap.get(t.Djm);
        if (e)
        {
            e.IsUnlock = !0;
            e.HighestPoint = t.vE_;
            for (const i of e.RewardIds)
            {
                var r = this.MotorChallengeRewardDataMap.get(i);
                r.Current = e.HighestPoint, t.yE_.includes(i) ? r.Status = 2 : r.Current >= r.Target ? r.Status = 0 : r.Status = 1
            }
        }
    }
    SetMotorChallengeRewardDone(t)
    {
        this.MotorChallengeRewardDataMap.get(t).Status = 2
    }
    RefreshMotorChallengeUnlockState(t)
    {
        var e = this.MotorChallengePlayDataMap.get(t);
        r = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetMotorChallengeConfig(e.RewardIds[0]);
        e.IsNew = !1;
        this.TravelLevel < r.UnlockTravelLevel || (0 !== r.UnlockQuestId ? (r = ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(r.UnlockQuestId); e.IsUnlock = r) : e.IsUnlock = !0; e.IsNew = this.GetMotorItemNewUnlockState(t))
    }
    GetMotorPlayLockTips(t)
    {
        t = this.MotorChallengePlayDataMap.get(t);
        return ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetMotorChallengeConfig(t.RewardIds[0]).LockTips
    }
    GetAllMotorTabData()
    {
        return Array.from(this.MotorChallengePlayDataMap.values())
    }
    GetMotorItemDataList(t)
    {
        var e = [];
        for (const i of t)
        {
            var r = this.MotorChallengeRewardDataMap.get(i);
            e.push(r)
        }
        return e.sort(this.lVl()), e
    }
    GetAllMotorItemRedDot()
    {
        for (const t of this.MotorChallengeRewardDataMap.values())
            if (0 === t.Status) return !0;
        return !1
    }
    RefreshAndGetAllMotorItemNewUnlock()
    {
        let t = !1;
        for (const e of this.MotorChallengePlayDataMap.keys()) this.RefreshMotorChallengeUnlockState(e), !t && this.GetMotorItemNewUnlockState(e) && (t = !0);
        return t
    }
    GetMotorItemNewUnlockState(t)
    {
        t = this.MotorChallengePlayDataMap.get(t);
        return !(!t.IsUnlock || 0 !== ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 7, t.TabIndex, 0))
    }
}
exports.ActivityRealmBetweenData = ActivityRealmBetweenData;
//# sourceMappingURL=ActivityRealmBetweenData.js.map
