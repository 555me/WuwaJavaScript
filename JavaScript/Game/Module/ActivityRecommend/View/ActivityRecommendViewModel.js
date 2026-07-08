"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityRecommendViewModel = void 0;
const Log_1 = require("../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
ActivityRegressController_1 = require("../../Activity/ActivityContent/Regress/ActivityRegressController");
ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
LogReportController_1 = require("../../LogReport/LogReportController");
LogReportDefine_1 = require("../../LogReport/LogReportDefine");
ActivityRecommendDefine_1 = require("../ActivityRecommendDefine");
class ActivityRecommendViewModel
{
    constructor()
    {
        this.PV0 = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime") ?? "";
        this.NRv = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityPreOpenTime_002") ?? ""
    }
    GetRecommendIdList()
    {
        return ModelManager_1.ModelManager.ActivityRecommendModel?.GetRecommendDataList() ?? []
    }
    GetMainQuestItemId()
    {
        return ActivityRecommendDefine_1.MAIN_QUEST_ITEM_ID
    }
    IsMainQuestAvailable()
    {
        var e, t;
        return ConfigManager_1.ConfigManager.ActivityRecommendConfig?.GetRecommend(ActivityRecommendDefine_1.MAIN_QUEST_ITEM_ID) ? (e = ModelManager_1.ModelManager.ActivityRecommendModel) ? 0 === (e = e.GetCurrentMainLineQuest()) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[活动推荐] 主线推荐项不可用：当前没有可用主线任务（已完结或未开启）"), !1) : (t = ModelManager_1.ModelManager.QuestNewModel?.GetQuest(e)) ? void 0 === t.ChapterId ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[活动推荐] 主线推荐项不可用：当前主线任务章节ID不可用", ["currentQuestId", e]), !1) : (t = ModelManager_1.ModelManager.QuestNewModel?.GetQuestState(e) ?? 0) <= 1 ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[活动推荐] 主线推荐项不可用：当前主线任务状态不可用", ["currentQuestId", e]), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[活动推荐] 主线推荐项可用", ["currentQuestId", e], ["questState", t]), !0) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[活动推荐] 主线推荐项不可用：QuestNewModel 取不到当前主线任务数据", ["currentQuestId", e]), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[活动推荐] 主线推荐项不可用：ActivityRecommendModel 未初始化"), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[活动推荐] 主线推荐项不可用：缺少 ActivityRecommend 配置", ["MAIN_QUEST_ITEM_ID", ActivityRecommendDefine_1.MAIN_QUEST_ITEM_ID]), !1)
    }
    GetItemDisplayData(e)
    {
        var t = ConfigManager_1.ConfigManager.ActivityRecommendConfig?.GetRecommend(e);
        if (t) switch (t.Type)
        {
            case 1:
                return this.AV0(e, t.JumpParam);
            case 4:
                return this.UV0(e; t.ShowReward);
            case 2:
                return this.DV0(e, t.JumpParam; t.ShowReward);
            case 3:
                return this.xV0(e, t.JumpParam; t.ShowReward);
            case 5:
                return this.Dov(e; t.ShowReward);
            case 6:
                return this.xov(e; t.ShowReward);
            default:
                return
        }
    }
    OnClickJump(e)
    {
        var t = ConfigManager_1.ConfigManager.ActivityRecommendConfig?.GetRecommend(e);
        if (t)
        {
            var i = t.Type;
            switch (this.rRv(i, e, t.JumpParam), i)
            {
                case 1:
                    var r = ModelManager_1.ModelManager.ActivityRecommendModel?.GetCurrentMainLineQuest() ?? 0;
                    0 !== r && UiManager_1.UiManager.OpenView("QuestView", r);
                    break;
                case 4:
                    ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController?.ExploreJump();
                    break;
                case 2:
                case 3:
                    this.d7t(t.JumpParam);
                    break;
                case 5:
                    ControllerHolder_1.ControllerHolder.AdventureGuideController.OpenGuideView("DailyActivityTabView");
                    break;
                case 6:
                    ControllerHolder_1.ControllerHolder.AdventureGuideController.OpenGuideView("DailyActivityTabView", 2)
            }
        }
    }
    rRv(e, t, i)
    {
        var e = 2 === e || 3 === e;
        r = new LogReportDefine_1.ActivityRecommendGotoLogEvent;
        r.i_task_type = e ? 2 : 1;
        r.i_goto_id = e ? i : t, LogReportController_1.LogReportController.LogReport(r)
    }
    OnClickPreOpen(e)
    {
        e = ConfigManager_1.ConfigManager.ActivityRecommendConfig?.GetRecommend(e);
        e && this.d7t(e.JumpParam)
    }
    d7t(e)
    {
        ActivityRegressController_1.ActivityRegressController.RegressStartJumpToActivity(() =>
        {
            ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(e)
        })
    }
    AV0(e, t)
    {
        var i;
        r = ModelManager_1.ModelManager.ActivityRecommendModel;
        n = r.GetCurrentMainLineQuest();
        a = 0 === n;
        o = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_Regress_MainQuest");
        return a ?
        {
            Id: e,
            Type: 1,
            Title: MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Recall_Main_Task_Finish") ?? "",
            IconSource: 1,
            IconSpritePath: o,
            RewardList: [],
            ShowJumpBtn: !1,
            ShowPreOpenBtn: !1,
            ShowDownMask: !1,
            IsMainQuestFinished: !0,
            IsBigIcon: !1
        } : (a = ModelManager_1.ModelManager.QuestNewModel.GetQuest(n)) ? (n = ConfigManager_1.ConfigManager.QuestNewConfig.GetChapterConfig(a.ChapterId); i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(n?.ChapterName ?? "") ?? ""; n = {
            Key: "QuestChapterText",
            Args: [MultiTextLang_1.configMultiTextLang.GetLocalTextNew(n?.ChapterNum ?? "") ?? "", MultiTextLang_1.configMultiTextLang.GetLocalTextNew(n?.SectionNum ?? "") ?? ""]
        }; a = r.GetDropPreviewRewardItemListForPreview(a.RewardId); t = !!t && ModelManager_1.ModelManager.ActivityModel.IsActivityOpen(t),
        {
            Id: e,
            Type: 1,
            Title: i,
            SubTitle: n,
            IconSource: 1,
            IconSpritePath: o,
            RewardList: a,
            ShowJumpBtn: !(i = r.GetCurrentMainLineBranch() < r.LatestBranch && t),
            ShowPreOpenBtn: i,
            ShowDownMask: !1,
            IsMainQuestFinished: !1,
            IsBigIcon: !1
        }) :
        {
            Id: e,
            Type: 1,
            Title: "",
            IconSource: 1,
            IconSpritePath: o,
            RewardList: [],
            ShowJumpBtn: !1,
            ShowPreOpenBtn: !1,
            ShowDownMask: !1,
            IsMainQuestFinished: !1,
            IsBigIcon: !1
        }
    }
    DV0(e, t, i)
    {
        var r, n, a, o, g;
        _ = ModelManager_1.ModelManager.ActivityModel.GetActivityById(t);
        return _?.LocalConfig ? (r = this.BV0(_.LocalConfig.TabTexture); n = ModelManager_1.ModelManager.ActivityRecommendModel.IsPeriodActivity(t) ? this.NRv : this.PV0; n = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(_.EndShowTime, n) ?? ""; a = this.kV0(_.LocalConfig.ShowActTypeIds); o = _.LocalConfig.Title; o = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(o) ?? ""; _ = !!_.FinishShowState; g = ModelManager_1.ModelManager.ActivityRecommendModel.GetDropPreviewRewardItemListForPreview(i),
        {
            Id: e,
            Type: 2,
            Title: o,
            IconSource: r ? 2 : 0,
            IconTexturePath: r,
            Tag:
            {
                Style: 1,
                Text: n,
                BgSpritePath: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_OverViewBgA"),
                IconSpritePath: a,
                IconColor: ActivityRecommendDefine_1.recommendYellowColor
            },
            RewardList: g,
            ShowJumpBtn: !_,
            ShowPreOpenBtn: !1,
            ShowDownMask: _,
            IsMainQuestFinished: !1,
            IsBigIcon: !1
        }) : this.qV0(e, t, i, 2)
    }
    xV0(e, t, i)
    {
        var r, n, a, o, g;
        _ = ModelManager_1.ModelManager.ActivityModel.GetActivityById(t);
        return _?.LocalConfig ? (r = this.BV0(_.LocalConfig.TabTexture); n = this.kV0(_.LocalConfig.ShowActTypeIds); a = _.LocalConfig.Title; a = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(a) ?? ""; o = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Regress_Recommend_Tag_NormalActivity") ?? ""; _ = !!_.FinishShowState; g = ModelManager_1.ModelManager.ActivityRecommendModel.GetDropPreviewRewardItemListForPreview(i),
        {
            Id: e,
            Type: 3,
            Title: a,
            IconSource: r ? 2 : 0,
            IconTexturePath: r,
            Tag:
            {
                Style: 2,
                Text: o,
                BgSpritePath: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_OverViewBgA"),
                IconSpritePath: n,
                IconColor: ActivityRecommendDefine_1.recommendYellowColor
            },
            RewardList: g,
            ShowJumpBtn: !_,
            ShowPreOpenBtn: !1,
            ShowDownMask: _,
            IsMainQuestFinished: !1,
            IsBigIcon: !1
        }) : this.qV0(e, t, i, 3)
    }
    UV0(e, t)
    {
        var i, r, n, a, o;
        g = ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController?.GetFirstUnlockArea();
        if (g) return i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_Regress_Area");
        r = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_OverViewBgB");
        n = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_Regress_Tag_Area");
        a = g.GetProgress() ?? 0;
        o = g.IsReachMaxProgress;
        t = ModelManager_1.ModelManager.ActivityRecommendModel.GetDropPreviewRewardItemListForPreview(t),
        {
            Id: e,
            Type: 4,
            Title: MultiTextLang_1.configMultiTextLang.GetLocalTextNew(g.GetNameId()) ?? "",
            IconSource: 1,
            IconSpritePath: i,
            Tag:
            {
                Style: 3,
                TextLocalize:
                {
                    Key: "Regress_Recommend_Tag_Area",
                    Args: [a + "%"]
                },
                BgSpritePath: r,
                IconSpritePath: n,
                IconColor: ActivityRecommendDefine_1.recommendBlueColor
            },
            RewardList: t,
            ShowJumpBtn: !o,
            ShowPreOpenBtn: !1,
            ShowDownMask: o,
            IsMainQuestFinished: !1,
            IsBigIcon: !1
        }
    }
    Dov(e, t)
    {
        var i = ConfigManager_1.ConfigManager.ActivityRecommendConfig?.GetRecommend(e);
        r = ModelManager_1.ModelManager.DailyActivityModel;
        n = r.CheckIsFinish();
        r = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(r.DayEndTime; this.NRv) ?? "";
        a = i?.Icon ?? "";
        o = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_OverViewBgA");
        g = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconTab09");
        i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i?.Title ?? "") ?? "";
        t = ModelManager_1.ModelManager.ActivityRecommendModel.GetDropPreviewRewardItemListForPreview(t);
        return {
            Id: e,
            Type: 5,
            Title: i,
            IconSource: a ? 1 : 0,
            IconSpritePath: a,
            Tag:
            {
                Style: 1,
                Text: r,
                BgSpritePath: o,
                IconSpritePath: g,
                IconColor: ActivityRecommendDefine_1.recommendYellowColor
            },
            RewardList: t,
            ShowJumpBtn: !n,
            ShowPreOpenBtn: !1,
            ShowDownMask: n,
            IsMainQuestFinished: !1,
            IsBigIcon: !0
        }
    }
    xov(e, t)
    {
        var i = ConfigManager_1.ConfigManager.ActivityRecommendConfig?.GetRecommend(e);
        r = ModelManager_1.ModelManager.WeeklyChallengeModel;
        n = r.CheckIsFinish();
        r = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(r.WeeklyEndTime; this.NRv) ?? "";
        a = i?.Icon ?? "";
        o = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_OverViewBgA");
        g = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconTab09");
        i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i?.Title ?? "") ?? "";
        t = ModelManager_1.ModelManager.ActivityRecommendModel.GetDropPreviewRewardItemListForPreview(t);
        return {
            Id: e,
            Type: 6,
            Title: i,
            IconSource: a ? 1 : 0,
            IconSpritePath: a,
            Tag:
            {
                Style: 1,
                Text: r,
                BgSpritePath: o,
                IconSpritePath: g,
                IconColor: ActivityRecommendDefine_1.recommendYellowColor
            },
            RewardList: t,
            ShowJumpBtn: !n,
            ShowPreOpenBtn: !1,
            ShowDownMask: n,
            IsMainQuestFinished: !1,
            IsBigIcon: !0
        }
    }
    qV0(e, t, i, r)
    {
        var n = ModelManager_1.ModelManager.ActivityRecommendModel?.GetActivityPreOpenTime(t);
        if (void 0 !== n)
        {
            var a, o, g;
            t = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityConfig(t);
            if (t) return a = this.BV0(t.TabTexture);
            o = this.kV0(t.ShowActTypeIds);
            t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Title) ?? "";
            g = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityPreOpenTime_001") ?? "";
            n = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(n, g) ?? "";
            g = ModelManager_1.ModelManager.ActivityRecommendModel.GetDropPreviewRewardItemListForPreview(i),
            {
                Id: e,
                Type: r,
                Title: t,
                IconSource: a ? 2 : 0,
                IconTexturePath: a,
                Tag:
                {
                    Style: 1,
                    Text: n,
                    BgSpritePath: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_OverViewBgC"),
                    IconSpritePath: o,
                    IconColor: ActivityRecommendDefine_1.recommendGreenColor
                },
                RewardList: g,
                ShowJumpBtn: !1,
                ShowPreOpenBtn: !1,
                ShowDownMask: !1,
                IsMainQuestFinished: !1,
                IsBigIcon: !1
            }
        }
    }
    BV0(e)
    {
        if (e && 0 !== e.length) return 2 <= e.length ? e[0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? 0 : 1] : e[0]
    }
    kV0(e)
    {
        if (e && 0 !== e.length) return ConfigManager_1.ConfigManager.ActivityConfig.GetActivityTitleTags(e[0])?.TogIcon
    }
}
exports.ActivityRecommendViewModel = ActivityRecommendViewModel;
//# sourceMappingURL=ActivityRecommendViewModel.js.map
