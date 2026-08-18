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
        this.gGv = [];
        this.c50 = new Map
    }
    OnInit()
    {
        return this.CurrentGroupId = ConfigManager_1.ConfigManager.ActivityRecommendConfig?.GetCurrentGroupId() ?? 0;
        this.LatestBranch = CommonParamById_1.configCommonParamById.GetIntConfig("LatestBranch") ?? 0;
        this.w$f = CommonParamById_1.configCommonParamById.GetIntArrayConfig("BranchOneMainQuest") ?? [];
        this.P$f = CommonParamById_1.configCommonParamById.GetIntArrayConfig("BranchTwoMainQuest") ?? [];
        this.gGv = CommonParamById_1.configCommonParamById.GetIntArrayConfig("BranchThreeMainQuest") ?? [], !0
    }
    OnClear()
    {
        return this.CurrentGroupId = 0;
        this.LatestBranch = 0;
        this.w$f = [];
        this.P$f = [];
        this.gGv = [];
        this.c50.clear(), !0
    }
    SetRecommendFallback(e)
    {
        this.c50.clear();
        for (const r of e)
        {
            var i = r.w6n ?? 0;
            0 !== i && this.c50.set(i,
            {
                BeginShowTime: Number(MathUtils_1.MathUtils.LongToBigInt(r.wps)),
                BeginOpenTime: Number(MathUtils_1.MathUtils.LongToBigInt(r.Pps))
            })
        }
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
            i = this.c50.get(e);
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
        for (const _ of e.GetRecommendListByGroup(this.CurrentGroupId)) this.pnv(_, i);
        var r = (e, i) => e.Sort - i.Sort,
            {
                ActivityCurrentUnFinishedList: t,
                DailyUnFinishedList: a,
                WeeklyUnFinishedList: n,
                PeriodUnFinishedList: s,
                ActivityCurrentFinishedList: o,
                DailyFinishedList: h,
                WeeklyFinishedList: d,
                PeriodFinishedList: l,
                PreOpenList: M
            } = i;
        r = (t.sort(r), a.sort(r), n.sort(r), s.sort(r), o.sort(r), h.sort(r), d.sort(r), l.sort(r), M.sort((e, i) => e.PreOpenTime !== i.PreOpenTime ? e.PreOpenTime - i.PreOpenTime : e.Sort - i.Sort), [...t.map(e => e.Id), ...a.map(e => e.Id), ...n.map(e => e.Id), ...s.map(e => e.Id)]);
        t = [...e.GetRecommendByType(4)].sort((e, i) =>
        {
            return e.Sort !== i.Sort ? e.Sort - i.Sort : (e = ModelManager_1.ModelManager.ExploreProgressModel.GetExploreAreaData(e.JumpParam); i = ModelManager_1.ModelManager.ExploreProgressModel.GetExploreAreaData(i.JumpParam), (e?.GetProgress() ?? 0) - (i?.GetProgress() ?? 0))
        }).find(e => !ModelManager_1.ModelManager.ExploreProgressModel.GetExploreAreaData(e.JumpParam)?.IsReachMaxProgress);
        return t && r.push(t.Id), r.push(...M.map(e => e.Id), ...o.map(e => e.Id), ...h.map(e => e.Id), ...d.map(e => e.Id), ...l.map(e => e.Id)), r
    }
    pnv(e, i)
    {
        switch (e.Type)
        {
            case 5:
                this.vnv(e, i);
                break;
            case 6:
                this.ynv(e, i);
                break;
            case 2:
            case 3:
                this.Snv(e, i)
        }
    }
    vnv(e, i)
    {
        ModelManager_1.ModelManager.FunctionModel?.IsOpen(10023005) && (ModelManager_1.ModelManager.DailyActivityModel?.CheckIsFinish() ?? !1 ? i.DailyFinishedList : i.DailyUnFinishedList).push(e)
    }
    ynv(e, i)
    {
        var r = ModelManager_1.ModelManager.FunctionModel?.IsOpen(10155) ?? !1;
        t = ModelManager_1.ModelManager.WeeklyChallengeModel?.WeeklyConfigId ?? 0;
        r && 0 !== t && (ModelManager_1.ModelManager.WeeklyChallengeModel?.CheckIsFinish() ?? !1 ? i.WeeklyFinishedList : i.WeeklyUnFinishedList).push(e)
    }
    Snv(e, i)
    {
        var r = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e.JumpParam);
        r && r.CheckIfInShowTime() ? (r = !!r.FinishShowState, (this.IsPeriodActivity(e.JumpParam) ? r ? i.PeriodFinishedList : i.PeriodUnFinishedList : r ? i.ActivityCurrentFinishedList : i.ActivityCurrentUnFinishedList).push(e)) : void 0 !== (r = this.GetActivityPreOpenTime(e.JumpParam)) && i.PreOpenList.push(
        {
            Id: e.Id,
            Sort: e.Sort,
            PreOpenTime: r
        })
    }
    GetCurrentMainLineQuest()
    {
        var t = ModelManager_1.ModelManager.QuestNewModel.GetQuestsByType(1);
        if (0 < t.length)
        {
            let e = 0;
            i = 0;
            r = 0;
            for (const o of t)
            {
                var a = this.w$f.includes(o.Id);
                n = this.P$f.includes(o.Id);
                s = this.gGv.includes(o.Id);
                if (!a && !n && !s) return o.Id;
                s && (r = o.Id), n && (i = o.Id), a && (e = o.Id)
            }
            return r ? r : i || e
        }
        return 0
    }
    GetCurrentMainLineBranch()
    {
        var e = ModelManager_1.ModelManager.QuestNewModel.GetQuestsByType(1);
        return 0 < e.length ? this.fGv(e.map(e => e.Id)) : this.fGv(ModelManager_1.ModelManager.QuestNewModel.FinishedMainQuests)
    }
    fGv(e)
    {
        let i = 1;
        for (const r of e)
            if (!this.w$f.includes(r))
                if (this.P$f.includes(r)) i = Math.max(i, 2);
                else
                {
                    if (!this.gGv.includes(r)) return this.LatestBranch;
                    i = Math.max(i, 3)
                } return i
    }
    GetDropPreviewRewardItemListForPreview(e)
    {
        var i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(e);
        r = [];
        if (i && 0 < i.DropPreview.size)
            for (var [t, a] of i.DropPreview) r.push([
            {
                IncId: 0,
                ItemId: t
            }, a]);
        else Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 96, "活动推荐->掉落包预览道具不存在", ["dropId:", e]);
        return r
    }
    IsEntryFirstClickRedDotShow()
    {
        return !ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_ActivityRecommend)?.Get()
    }
    MarkEntryFirstClickRead()
    {
        var e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_ActivityRecommend);
        e?.Get() || e?.Set(!0)
    }
}
exports.ActivityRecommendModel = ActivityRecommendModel;
//# sourceMappingURL=ActivityRecommendModel.js.map
