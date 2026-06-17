"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRegressData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData"),
    RegressDefine_1 = require("./Base/RegressDefine"),
    ACTIVITY_REGRESS_REWARD_BTN_CLICK_KEY = 100;
class ActivityRegressData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.zl1 = void 0, this.tda = new Map, this.ida = new Map, this.yfa = 0, this
            .CurrentUseTrialRole = 0, this.DisposableReward = !1, this.Urg = 0, this.xrg = void 0, this.lp1 = [
                RegressDefine_1.ERegressQuestionnaireType.Type1, RegressDefine_1.ERegressQuestionnaireType.Type2
            ], this.Jl1 = new Map
    }
    get PrevBpExp() {
        return this.Urg
    }
    PhraseEx(e) {
        this.zl1 = e.Zh1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityRecall", 63,
                "回流活动-ActivityRegressData.PhraseEx()->", ["收到回流活动数据, data::", this.zl1]), this.zl1 ? (this.zl1
                .$ca || Log_1.Log.CheckWarn() && Log_1.Log.Warn("ActivityRecall", 63,
                    "回流活动-ActivityRegressData.PhraseEx()->", ["协议下发的回流活动数据没有签到数据, data:", this.zl1.$ca]), this
                .zl1.E$s || Log_1.Log.CheckWarn() && Log_1.Log.Warn("ActivityRecall", 63,
                    "回流活动-ActivityRegressData.PhraseEx()->", ["协议下发的回流活动数据没有任务数据, data:", this.zl1.E$s]), this
                .zl1.Hca || Log_1.Log.CheckWarn() && Log_1.Log.Warn("ActivityRecall", 63,
                    "回流活动-ActivityRegressData.PhraseEx()->", ["协议下发的回流活动数据没有已经领取的积分奖励, data:", this.zl1.Hca]),
                this.DisposableReward = this.zl1.bbf, this.CurrentUseTrialRole = this.zl1.sRf, this.jqf(this.zl1
                    .J6n), ModelManager_1.ModelManager.TrialRoleModel.SetCurUseTrialRole(this
                    .CurrentUseTrialRole, this.zl1.l_g), this.EndOpenTimeInternal = MathUtils_1.MathUtils
                .LongToNumber(this.zl1.dps), this.EndShowTimeInternal = this.EndOpenTimeInternal, 0 === this
                .EndOpenTimeInternal && this.ForceClose(), this.yfa = MathUtils_1.MathUtils.LongToNumber(this
                    .zl1.yDs), this.tda.clear(), this.zl1.E$s.forEach(e => {
                    this.tda.set(e.s5n, e)
                }), this.oda(), this.RefreshRegressTaskMapping(), this.RefreshPrevBpExp(), Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("ActivityRecall", 63, "回流活动-ActivityRegressData.PhraseEx()->",
                    ["开启状态, IsOpen:", this.IsActivityOpen()], ["leftTime, 剩余开启时间:", this
                        .GetActivityOpenTimeLeft()
                    ]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RecallActivityInfoUpdate),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot,
                    ModelManager_1.ModelManager.ActivityRegressModel.ActivityId)) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("ActivityRecall", 63, "回流活动-ActivityRegressData.PhraseEx()->", [
                "协议下发的活动数据没有回流活动相关的, data:", this.zl1
            ])
    }
    jqf(e) {
        var t, r, i = [],
            o = new Set;
        for (const s of e) {
            i.push({
                TrialRoleId: s._pf,
                IsUnlocked: !0
            });
            var a = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleGroupId(s._pf);
            o.add(a)
        }
        for ([t, r] of ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleAllConfigByType(3)) o.has(
            t) || i.push({
                TrialRoleId: r[0].Id,
                IsUnlocked: !1
            });
        ModelManager_1.ModelManager.TrialRoleModel.AddTrialRoles(i)
    }
    GetActivityState() {
        return this.IsUnLock() && this.zl1 && 0 !== MathUtils_1.MathUtils.LongToNumber(this.zl1.dps) && this
            .CheckIfInOpenTime() ? 1 : 0
    }
    get Grade() {
        return this.zl1.el1
    }
    set Grade(e) {
        this.zl1.el1 = e
    }
    CheckIfInOpenTime() {
        return this.CheckIfInTimeInterval(this.BeginOpenTime, this.EndOpenTime)
    }
    GetActivityOpenTimeLeft() {
        var e = this.EndOpenTime;
        return Math.round(Math.max(0, e - TimeUtil_1.TimeUtil.GetServerTime()))
    }
    IsActivityOpen() {
        return 1 === this.GetActivityState()
    }
    GetSignRewardState(e) {
        e = this.sda(e);
        if (void 0 !== e) switch (e.H6n) {
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning:
                return 0;
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish:
                return 1;
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken:
                return 2
        }
        return 0
    }
    HasSignRewardCanClaimed() {
        for (const e of this.zl1.$ca)
            if (e.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish) return !0;
        return !1
    }
    sda(e) {
        return this.zl1.$ca[e - 1]
    }
    CheckHaveTaskRewardCanGet() {
        var e = this.GetRegressTaskProgressFloat01();
        if (!(1 <= e))
            for (const t of this.zl1.E$s)
                if (t.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish) return !0;
        return !1
    }
    GetSignRewardEntityId(e) {
        return this.sda(e)
            .s5n
    }
    ada(e) {
        return void 0 === this.tda.get(e) && Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63,
                "[回流活动]ActivityRegressData.GetRawTaskData->", ["获取回流任务数据失败, 服务器没下发该任务数据 taskId:", e]), this.tda
            .get(e)
    }
    IsRegressTaskScoreOverExp() {
        return 1 <= this.GetRegressTaskProgressFloat01()
    }
    GetTaskProgressTuple(e) {
        var e = this.ada(e),
            [e, t] = [e.lMs, e.j6n];
        return [e, t]
    }
    GetTaskRewardState(e) {
        switch (this.ada(e)
            .H6n) {
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning:
                return 0;
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish:
                return 1;
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken:
                return 2;
            default:
                return 0
        }
    }
    GetNextRefreshTime() {
        var e, t, r = this.yfa ?? 0;
        return 0 === r ? "" : (e = TimeUtil_1.TimeUtil.GetServerTime(), e = (r = Math.max(r - e, TimeUtil_1
                .TimeUtil.TimeDeviation)) >= CommonDefine_1.SECOND_PER_HOUR ? 2 : 1, t = r >= CommonDefine_1
            .SECOND_PER_HOUR ? 1 : 0, TimeUtil_1.TimeUtil.GetCountDownDataFormat2(r, e, t)
            .CountDownText ?? "")
    }
    GetExDataRedPointShowState() {
        return !!this.IsActivityOpen() && (this.HasSignRewardCanClaimed() || this
            .CheckRegressScoreRewardReached() || this.CheckShowQuestionnaireRedDot() || this
            .CheckShopRedDot() || this.CheckTrialRoleRedDot() || this.CheckDisposableRewardRedDot() || this
            .HasReachableConstantTask() || this.CheckRegressRewardBtnReached())
    }
    GetBossDoubleDropCount() {
        return this.zl1.tl1
    }
    GetWeekDoubleDropCount() {
        return this.zl1.il1
    }
    GetQuestionnaireRewardState(t) {
        switch (this.zl1.yI1.find(e => e.s5n === t)
            ?.H6n) {
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning:
                return 0;
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish:
                return 1;
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken:
                return 2;
            default:
                return 0
        }
    }
    CheckShowQuestionnaireRedDot() {
        if (!this.IsActivityOpen()) return !1;
        for (const t of this.lp1) {
            var e = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressQuestionnaireConfig(t);
            if (void 0 !== e && this.IsQuestionnaireUnlock(t) && 1 === this.GetQuestionnaireRewardState(e.Id))
                return !0
        }
        return this.CheckQuestionnaireFirstRedDot() || this.CheckSecondQuestionnaireFirstRedDot()
    }
    CheckQuestionnaireFirstRedDot() {
        return !!this.IsActivityOpen() && !LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
            .ELocalStoragePlayerKey.ActivityRegressQuestionnaireRedDotCheckedInPeriod, !1)
    }
    CheckSecondQuestionnaireFirstRedDot() {
        var e;
        return !!this.IsActivityOpen() && (e = this.IsQuestionnaireUnlock(RegressDefine_1
            .ERegressQuestionnaireType.Type2), !LocalStorage_1.LocalStorage.GetPlayer(
            LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressSecondQuestionnaireRedDotCheckedInPeriod, !1)) && e
    }
    CheckDisposableRewardRedDot() {
        return !this.DisposableReward
    }
    ResetQuestionnaireRedDot() {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressQuestionnaireRedDotCheckedInPeriod, !1), LocalStorage_1.LocalStorage.SetPlayer(
            LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressSecondQuestionnaireRedDotCheckedInPeriod, !1)
    }
    SetQuestionnaireRedDotChecked() {
        this.CheckQuestionnaireFirstRedDot() && LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.ActivityRegressQuestionnaireRedDotCheckedInPeriod, !0), this
            .CheckSecondQuestionnaireFirstRedDot() && LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.ActivityRegressSecondQuestionnaireRedDotCheckedInPeriod, !0),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RecallActivityInfoUpdate), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    CheckShopRedDot() {
        return !!this.IsActivityOpen() && !LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
            .ELocalStoragePlayerKey.ActivityRegressShopRedDotCheckedInPeriod, !1)
    }
    CheckTrialRoleRedDot() {
        return !!this.IsActivityOpen() && (this.CheckNewUnLockRole() || this.IsTrialRoleUpgradeRedPoint())
    }
    CheckNewUnLockRole() {
        return !LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressTrialRoleRedDotCheckedInPeriod, !1)
    }
    IsTrialRoleUpgradeRedPoint() {
        for (const e of this.GetTrialRoleList())
            if (e.CanUpgrade()) return !0;
        return !1
    }
    GetTrialRoleList() {
        return ModelManager_1.ModelManager.TrialRoleModel.GetDataListByType(3)
    }
    CheckDoubleDropRedDot() {
        return !!this.IsActivityOpen() && !LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
            .ELocalStoragePlayerKey.ActivityRegressDoubleDropRedDotCheckedInPeriod, !1)
    }
    CheckRecommendRedDot() {
        return !!this.IsActivityOpen() && !LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
            .ELocalStoragePlayerKey.ActivityRegressRecommendRedDotCheckedInPeriod, !1)
    }
    CheckAdventureRedDot() {
        return !!this.IsActivityOpen() && !LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
            .ELocalStoragePlayerKey.ActivityRegressAdventureRedDotCheckedInPeriod, !1)
    }
    ResetShopRemindRedDot() {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressShopRedDotCheckedInPeriod, !1)
    }
    SetShopRedDotChecked() {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressShopRedDotCheckedInPeriod, !0), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.RecallActivityInfoUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshCommonActivityRedDot, this.Id)
    }
    SetTrialRoleRedDotChecked(e) {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressTrialRoleRedDotCheckedInPeriod, e), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.RecallActivityInfoUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshCommonActivityRedDot, this.Id)
    }
    SetDoubleDropRedDotChecked() {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressDoubleDropRedDotCheckedInPeriod, !0), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.RecallActivityInfoUpdate)
    }
    SetRecommendRedDotChecked() {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressRecommendRedDotCheckedInPeriod, !0), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.RecallActivityInfoUpdate)
    }
    SetAdventureRedDotChecked() {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressAdventureRedDotCheckedInPeriod, !0), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.RecallActivityInfoUpdate)
    }
    GetShopIdAndTabIndex() {
        var e = ConfigManager_1.ConfigManager.SkipInterfaceConfig.GetAccessPathConfig(RegressDefine_1
                .REGRESS_SKIP_SHOPID),
            t = e?.Val1,
            e = e?.Val2;
        return [t ? Number(t) : 0, e ? Number(e) : 0]
    }
    IsQuestionnaireUnlock(e) {
        return !!this.IsActivityOpen() && (e === RegressDefine_1.ERegressQuestionnaireType.Type1 || void 0 !== (
                e = CommonParamById_1.configCommonParamById.GetIntConfig("RegressSecondAskSignDay")) &&
            2 === this.GetSignRewardState(e))
    }
    SetQuestionnaireReached(t) {
        var e = this.zl1.yI1.find(e => e.s5n === t);
        e?.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning && (e.H6n = Protocol_1.Aki.Protocol.I$s
            .Proto_ActivityTaskFinish)
    }
    RefreshRegressTaskMapping() {
        this.Jl1.clear();
        for (const r of this.zl1.E$s) {
            var e = r.s5n,
                e = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressQuestConfig(e),
                t = this.Jl1.get(e.TaskType) ?? [];
            t.push(e), this.Jl1.set(e.TaskType, t)
        }
    }
    GetRegressTaskListByType(e) {
        return this.Jl1.get(e)
    }
    GetAllRegressTaskList() {
        return Array.from(this.Jl1.values())
            .flat()
    }
    HasReachableTask(e) {
        return this.GetRegressTaskListByType(e)
            ?.some(e => 1 === this.GetTaskRewardState(e.Id)) ?? !1
    }
    HasReachableConstantTask() {
        return !(1 <= this.GetRegressTaskProgressFloat01()) && (this.HasReachableTask(0) || this
            .HasReachableTask(1) || this.HasReachableTask(6))
    }
    HasReachableCultivateTask() {
        return this.HasReachableTask(2)
    }
    GetRegressTaskProgressFloat01() {
        var [e, t] = this.GetRegressTaskProgressTuple();
        return 0 === t ? 0 : (e = Math.min(1, e / t), Math.trunc(100 * e) / 100)
    }
    GetRegressTaskScore() {
        var [e] = this.GetRegressTaskProgressTuple();
        return e
    }
    hda(e) {
        return this.zl1.Hca.includes(e)
    }
    ENf(e) {
        return this.zl1.Tbf.includes(e)
    }
    GetRegressTaskScoreRewardState(e) {
        return this.hda(e.Id) ? 2 : this.GetRegressTaskScore() >= e.NeedScore ? 1 : 0
    }
    GetRegressTaskPayScoreRewardState(e) {
        return this.ENf(e.Id) ? 2 : this.zl1.Bqf && this.GetRegressTaskScore() >= e.NeedScore ? 1 : 0
    }
    CheckRegressScoreRewardReached() {
        for (const r of ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressBonusRewardConfigList(this
                .Grade) ?? []) {
            var e = this.GetRegressTaskScoreRewardState(r),
                t = this.GetRegressTaskPayScoreRewardState(r);
            if (1 === e || 1 === t) return !0
        }
        return !1
    }
    SetRegressScoreRewardReached(e) {
        this.zl1.Hca = this.zl1.Hca.concat(e), this.zl1.Bqf && (this.zl1.Tbf = this.zl1.Tbf.concat(e))
    }
    CheckRegressRewardBtnReached() {
        return 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0,
            ACTIVITY_REGRESS_REWARD_BTN_CLICK_KEY, 0, 0)
    }
    SetRegressRewardBtnReached() {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id,
            ACTIVITY_REGRESS_REWARD_BTN_CLICK_KEY, 0, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.RecallActivityInfoUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshCommonActivityRedDot, this.Id)
    }
    GetRegressTaskProgressTuple() {
        var e = ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(20);
        let t = 0;
        for (const r of ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressBonusRewardConfigList(this
                .Grade) ?? []) t = Math.max(r.NeedScore, t);
        return [e, t]
    }
    oda() {
        this.ida.clear();
        for (const e of ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressBonusRewardConfigList(this
                .Grade) ?? []) this.ida.set(e.Id, e.NeedScore)
    }
    GetTaskSortPriority(e) {
        switch (this.ada(e)
            .H6n) {
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning:
                return 1;
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish:
                return 0;
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken:
                return 2;
            default:
                return 1
        }
    }
    GetRegressTaskRelativeScore(e) {
        var t = this.GetRegressTaskScore(),
            r = e.Id - 1;
        let i = 0;
        this.ida.has(r) && (i = this.ida.get(r) ?? 0);
        r = this.ida.get(e.Id), e = r - i;
        let o = 0;
        return [o = t > i ? t < r ? t - i : e : o, e]
    }
    IsDoubleDropUnlock(e) {
        return 1 === e ? this.zl1?.am1 ?? !1 : 2 === e && (this.zl1?.hm1 ?? !1)
    }
    ResetDoubleDropFirstRedDot() {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressDoubleDropFirstRedDotCheckedInPeriod, !1)
    }
    MarkDoubleDropFirstRedDotShown() {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressDoubleDropFirstRedDotCheckedInPeriod, !0), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.RecallActivityInfoUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    CheckDoubleDropFirstRedDot() {
        return !!this.IsActivityOpen() && !LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
            .ELocalStoragePlayerKey.ActivityRegressDoubleDropFirstRedDotCheckedInPeriod, !1)
    }
    GetLevelByScore(e) {
        var t = this.GetSortedRegressBonusRewardConfigList();
        let r = 0;
        for (var i = t.length; r < i && !(e < t[r].NeedScore); r++);
        return r
    }
    GetLevelProgressDataByScore(e) {
        var t = this.GetSortedRegressBonusRewardConfigList();
        let r = 0;
        var i, o = t.length;
        if (0 !== o) {
            for (; r < o; r++)
                if (e < t[r].NeedScore) break;
            return r === o ? {
                Level: r,
                MaxLevel: o,
                CurScore: t[r - 1]?.NeedScore,
                NeedScore: t[r - 1]?.NeedScore
            } : (i = t[r - 1]?.NeedScore ?? 0, {
                Level: r,
                MaxLevel: o,
                CurScore: e - i,
                NeedScore: t[r]?.NeedScore - i
            })
        }
    }
    GetCurLevelProgressData() {
        var e = ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(20);
        let t = this.GetLevelProgressDataByScore(e);
        return t = t || {
            Level: 0,
            MaxLevel: 0,
            CurScore: 0,
            NeedScore: 0
        }
    }
    IsPayRewardUnlock() {
        return this.zl1?.Bqf ?? !1
    }
    GetMaxLevel() {
        return this.GetSortedRegressBonusRewardConfigList()
            .length
    }
    SetPayRewardUnlock(e) {
        this.zl1.Bqf = e
    }
    ResetBpPayButtonRedDot() {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressBpPayButtonRedDotCheckedInPeriod, !1)
    }
    CheckBpPayButtonRedDot() {
        return !!this.IsActivityOpen() && !LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
            .ELocalStoragePlayerKey.ActivityRegressBpPayButtonRedDotCheckedInPeriod, !1)
    }
    SetBpPayButtonRedDotChecked() {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressBpPayButtonRedDotCheckedInPeriod, !0)
    }
    RefreshPrevBpExp() {
        this.Urg = ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(20)
    }
    GetSortedRegressBonusRewardConfigList() {
        var e;
        return void 0 !== this.xrg && 0 !== this.xrg.length || (e = ConfigManager_1.ConfigManager
            .ActivityRegressConfig.GetRegressBonusRewardConfigList(this.Grade) ?? [], this.xrg = [...e]
            .sort((e, t) => e.NeedScore - t.NeedScore)), this.xrg
    }
}
exports.ActivityRegressData = ActivityRegressData;
//# sourceMappingURL=ActivityRegressData.js.map
