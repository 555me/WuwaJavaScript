"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DailyActivityModel = void 0;
const CommonDefine_1 = require("../../../Core/Define/CommonDefine");
MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
ItemHintDefine_1 = require("../ItemHint/ItemHintDefine");
DailyActivityDefine_1 = require("./DailyActivityDefine");
DailyActivityTaskItem_1 = require("./DailyActivityTask/DailyActivityTaskItem");
class DailyActivityModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.wkt = 0;
        this.Bkt = 0;
        this.bkt = new Map;
        this.qkt = [];
        this.Gkt = 0;
        this.Nkt = void 0;
        this.AreaId = 0;
        this.ShowRewardList = void 0
    }
    get ActivityValue()
    {
        return this.wkt
    }
    get ActivityMaxValue()
    {
        return this.Bkt
    }
    get DailyActivityGoalMap()
    {
        return this.bkt
    }
    get DailyActivityTaskList()
    {
        return this.qkt
    }
    get DayEndTime()
    {
        return this.Gkt
    }
    get RewardData()
    {
        return this.Nkt
    }
    set RewardData(e)
    {
        this.Nkt = e
    }
    ShouldShowLivenessRewardDoubleTag(e)
    {
        return e === ItemHintDefine_1.EXP_ITEM_ID && this.IsUnionExpDoubleBonusActive()
    }
    IsUnionExpDoubleBonusActive()
    {
        return 0 < this.GetUnionExpDoubleBonusEndTime()
    }
    GetUnionExpDoubleBonusEndTime()
    {
        var e = ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks.Proto_NewPlayerSupportActivityV2);
        t = TimeUtil_1.TimeUtil.GetServerTime();
        let i = 0;
        for (const n of e)
        {
            var r = n;
            r.CheckIfInShowTime() && 0 < (r = r.NbLivenessEndShowTime) && t < r && r > i && (i = r)
        }
        return i
    }
    TryGetActiveLivenessUnionExpBonusSplitRule()
    {
        if (this.IsUnionExpDoubleBonusActive()) return {
            BonusPercent: 50
        }
    }
    GetUnionExpDoubleBonusRemainArgForBanner()
    {
        var e = this.GetUnionExpDoubleBonusEndTime();
        if (!(e <= 0))
        {
            var t;
            i = TimeUtil_1.TimeUtil.GetServerTime();
            e = Math.max(e - i, 0);
            if (!(e <= 0)) return e <= TimeUtil_1.TimeUtil.Minute ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_RefreshText_Text01") ?? "" : (i = e >= CommonDefine_1.SECOND_PER_DAY ? 3 : e >= CommonDefine_1.SECOND_PER_HOUR ? 2 : 1; t = e >= CommonDefine_1.SECOND_PER_DAY ? 2 : e >= CommonDefine_1.SECOND_PER_HOUR ? 1 : 0, TimeUtil_1.TimeUtil.GetCountDownDataFormat2(e, i, t).CountDownText ?? "")
        }
    }
    OnInit()
    {
        return !0
    }
    EmitDailyActivityStateCheck()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DailyActivityStateNotify)
    }
    GetWeeklyChallengeRefreshTime()
    {
        return ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_FirstOpenDailyActivityTab).Get(DailyActivityDefine_1.WEEKLY_REFRESH_TIME_STORAGE_KEY)
    }
    SetWeeklyChallengeRefreshTime(e)
    {
        ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_FirstOpenDailyActivityTab).Set(DailyActivityDefine_1.WEEKLY_REFRESH_TIME_STORAGE_KEY, e)
    }
    GetFirstOpenTabTime(e)
    {
        return ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_FirstOpenDailyActivityTab).Get(e)
    }
    SetFirstOpenTabTime(e, t)
    {
        ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_FirstOpenDailyActivityTab).Set(e, t)
    }
    MarkWeeklyPlayOpened()
    {
        var e = ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyEndTime;
        e <= 0 || (this.GetFirstOpenTabTime(2) ?? 0) !== e && (this.SetFirstOpenTabTime(2, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyChallengeRefreshRedDotChanged))
    }
    InitGoalData()
    {
        this.bkt = new Map;
        var e = ConfigManager_1.ConfigManager.DailyActivityConfig.GetAllActivityGoalData();
        for (const r of e)
        {
            var t = [];
            for (const n of ConfigManager_1.ConfigManager.DailyActivityConfig.GetDropShowInfo(r.DropId).entries()) t.push([
            {
                IncId: 0,
                ItemId: n[0]
            }, n[1]]);
            var i = {
                Id: r.Id,
                Goal: r.Goal,
                Rewards: t,
                Achieved: !1,
                State: 2
            };
            this.bkt.set(r.Id, i)
        }
        this.Bkt = e[e.length - 1].Goal
    }
    GetCanRewardIdList()
    {
        var e = this.DailyActivityGoalMap;
        const i = [];
        return e.forEach((e, t) =>
        {
            1 === e.State && i.push(t)
        }), i
    }
    RefreshActivityInfo(e)
    {
        for (const i of e)
        {
            var t = this.bkt.get(i);
            t && (t.Achieved = !0; t.State = this.GetActivityGoalState(t.Goal, !0))
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DailyActivityRewardTake, e);
        this.EmitDailyActivityStateCheck()
    }
    RefreshActivityValue(e)
    {
        this.wkt = e;
        this.bkt.forEach((e, t) =>
        {
            e.State = this.GetActivityGoalState(e.Goal, e.Achieved)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DailyActivityValueChange; this.wkt);
        this.EmitDailyActivityStateCheck()
    }
    GetActivityRewardById(e)
    {
        return this.bkt.get(e).Rewards
    }
    RefreshDailyActivityData(r)
    {
        this.wkt = r?.wxs ?? 0;
        this.Gkt = Number(MathUtils_1.MathUtils.LongToBigInt(r?.rEs ?? 0));
        this.bkt.forEach((e, t) =>
        {
            var i = r.xxs.includes(e.Id);
            e.Achieved = i;
            e.State = this.GetActivityGoalState(e.Goal, i)
        });
        this.AreaId = r.p6n;
        this.qkt = [];
        for (const n of r.cMs)
        {
            var e = new DailyActivityTaskItem_1.DailyActiveTaskData;
            t = (e.TaskId = n.s5n; e.CurrentProgress = n.lMs; e.TargetProgress = n.j6n; e.IsFunctionUnlock = n.bxs, n.dMs ? n.mMs ? e.TaskState = 3 : e.TaskState = 1 : e.TaskState = 2, ConfigManager_1.ConfigManager.DailyActivityConfig.GetActivityTaskConfigById(n.s5n));
            i = (e.Sort = t.SortRank, []);
            for (const a of t.TaskReward.entries()) i.push([
            {
                ItemId: a[0],
                IncId: 0
            }, a[1]]);
            e.RewardItemList = i;
            this.qkt.push(e)
        }
        this.SortTaskDataList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DailyActivityRefresh);
        this.EmitDailyActivityStateCheck()
    }
    UpdateDailyActivityData(e)
    {
        this.wkt = e?.wxs ?? 0;
        for (const r of e.xxs)
        {
            var t = this.bkt.get(r);
            t && (t.Achieved = !0; t.State = this.GetActivityGoalState(t.Goal, !0))
        }
        this.AreaId = e.p6n;
        for (const n of e.cMs)
        {
            var i = this.qkt.find(e => e.TaskId === n.s5n);
            i.CurrentProgress = n.lMs, n.dMs ? n.mMs ? i.TaskState = 3 : i.TaskState = 1 : i.TaskState = 2
        }
        this.SortTaskDataList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DailyActivityTaskUpdate);
        this.EmitDailyActivityStateCheck()
    }
    SortTaskDataList()
    {
        this.qkt.sort((e, t) => e.TaskState === t.TaskState ? e.Sort === t.Sort ? e.TaskId - t.TaskId : e.Sort - t.Sort : e.TaskState - t.TaskState)
    }
    GetActivityGoalState(e, t)
    {
        let i = 2;
        return t ? i = 3 : this.ActivityValue >= e && (i = 1), i
    }
    Okt()
    {
        if (!(this.wkt >= this.Bkt))
            for (const e of this.DailyActivityTaskList)
                if (1 === e.TaskState) return !0;
        return !1
    }
    kkt()
    {
        let e = !1;
        for (const t of this.bkt.entries())
            if (1 === t[1].State)
            {
                e = !0;
                break
            } return e
    }
    CheckIsRewardWaitTake()
    {
        return this.Okt() || this.kkt()
    }
    CheckIsFinish()
    {
        return this.wkt >= this.Bkt
    }
    GetLastNotTaken()
    {
        let t = 0;
        var i = Array.from(this.DailyActivityGoalMap.keys());
        for (let e = i.length - 1; 0 <= e; e--)
        {
            var r = i[e];
            r = this.DailyActivityGoalMap.get(r);
            if (r && 1 === r.State)
            {
                t = e + 1;
                break
            }
        }
        return t
    }
}
exports.DailyActivityModel = DailyActivityModel;
//# sourceMappingURL=DailyActivityModel.js.map
