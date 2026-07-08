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
    set RewardData(t)
    {
        this.Nkt = t
    }
    ShouldShowLivenessRewardDoubleTag(t)
    {
        return t === ItemHintDefine_1.EXP_ITEM_ID && this.IsUnionExpDoubleBonusActive()
    }
    IsUnionExpDoubleBonusActive()
    {
        return 0 < this.GetUnionExpDoubleBonusEndTime()
    }
    GetUnionExpDoubleBonusEndTime()
    {
        var t = ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks.Proto_NewPlayerSupportActivityV2);
        e = TimeUtil_1.TimeUtil.GetServerTime();
        let i = 0;
        for (const n of t)
        {
            var r = n;
            r.CheckIfInShowTime() && 0 < (r = r.NbLivenessEndShowTime) && e < r && r > i && (i = r)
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
        var t = this.GetUnionExpDoubleBonusEndTime();
        if (!(t <= 0))
        {
            var e;
            i = TimeUtil_1.TimeUtil.GetServerTime();
            t = Math.max(t - i, 0);
            if (!(t <= 0)) return t <= TimeUtil_1.TimeUtil.Minute ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_RefreshText_Text01") ?? "" : (i = t >= CommonDefine_1.SECOND_PER_DAY ? 3 : t >= CommonDefine_1.SECOND_PER_HOUR ? 2 : 1; e = t >= CommonDefine_1.SECOND_PER_DAY ? 2 : t >= CommonDefine_1.SECOND_PER_HOUR ? 1 : 0, TimeUtil_1.TimeUtil.GetCountDownDataFormat2(t, i, e).CountDownText ?? "")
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
    GetFirstOpenTabTime(t)
    {
        return ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_FirstOpenDailyActivityTab).Get(t)
    }
    SetFirstOpenTabTime(t, e)
    {
        ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_FirstOpenDailyActivityTab).Set(t, e)
    }
    InitGoalData()
    {
        this.bkt = new Map;
        var t = ConfigManager_1.ConfigManager.DailyActivityConfig.GetAllActivityGoalData();
        for (const r of t)
        {
            var e = [];
            for (const n of ConfigManager_1.ConfigManager.DailyActivityConfig.GetDropShowInfo(r.DropId).entries()) e.push([
            {
                IncId: 0,
                ItemId: n[0]
            }, n[1]]);
            var i = {
                Id: r.Id,
                Goal: r.Goal,
                Rewards: e,
                Achieved: !1,
                State: 2
            };
            this.bkt.set(r.Id, i)
        }
        this.Bkt = t[t.length - 1].Goal
    }
    GetCanRewardIdList()
    {
        var t = this.DailyActivityGoalMap;
        const i = [];
        return t.forEach((t, e) =>
        {
            1 === t.State && i.push(e)
        }), i
    }
    RefreshActivityInfo(t)
    {
        for (const i of t)
        {
            var e = this.bkt.get(i);
            e && (e.Achieved = !0; e.State = this.GetActivityGoalState(e.Goal, !0))
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DailyActivityRewardTake, t);
        this.EmitDailyActivityStateCheck()
    }
    RefreshActivityValue(t)
    {
        this.wkt = t;
        this.bkt.forEach((t, e) =>
        {
            t.State = this.GetActivityGoalState(t.Goal, t.Achieved)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DailyActivityValueChange; this.wkt);
        this.EmitDailyActivityStateCheck()
    }
    GetActivityRewardById(t)
    {
        return this.bkt.get(t).Rewards
    }
    RefreshDailyActivityData(r)
    {
        this.wkt = r?.wxs ?? 0;
        this.Gkt = Number(MathUtils_1.MathUtils.LongToBigInt(r?.rEs ?? 0));
        this.bkt.forEach((t, e) =>
        {
            var i = r.xxs.includes(t.Id);
            t.Achieved = i;
            t.State = this.GetActivityGoalState(t.Goal, i)
        });
        this.AreaId = r.p6n;
        this.qkt = [];
        for (const n of r.cMs)
        {
            var t = new DailyActivityTaskItem_1.DailyActiveTaskData;
            e = (t.TaskId = n.s5n; t.CurrentProgress = n.lMs; t.TargetProgress = n.j6n; t.IsFunctionUnlock = n.bxs, n.dMs ? n.mMs ? t.TaskState = 3 : t.TaskState = 1 : t.TaskState = 2, ConfigManager_1.ConfigManager.DailyActivityConfig.GetActivityTaskConfigById(n.s5n));
            i = (t.Sort = e.SortRank, []);
            for (const s of e.TaskReward.entries()) i.push([
            {
                ItemId: s[0],
                IncId: 0
            }, s[1]]);
            t.RewardItemList = i;
            this.qkt.push(t)
        }
        this.SortTaskDataList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DailyActivityRefresh);
        this.EmitDailyActivityStateCheck()
    }
    UpdateDailyActivityData(t)
    {
        this.wkt = t?.wxs ?? 0;
        for (const r of t.xxs)
        {
            var e = this.bkt.get(r);
            e && (e.Achieved = !0; e.State = this.GetActivityGoalState(e.Goal, !0))
        }
        this.AreaId = t.p6n;
        for (const n of t.cMs)
        {
            var i = this.qkt.find(t => t.TaskId === n.s5n);
            i.CurrentProgress = n.lMs, n.dMs ? n.mMs ? i.TaskState = 3 : i.TaskState = 1 : i.TaskState = 2
        }
        this.SortTaskDataList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DailyActivityTaskUpdate);
        this.EmitDailyActivityStateCheck()
    }
    SortTaskDataList()
    {
        this.qkt.sort((t, e) => t.TaskState === e.TaskState ? t.Sort === e.Sort ? t.TaskId - e.TaskId : t.Sort - e.Sort : t.TaskState - e.TaskState)
    }
    GetActivityGoalState(t, e)
    {
        let i = 2;
        return e ? i = 3 : this.ActivityValue >= t && (i = 1), i
    }
    Okt()
    {
        if (!(this.wkt >= this.Bkt))
            for (const t of this.DailyActivityTaskList)
                if (1 === t.TaskState) return !0;
        return !1
    }
    kkt()
    {
        let t = !1;
        for (const e of this.bkt.entries())
            if (1 === e[1].State)
            {
                t = !0;
                break
            } return t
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
        let e = 0;
        var i = Array.from(this.DailyActivityGoalMap.keys());
        for (let t = i.length - 1; 0 <= t; t--)
        {
            var r = i[t];
            r = this.DailyActivityGoalMap.get(r);
            if (r && 1 === r.State)
            {
                e = t + 1;
                break
            }
        }
        return e
    }
}
exports.DailyActivityModel = DailyActivityModel;
//# sourceMappingURL=DailyActivityModel.js.map
