"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRegressModel = void 0;
const Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    ModelBase_1 = require("../../../../../Core/Framework/ModelBase"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    ActivityRegressDefine_1 = require("./ActivityRegressDefine"),
    ActivityRegressQuestionnaireItemData_1 = require("./Questionnaire/ActivityRegressQuestionnaireItemData"),
    ActivityRegressTaskDefine_1 = require("./Task/ActivityRegressTaskDefine"),
    OLD_VERSION = 0;
class ActivityRegressModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.Mda = 0, this.NeedShowExtraRewardView = !1, this.Rfa = !1, this
            .AlreadyStartView = !1, this.iq1 = new Map, this.rq1 = new Map, this.oq1 = new Map, this
            .EntryEndTimeStamp = void 0, this.$k1 = 0, this.LastUnGetRewardLevelPlayId = 0, this.w$f = [], this
            .P$f = [], this.LatestBranch = 0, this.SaveInsIdList = [], this.NightmarePhantomInstInfoMap =
            new Map, this.Zl1 = void 0, this.e_1 = void 0, this.LG1 = !1
    }
    get ActivityId() {
        return this.Mda
    }
    set ActivityId(e) {
        this.Mda = e
    }
    get ActivityRecallForbidStart() {
        return this.Rfa
    }
    set ActivityRecallForbidStart(e) {
        this.Rfa !== e && e && UiManager_1.UiManager.IsViewOpen("ActivityRegressStartupView") && UiManager_1
            .UiManager.CloseView("ActivityRegressStartupView"), this.Rfa = e
    }
    get Grade() {
        return this.ActivityData.Grade
    }
    get DisposableReward() {
        return this.ActivityData.DisposableReward
    }
    OnInit() {
        return this.$k1 = 3 * TimeUtil_1.TimeUtil.Hour * TimeUtil_1.TimeUtil.OneDayHourCount, this.bI1(), Info_1
            .Info.IsPlayInEditor && (this.Rfa = !0), this.w$f = CommonParamById_1.configCommonParamById
            .GetIntArrayConfig("BranchOneMainQuest") ?? [], this.P$f = CommonParamById_1.configCommonParamById
            .GetIntArrayConfig("BranchTwoMainQuest") ?? [], this.LatestBranch = CommonParamById_1
            .configCommonParamById.GetIntConfig("LatestBranch") ?? 0, !0
    }
    OnClear() {
        return this.Mda = 0, !(this.Rfa = !1)
    }
    get ActivityData() {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.ActivityId)
    }
    get CheckIfInShowTime() {
        return !!this.ActivityData && this.ActivityData.CheckIfInShowTime()
    }
    get IsActivityOpen() {
        return !!this.ActivityData && this.ActivityData.IsActivityOpen()
    }
    HasSignRewardCanClaimed() {
        return this.ActivityData.HasSignRewardCanClaimed()
    }
    TodayFirstShowSign() {
        var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressSignLastDailyFirstShowTimeStamp, 0);
        return 0 === e || e <= TimeUtil_1.TimeUtil.GetCurrentCrossDayStamp()
    }
    SetSignFirstShowTime() {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressSignLastDailyFirstShowTimeStamp, TimeUtil_1.TimeUtil.GetServerTimeStamp())
    }
    SetupSignRewardConfig() {
        this.Zl1 = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressSignRewards(this.ActivityId,
            this.Grade)
    }
    GetLatestSignRewardItemInfo() {
        var t = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressSignRewards(this.ActivityId, this
            .Grade);
        if (void 0 !== t)
            for (let e = t.length - 1; 0 <= e; e--) {
                var r = t[e],
                    i = e + 1;
                if (this.CheckSignRewardState(i, 1)) return this.GetSignRewardPreviewItemInfo(r)
            }
        return {
            ItemInfo: void 0,
            ItemCount: 0,
            RewardState: 0
        }
    }
    GetSignRewardConfigByIndex(e) {
        if (void 0 === this.Zl1) Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63,
            "回归活动->未初始化签到奖励配置!", ["activityId:", this.ActivityId], ["grade:", this.Grade]);
        else {
            if (!(e < 0 || e >= this.Zl1.length)) return this.Zl1[e];
            Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63, "回归活动->获取签到配置的索引越界", ["activityId:",
                this.ActivityId
            ], ["grade:", this.Grade], ["index:", e])
        }
    }
    ClearSignRewardConfig() {
        this.Zl1 = void 0
    }
    GetSignRewardPreviewItemInfo(e) {
        var [t, r] = this.GetSignRewardPreviewReward(e), i = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(
            t);
        return i ? {
            ItemInfo: i,
            ItemCount: r,
            RewardState: this.GetSignRewardState(e.SignDayNum)
        } : (Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63,
            "回流活动-ActivityRecallModel.GetSignRewardPreviewItemInfo()->", ["签到奖励的掉落包预览道具配置不存在, itemId:",
                t
            ], ["itemConfig:", i]), {
            ItemCount: 0,
            RewardState: 0
        })
    }
    GetSignRewardLocalTextKeyByState(e) {
        switch (e) {
            case 0:
                return "RecallActivity_Sign_Lock";
            case 1:
                return "RecallActivity_Sign_Get";
            case 2:
                return "RecallActivity_Sign_Finish";
            default:
                return "RecallActivity_Sign_Lock"
        }
    }
    GetSignRewardPreviewReward(e) {
        return this.GetDropPreviewRewardTupleForPreview(e.SignReward)
    }
    GetDropPreviewRewardTupleForPreview(e) {
        var t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(e);
        if (t && 0 < t.DropPreview.size) {
            t = t.DropPreview;
            let [r, i] = [0, 0];
            return t.forEach((e, t) => {
                0 === r && (r = t, i = e)
            }), [r, i]
        }
        return Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63, "回归活动->掉落包预览道具不存在", ["dropId:",
            e]), [void 0, 0]
    }
    GetDropPreviewRewardItemListForPreview(e) {
        var t, r, i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(e),
            a = [];
        if (i && 0 < i.DropPreview.size)
            for ([t, r] of i.DropPreview) {
                var o = [{
                    IncId: 0,
                    ItemId: t
                }, r];
                a.push(o)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63, "回归活动->掉落包预览道具不存在", [
                "dropId:", e
            ]);
        return a
    }
    CheckSignRewardState(e, t) {
        return this.ActivityData.GetSignRewardState(e) === t
    }
    GetSignRewardState(e) {
        return this.ActivityData.GetSignRewardState(e)
    }
    GetLastestRegressBaseConfigList(e) {
        let t = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressBaseConfigListByType(e)
            .filter(e => this.CheckIfEntryOpen(e)[0]);
        return t = 3 === e ? (t.sort((e, t) => e.Id - t.Id), t.slice(0, ActivityRegressDefine_1
            .REGRESS_ROLE_CONFIG_MAX_NUM)) : (t.sort((e, t) => t.Id - e.Id), t.slice(0,
            ActivityRegressDefine_1.REGRESS_OTHER_CONFIG_MAX_NUM))
    }
    IsRegressEntrance(e) {
        return 1 === e || 0 === e || 2 === e || 3 === e
    }
    CheckIfEntryOpen(e) {
        var t, r, e = e.GachaId;
        return 0 < e ? void 0 !== (r = ModelManager_1.ModelManager.GachaModel.GetGachaInfo(e)) ? (t = TimeUtil_1
            .TimeUtil.GetServerTime(), e = this.GetValidGachaPool(e), r = r.GetPoolEndTimeByPoolInfo(e) - t,
            [!MathUtils_1.MathUtils.IsNearlyZero(r, .1), r]) : [!1, 0] : [!0, void 0]
    }
    GetValidGachaPool(e) {
        for (const r of ModelManager_1.ModelManager.GachaModel.GachaInfoArray)
            if (ModelManager_1.ModelManager.GachaModel.CheckGachaValid(r)) {
                var t = r.UsePoolId,
                    t = 0 < t ? r.GetPoolInfo(t) : r.GetFirstValidPool();
                if (t && r.Id === e) return t
            }
    }
    GetRegressBaseRewardPreviewItemList(e) {
        return this.GetDropPreviewRewardItemListForPreview(e.RewardPreview)
    }
    GetDoubleDropRestTimes(e) {
        return this.IsActivityOpen ? 1 === e ? this.GetDoubleDropMaxTimes(e) - this.ActivityData
            .GetBossDoubleDropCount() : 2 === e ? this.GetDoubleDropMaxTimes(e) - this.ActivityData
            .GetWeekDoubleDropCount() : 0 : 0
    }
    HasDoubleDropRestTimes() {
        return this.GetDoubleDropRestTimes(2) + this.GetDoubleDropRestTimes(1)
    }
    IsHasDoubleDrop(e) {
        let t = 0;
        return 7 === e && (t = this.GetDoubleDropRestTimes(2)), 0 < (t = 21 === e ? this.GetDoubleDropRestTimes(
            1) : t)
    }
    GetDoubleDropMaxTimes(e) {
        var t;
        return this.IsActivityOpen ? (t = ConfigManager_1.ConfigManager.ActivityRegressConfig
                .GetDoubleDropConfig(this.Grade), 1 === e ? t.BossDoubleTimes : 2 === e ? t.WeekDoubleTimes : 0
                ) : 0
    }
    ShouldShowDoubleDropRedDot() {
        if (this.IsActivityOpen) {
            if (this.ActivityData.CheckDoubleDropFirstRedDot()) return !0;
            var e = TimeUtil_1.TimeUtil.GetServerTime(),
                e = this.ActivityData.EndOpenTime - e;
            if (e <= this.$k1)
                if (0 < this.HasDoubleDropRestTimes()) return e = TimeUtil_1.TimeUtil.GetCurrentCrossDayStamp(),
                    LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                        .ActivityRegressDoubleDropReminderLastShowTime, 0) < e
        }
        return !1
    }
    MarkDoubleDropReminderShown() {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .ActivityRegressDoubleDropReminderLastShowTime, TimeUtil_1.TimeUtil.GetCurrentCrossDayStamp()),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RecallActivityInfoUpdate), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ActivityId)
    }
    bI1() {
        var e = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetAllDungeonDetection();
        if (e)
            for (const a of e)
                if (21 === a.Secondary || 7 === a.Secondary) {
                    var t = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(a.DungeonId);
                    if (void 0 !== t) {
                        var t = t.InstanceDungeonList,
                            r = this.DG1(a.Secondary);
                        for (const o of t) r.add(o);
                        this.UG1(a.Secondary)
                            .add(a.DungeonId), this.BG1(a.Id, 0, a.Secondary)
                    }
                } e = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetAllSilentAreaDetection();
        if (e)
            for (const n of e)
                if (21 === n.Secondary || 7 === n.Secondary) {
                    var i = this.oq1.get(n.Secondary) ?? new Set;
                    for (const s of n.LevelPlayList) i.add(s);
                    0 !== n.DungeonId && i.add(n.DungeonId), this.oq1.set(n.Secondary, i), this.BG1(n.Id, 1, n
                        .Secondary)
                }
    }
    DG1(e) {
        var t = this.iq1.get(e) ?? new Set;
        return this.iq1.set(e, t), t
    }
    UG1(e) {
        var t = this.rq1.get(e) ?? new Set;
        return this.rq1.set(e, t), t
    }
    BG1(e, t, r) {
        var e = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetPreOpenDetectionConfListByDetectionId(e,
                t),
            i = this.DG1(r),
            a = this.UG1(r);
        for (const s of e)
            if (void 0 !== s) {
                if (0 !== s.DungeonEntranceId) {
                    var o = s.DungeonEntranceId,
                        n = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(o);
                    if (void 0 !== n) {
                        for (const g of n.InstanceDungeonList) i.add(g);
                        a.add(o)
                    }
                }
                0 !== s.InstanceID && (n = s.InstanceID, i.add(n))
            }
    }
    DungeonHasDoubleDropTimes(e, t) {
        var r;
        return !(this.HasDoubleDropRestTimes() <= 0) && (r = this.iq1.get(t), t = this.rq1.get(t), r = r?.has(
            e) ?? !1, t = t?.has(e) ?? !1, r || t)
    }
    LevelPlayHasDoubleDropTimes(e, t) {
        return !(this.HasDoubleDropRestTimes() <= 0 || !this.oq1.get(t)
            ?.has(e))
    }
    GetDungeonDoubleDropTuple(e) {
        return this.DungeonHasDoubleDropTimes(e, 21) ? ModelManager_1.ModelManager.ActivityRegressModel
            .GetDetectionDoubleDropTuple(21) : this.DungeonHasDoubleDropTimes(e, 7) ? ModelManager_1
            .ModelManager.ActivityRegressModel.GetDetectionDoubleDropTuple(7) : [!1, 0, 0,
                "Reward_doubling_end", "PrefabTextItem_2334179570_Text"
            ]
    }
    GetLevelPlayDoubleDropTuple(e) {
        return this.LevelPlayHasDoubleDropTimes(e, 21) ? ModelManager_1.ModelManager.ActivityRegressModel
            .GetDetectionDoubleDropTuple(21) : this.LevelPlayHasDoubleDropTimes(e, 7) ? ModelManager_1
            .ModelManager.ActivityRegressModel.GetDetectionDoubleDropTuple(7) : [!1, 0, 0,
                "Reward_doubling_end", "PrefabTextItem_2334179570_Text"
            ]
    }
    GetRegressDoubleDropTuple(e) {
        return this.LevelPlayHasDoubleDropTimes(e, 21) ? ModelManager_1.ModelManager.ActivityRegressModel
            .GetDetectionDoubleDropTuple(21) : this.LevelPlayHasDoubleDropTimes(e, 7) ? ModelManager_1
            .ModelManager.ActivityRegressModel.GetDetectionDoubleDropTuple(7) : this.DungeonHasDoubleDropTimes(
                e, 21) ? ModelManager_1.ModelManager.ActivityRegressModel.GetDetectionDoubleDropTuple(21) : this
            .DungeonHasDoubleDropTimes(e, 7) ? ModelManager_1.ModelManager.ActivityRegressModel
            .GetDetectionDoubleDropTuple(7) : [!1, 0, 0, "Reward_doubling_end",
                "PrefabTextItem_2334179570_Text"]
    }
    GetDetectionDoubleDropTuple(e) {
        let t = 0,
            r = 0;
        return 7 === e && (t = ModelManager_1.ModelManager.ActivityRegressModel.GetDoubleDropRestTimes(2), r =
            ModelManager_1.ModelManager.ActivityRegressModel.GetDoubleDropMaxTimes(2)), 21 === e && (t =
            ModelManager_1.ModelManager.ActivityRegressModel.GetDoubleDropRestTimes(1), r = ModelManager_1
            .ModelManager.ActivityRegressModel.GetDoubleDropMaxTimes(1)), [0 < t, t, r, 0 < t ?
            "Reward_doubling_time" : "Reward_doubling_end", "PrefabTextItem_2334179570_Text"
        ]
    }
    CalculateRegressCultivateReachTaskCount(e) {
        let t = 0;
        for (const i of e) {
            var r = i.Config.Id;
            0 !== ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetTaskRewardState(r) && ++t
        }
        return t
    }
    GetRegressCultivateLoopSvDataList() {
        var e = this.ActivityData.GetRegressTaskListByType(2),
            t = [];
        if (e)
            for (const i of e) {
                var r = {
                    Config: i
                };
                t.push(r)
            }
        return t.sort((e, t) => {
            var r = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetTaskRewardState(e
                    .Config.Id),
                i = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetTaskRewardState(t
                    .Config.Id);
            return 1 === r && 1 !== i ? -1 : 1 === i && 1 !== r || 2 === r && 2 !== i ? 1 : 2 === i &&
                2 !== r ? -1 : e.Config.Id - t.Config.Id
        }), t
    }
    GetRegressCultivateTaskRewardItemDataList(e) {
        var [e, t] = this.GetDropPreviewRewardTupleForPreview(e.TargetReward), r = ConfigManager_1.ConfigManager
            .ItemConfig.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63,
            "回流活动-ActivityRecallModel.GetRegressCultivateTaskRewardItemDataList()->", [
                "问卷调查奖励的掉落包预览道具配置不存在, itemId:", e
            ], ["itemConfig:", r]), [{
            IncId: 0,
            ItemId: e ?? 0
        }, t]
    }
    GetQuestionRewardPreviewItemInfo(e) {
        var [t, r] = this.GetDropPreviewRewardTupleForPreview(e.Reward), i = ConfigManager_1.ConfigManager
            .ItemConfig.GetConfig(t);
        return i ? {
            ItemInfo: i,
            ItemCount: r,
            RewardState: this.ActivityData.GetQuestionnaireRewardState(e.Id)
        } : (Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63,
            "回流活动-ActivityRecallModel.GetQuestionRewardPreviewItemInfo()->", [
                "问卷调查奖励的掉落包预览道具配置不存在, itemId:", t
            ], ["itemConfig:", i]), {
            ItemCount: 0,
            RewardState: 0
        })
    }
    GetRegressQuestionnaireRewardDataList(e) {
        var t = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressQuestionnaireConfig(e),
            r = [],
            i = new ActivityRegressQuestionnaireItemData_1.ActivityRegressQuestionnaireItemData;
        return i.Type = e, i.ItemData = this.GetQuestionRewardPreviewItemInfo(t), r.push(i), r
    }
    GetRegressMainTaskScoreRewardGridDataArr() {
        var e, t = [];
        for (const r of ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressBonusRewardConfigList(this
                .Grade) ?? []) r.Version !== OLD_VERSION && ((e = new ActivityRegressDefine_1
                .ActivityRegressTaskScoreRewardGridData)
            .Config = r, e.RewardState = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData
            .GetRegressTaskScoreRewardState(r), e.PayRewardState = ModelManager_1.ModelManager
            .ActivityRegressModel.ActivityData.GetRegressTaskPayScoreRewardState(r), t.push(e));
        return t
    }
    GetRegressMainTaskGridDataGroupByTypeAndSortedArr() {
        var e = [];
        return this.t_1(e, 0), this.t_1(e, 1), this.t_1(e, 6), e
    }
    i_1(e) {
        e.sort((e, t) => {
            return this.ActivityData.GetTaskSortPriority(e.Id) - this.ActivityData.GetTaskSortPriority(t
                .Id)
        })
    }
    t_1(e, t) {
        var r = this.ActivityData.GetRegressTaskListByType(t);
        if (void 0 !== r) {
            var i = new ActivityRegressTaskDefine_1.ActivityRegressTaskDynamicData;
            i.ItemType = 0, i.TaskType = t, e.push(i), this.i_1(r);
            for (const o of r) {
                var a = new ActivityRegressTaskDefine_1.ActivityRegressTaskDynamicData;
                a.ItemType = 1, a.TaskType = t, a.Config = o, e.push(a)
            }
        }
    }
    GetRegressTaskRewardItemInfo(e) {
        var [t, r] = this.GetDropPreviewRewardTupleForPreview(e.TargetReward), i = ConfigManager_1.ConfigManager
            .ItemConfig.GetConfig(t);
        return i ? {
            ItemInfo: i,
            ItemCount: r,
            RewardState: this.ActivityData.GetTaskRewardState(e.Id)
        } : (Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63,
            "回流活动-ActivityRegressModel.GetRegressTaskRewardItemInfo()->", ["回归任务的奖励掉落包预览道具不存在, itemId:",
                t
            ], ["itemConfig:", i]), {
            ItemCount: 0,
            RewardState: 0
        })
    }
    GetRegressScoreRewardInfoList(e) {
        var t = e.Drop,
            t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(t)
            .DropPreview,
            r = [];
        if (0 < t.size)
            for (var [i, a] of t) {
                var o = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(i);
                void 0 !== o ? r.length < 2 && r.push({
                    ItemInfo: o,
                    ItemCount: a,
                    RewardState: this.ActivityData.GetRegressTaskScoreRewardState(e)
                }) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("ActivityRecall", 63,
                    "回流活动-ActivityRecallModel.GetRegressScoreRewardInfoList()->回归任务的积分奖励的掉落包预览道具不存在", [
                        "itemId:", i
                    ], ["itemCount:", a], ["RegressBonusReward", e.Id])
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("ActivityRecall", 63,
                "回流活动-ActivityRecallModel.GetRegressScoreRewardInfoList()->回归任务的积分奖励配置异常，请检查积分奖励|RegressBonusReward配置!"
                );
        return r
    }
    GetFirstUnFinishMainQuestId() {
        return ModelManager_1.ModelManager.QuestNewModel.GetFirstShowQuestByType(1)
            ?.Id
    }
    GetFirstShowRoleQuest() {
        var e = ModelManager_1.ModelManager.QuestNewModel.GetQuestsByType(3);
        e.sort((e, t) => {
            var r = ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestMainTypeConfig(e.MainTypeId),
                i = ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestMainTypeConfig(t.MainTypeId);
            return r && i ? r.SortValue !== i.SortValue ? r.SortValue - i.SortValue : e.Id - t.Id : 0
        });
        for (const t of e)
            if (t.CanShowInUiPanel()) return t
    }
    IsActivityRecallSplashFirstShow() {
        var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .ActivityRecallSplashFirstShowTime, 0),
            t = this.ActivityData.EndShowTime,
            r = !this.ActivityData.DisposableReward;
        return (0 === e || e < t) && r
    }
    RecordActivityRecallSplashFirstShow() {
        var e = this.ActivityData.EndShowTime;
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRecallSplashFirstShowTime, e)
    }
    get ActivityRecallFirstShow() {
        var e, t;
        return void 0 === this.e_1 && (e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.ActivityRecallWatchFirstShowTime), t = this.ActivityData
            .EndShowTime, this.e_1 = void 0 === e || e < t), this.e_1
    }
    set ActivityRecallFirstShow(e) {
        var t;
        this.e_1 !== e && (e || (t = this.ActivityData.EndShowTime, LocalStorage_1.LocalStorage.SetPlayer(
                LocalStorageDefine_1.ELocalStoragePlayerKey.ActivityRecallWatchFirstShowTime, t)), this
            .e_1 = e)
    }
    SetFirstShowChecked() {
        this.ActivityRecallFirstShow && !this.LG1 && (this.ActivityData.ResetShopRemindRedDot(), this
            .ActivityData.ResetQuestionnaireRedDot(), this.ActivityData.ResetDoubleDropFirstRedDot(), this
            .ActivityData.ResetBpPayButtonRedDot(), this.LG1 = !0), this.ActivityRecallFirstShow = !1
    }
    get IsActivityRecallReady() {
        return 0 !== this.ActivityId && void 0 !== this.ActivityData
    }
    IsMainLineTaskFinish(e) {
        let t = !0;
        for (const i of e.ArgId) {
            var r = ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(i);
            t = t && r
        }
        return t
    }
    GetFirstUnFinishTask(e) {
        for (const r of e.ArgId) {
            var t = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(r);
            if (0 !== t && 3 !== t) return r
        }
    }
    GetGachaRoleId(e) {
        return this.GetValidGachaPool(e)
            .PreviewIdList[0]
    }
    GetGachaTrialRoleId(e) {
        e = this.GetGachaRoleId(e);
        return ConfigManager_1.ConfigManager.GachaConfig.GetGachaTextureInfo(e)
            .TrialId
    }
    GetRoleConfigByGachaId(e) {
        e = this.GetGachaRoleId(e);
        return ConfigManager_1.ConfigManager.GachaConfig.GetRoleInfoById(e)
    }
    GetShopGoodsMaxDiscount() {
        var [e, t] = this.ActivityData.GetShopIdAndTabIndex(), e = ModelManager_1.ModelManager.PayShopModel
            .GetPayShopTabData(e, t);
        let r = 0;
        if (void 0 !== e)
            for (const i of e) i.HasDiscount() && (r = Math.max(r, i.GetDiscount()));
        return r
    }
    GetTargetLevelRewardList(t, e) {
        e.length = 0;
        var r, i = this.ActivityData.GetCurLevelProgressData()
            .Level,
            a = new Map,
            o = [...ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressBonusRewardConfigList(this
                .Grade) ?? []].sort((e, t) => e.NeedScore - t.NeedScore);
        for (let e = i; e < t; e++) {
            var n = o[e];
            if (n) {
                var s = [n.Drop];
                this.ActivityData.IsPayRewardUnlock() && s.push(n.PayDrop);
                for (const d of s) {
                    var g, l, _ = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(d);
                    if (_)
                        for ([g, l] of _.DropPreview) a.has(g) ? a.get(g)[1] += l : a.set(g, [{
                            IncId: 0,
                            ItemId: g
                        }, l])
                }
            }
        }
        for ([, r] of a) e.push(r);
        const f = new Map,
            h = e => {
                var t;
                return f.has(e) || (t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(e), f.set(e,
                    t ? t.QualityId : 0)), f.get(e)
            };
        e.sort((e, t) => {
            var r = h(e[0].ItemId),
                i = h(t[0].ItemId);
            return r === i ? e[1] - t[1] : i - r
        })
    }
    GetNewRegressSubView(e, t) {
        if (e) return [6];
        switch (t) {
            case 0:
                return [0, 3, 2];
            case 1:
                return [3]
        }
        return []
    }
    GetCurrentMainLineQuest() {
        var r = ModelManager_1.ModelManager.QuestNewModel.GetQuestsByType(1);
        if (0 < r.length) {
            let e = 0,
                t = 0;
            for (const o of r) {
                var i = this.w$f.includes(o.Id),
                    a = this.P$f.includes(o.Id);
                if (!i && !a) return o.Id;
                a && (t = o.Id), i && (e = o.Id)
            }
            return t ? t : e
        }
        return 0
    }
    GetCurrentMainLineBranch() {
        var t = ModelManager_1.ModelManager.QuestNewModel.GetQuestsByType(1);
        if (0 < t.length) {
            let e = !1;
            for (const n of t) {
                var r = this.w$f.includes(n.Id),
                    i = this.P$f.includes(n.Id);
                if (!r && !i) return this.LatestBranch;
                i && (e = !0)
            }
            return e ? 2 : 1
        }
        let e = !1;
        for (const s of ModelManager_1.ModelManager.QuestNewModel.FinishedMainQuests) {
            var a = this.w$f.includes(s),
                o = this.P$f.includes(s);
            if (!a && !o) return this.LatestBranch;
            o && (e = !0)
        }
        return e ? 2 : 1
    }
    GetLatestRegressBase() {
        var r = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressBaseConfigListByType(1);
        if (r && !(r.length <= 0)) {
            let e = 0,
                t = void 0;
            for (const i of r) i.Id >= e && (e = i.Id, t = i);
            return t
        }
    }
    GetRecommendDataList() {
        var e = [],
            t = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressDisposableReward(ModelManager_1
                .ModelManager.ActivityRegressModel.ActivityId)
            .ShowRecommendActivityGroup;
        for (const i of [...ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressRecommendByGroup(t) ??
                []
            ].sort((e, t) => e.Sort - t.Sort)) {
            var r = ModelManager_1.ModelManager.ActivityModel.GetActivityById(i.JumpParam);
            r && r.CheckIfInShowTime() && e.push(i.Id)
        }
        t = [...ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressRecommendByType(4) ?? []].sort((e,
            t) => {
            return e.Sort !== t.Sort ? e.Sort - t.Sort : (e = ModelManager_1.ModelManager
                .ExploreProgressModel.GetExploreAreaData(e.JumpParam), t = ModelManager_1
                .ModelManager.ExploreProgressModel.GetExploreAreaData(t.JumpParam), e
            .GetProgress() - t.GetProgress())
        });
        return 0 < t.length && e.push(t[0].Id), e.sort((e, t) => {
            e = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressRecommend(e), t =
                ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressRecommend(t), e = 4 === e
                ?.Type ? ModelManager_1.ModelManager.ExploreProgressModel.GetExploreAreaData(e
                    .JumpParam)
                ?.IsReachMaxProgress : ModelManager_1.ModelManager.ActivityModel.GetActivityById(e
                    .JumpParam)
                ?.FinishShowState;
            return e !== (4 === t?.Type ? ModelManager_1.ModelManager.ExploreProgressModel
                .GetExploreAreaData(t.JumpParam)
                ?.IsReachMaxProgress : ModelManager_1.ModelManager.ActivityModel.GetActivityById(t
                    .JumpParam)
                ?.FinishShowState) && e ? 1 : 0
        }), e
    }
    GetGachaPoolUpRole() {
        var e = [],
            t = ModelManager_1.ModelManager.GachaModel.GachaInfoArray;
        if (t && !(t.length <= 0)) {
            for (const i of t)
                for (const a of i.GetValidPoolList() ?? []) {
                    var r = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewInfo(a.Id);
                    2 !== r?.Type && 9 !== r?.Type && 11 !== r?.Type || (r = ConfigManager_1.ConfigManager
                        .GachaConfig.GetGachaPoolConfig(a.Id), (r = ModelManager_1.ModelManager
                            .ActivityRegressModel.GetValidGachaPool(r.GachaId)) && !e.includes(r
                            .PreviewIdList[0]) && e.push(r.PreviewIdList[0]))
                }
            t = ActivityControllerHolder_1.ActivityControllerHolder.ActivityNewPlayerSupportController
                ?.ActivityData;
            t && 0 < t.HaveFinishCarnivalRole && e.push(t.HaveFinishCarnivalRole)
        }
        return e
    }
    GetGachaPoolUpPool() {
        var e = [],
            t = ModelManager_1.ModelManager.GachaModel.GachaInfoArray;
        if (t && !(t.length <= 0))
            for (const i of t)
                for (const a of i.GetValidPoolList() ?? []) {
                    var r = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewInfo(a.Id);
                    2 !== r?.Type && 9 !== r?.Type && 11 !== r?.Type || (r = ConfigManager_1.ConfigManager
                        .GachaConfig.GetGachaPoolConfig(a.Id), (r = ModelManager_1.ModelManager
                            .ActivityRegressModel.GetValidGachaPool(r.GachaId)) && !e.includes(r) && e.push(
                            r))
                }
        return e
    }
}
exports.ActivityRegressModel = ActivityRegressModel;
//# sourceMappingURL=ActivityRegressModel.js.map
