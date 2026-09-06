"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityRecommendModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
PERIOD_FILTER_TAB_TYPE = 3;
class ActivityRecommendModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.CurrentGroupId = 0;
        this.LatestBranch = 0;
        this.w$f = [];
        this.P$f = [];
        this.GHv = [];
        this.m50 = new Map;
        this.CJy = 0
    }
    OnInit()
    {
        return this.CurrentGroupId = ConfigManager_1.ConfigManager.ActivityRecommendConfig?.GetCurrentGroupId() ?? 0;
        this.LatestBranch = CommonParamById_1.configCommonParamById.GetIntConfig("LatestBranch") ?? 0;
        this.w$f = CommonParamById_1.configCommonParamById.GetIntArrayConfig("BranchOneMainQuest") ?? [];
        this.P$f = CommonParamById_1.configCommonParamById.GetIntArrayConfig("BranchTwoMainQuest") ?? [];
        this.GHv = CommonParamById_1.configCommonParamById.GetIntArrayConfig("BranchThreeMainQuest") ?? [], !0
    }
    OnClear()
    {
        return this.CurrentGroupId = 0;
        this.LatestBranch = 0;
        this.w$f = [];
        this.P$f = [];
        this.GHv = [];
        this.m50.clear(), !(this.CJy = 0)
    }
    SetRecommendFallback(e)
    {
        this.m50.clear();
        for (const t of e)
        {
            var i = t.w6n ?? 0;
            0 !== i && this.m50.set(i,
            {
                BeginShowTime: Number(MathUtils_1.MathUtils.LongToBigInt(t.wps)),
                BeginOpenTime: Number(MathUtils_1.MathUtils.LongToBigInt(t.Pps))
            })
        }
    }
    SetRedDotStartTimeLatest(e)
    {
        this.CJy = Number(MathUtils_1.MathUtils.LongToBigInt(e))
    }
    IsPeriodActivity(e)
    {
        return ((ModelManager_1.ModelManager.ActivityModel?.GetActivityById(e))?.LocalConfig?.FilterTabType ?? ConfigManager_1.ConfigManager.ActivityConfig?.GetActivityConfig(e)?.FilterTabType) === PERIOD_FILTER_TAB_TYPE
    }
    GetActivityPreOpenTime(e)
    {
        var i = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(e);
        if (!i)
        {
            i = this.m50.get(e);
            if (i && !(i.BeginShowTime <= TimeUtil_1.TimeUtil.GetServerTime())) return i.BeginOpenTime
        }
    }
    GetRecommendDataList()
    {
        var e = ConfigManager_1.ConfigManager.ActivityRecommendConfig;
        if (!e) return [];
        var i = {
            ActivityCurrentUnFinishedList: [],
            DailyUnFinishedList: [],
            WeeklyUnFinishedList: [],
            PeriodUnFinishedList: [],
            ActivityCurrentFinishedList: [],
            DailyFinishedList: [],
            WeeklyFinishedList: [],
            PeriodFinishedList: [],
            PreOpenList: []
        };
        for (const _ of e.GetRecommendListByGroup(this.CurrentGroupId)) this.whv(_, i);
        var t = (e, i) => e.Sort - i.Sort,
            {
                ActivityCurrentUnFinishedList: r,
                DailyUnFinishedList: a,
                WeeklyUnFinishedList: s,
                PeriodUnFinishedList: n,
                ActivityCurrentFinishedList: o,
                DailyFinishedList: h,
                WeeklyFinishedList: d,
                PeriodFinishedList: l,
                PreOpenList: M
            } = i;
        t = (r.sort(t), a.sort(t), s.sort(t), n.sort(t), o.sort(t), h.sort(t), d.sort(t), l.sort(t), M.sort((e, i) => e.PreOpenTime !== i.PreOpenTime ? e.PreOpenTime - i.PreOpenTime : e.Sort - i.Sort), [...r.map(e => e.Id), ...a.map(e => e.Id), ...s.map(e => e.Id), ...n.map(e => e.Id)]);
        r = [...e.GetRecommendByType(4)].sort((e, i) =>
        {
            return e.Sort !== i.Sort ? e.Sort - i.Sort : (e = ModelManager_1.ModelManager.ExploreProgressModel.GetExploreAreaData(e.JumpParam); i = ModelManager_1.ModelManager.ExploreProgressModel.GetExploreAreaData(i.JumpParam), (e?.GetProgress() ?? 0) - (i?.GetProgress() ?? 0))
        }).find(e => !ModelManager_1.ModelManager.ExploreProgressModel.GetExploreAreaData(e.JumpParam)?.IsReachMaxProgress);
        return r && t.push(r.Id), t.push(...M.map(e => e.Id), ...o.map(e => e.Id), ...h.map(e => e.Id), ...d.map(e => e.Id), ...l.map(e => e.Id)), t
    }
    whv(e, i)
    {
        switch (e.Type)
        {
            case 5:
                this.bhv(e, i);
                break;
            case 6:
                this.Phv(e, i);
                break;
            case 2:
            case 3:
                this.Ahv(e, i)
        }
    }
    bhv(e, i)
    {
        ModelManager_1.ModelManager.FunctionModel?.IsOpen(10023005) && (ModelManager_1.ModelManager.DailyActivityModel?.CheckIsFinish() ?? !1 ? i.DailyFinishedList : i.DailyUnFinishedList).push(e)
    }
    Phv(e, i)
    {
        var t = ModelManager_1.ModelManager.FunctionModel?.IsOpen(10155) ?? !1;
        r = ModelManager_1.ModelManager.WeeklyChallengeModel?.WeeklyConfigId ?? 0;
        t && 0 !== r && (ModelManager_1.ModelManager.WeeklyChallengeModel?.CheckIsFinish() ?? !1 ? i.WeeklyFinishedList : i.WeeklyUnFinishedList).push(e)
    }
    Ahv(e, i)
    {
        var t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e.JumpParam);
        t && t.CheckIfInShowTime() ? (t = !!t.FinishShowState, (this.IsPeriodActivity(e.JumpParam) ? t ? i.PeriodFinishedList : i.PeriodUnFinishedList : t ? i.ActivityCurrentFinishedList : i.ActivityCurrentUnFinishedList).push(e)) : void 0 !== (t = this.GetActivityPreOpenTime(e.JumpParam)) && i.PreOpenList.push(
        {
            Id: e.Id,
            Sort: e.Sort,
            PreOpenTime: t
        })
    }
    GetCurrentMainLineQuest()
    {
        var r = ModelManager_1.ModelManager.QuestNewModel.GetQuestsByType(1);
        if (0 < r.length)
        {
            let e = 0;
            i = 0;
            t = 0;
            for (const o of r)
            {
                var a = this.w$f.includes(o.Id);
                s = this.P$f.includes(o.Id);
                n = this.GHv.includes(o.Id);
                if (!a && !s && !n) return o.Id;
                n && (t = o.Id), s && (i = o.Id), a && (e = o.Id)
            }
            return t ? t : i || e
        }
        return 0
    }
    GetCurrentMainLineBranch()
    {
        var e = ModelManager_1.ModelManager.QuestNewModel.GetQuestsByType(1);
        return 0 < e.length ? this.qHv(e.map(e => e.Id)) : this.qHv(ModelManager_1.ModelManager.QuestNewModel.FinishedMainQuests)
    }
    qHv(e)
    {
        let i = 1;
        for (const t of e)
            if (!this.w$f.includes(t))
                if (this.P$f.includes(t)) i = Math.max(i, 2);
                else
                {
                    if (!this.GHv.includes(t)) return this.LatestBranch;
                    i = Math.max(i, 3)
                } return i
    }
    GetDropPreviewRewardItemListForPreview(e)
    {
        var i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(e);
        t = [];
        if (i && 0 < i.DropPreview.size)
            for (var [r, a] of i.DropPreview) t.push([
            {
                IncId: 0,
                ItemId: r
            }, a]);
        else Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 96, "活动推荐->掉落包预览道具不存在", ["dropId:", e]);
        return t
    }
    IsEntryFirstClickRedDotShow()
    {
        var e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_ActivityRecommend2)?.Get() ?? 0;
        i = this.CJy;
        return e !== i && 0 < i
    }
    MarkEntryFirstClickRead()
    {
        var e;
        this.CJy <= 0 || (e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_ActivityRecommend2))?.Get() !== this.CJy && e?.Set(this.CJy)
    }
}
exports.ActivityRecommendModel = ActivityRecommendModel;
//# sourceMappingURL=ActivityRecommendModel.js.map
