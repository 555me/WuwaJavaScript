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
        this.C50 = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime") ?? "";
        this.Hjv = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityPreOpenTime_002") ?? ""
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
        return ConfigManager_1.ConfigManager.ActivityRecommendConfig?.GetRecommend(ActivityRecommendDefine_1.MAIN_QUEST_ITEM_ID) ? (e = ModelManager_1.ModelManager.ActivityRecommendModel) ? 0 === (e = e.GetCurrentMainLineQuest()) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 96, "[活动推荐] 主线推荐项不可用：当前没有可用主线任务（已完结或未开启）"), !1) : (t = ModelManager_1.ModelManager.QuestNewModel?.GetQuest(e)) ? void 0 === t.ChapterId ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 96, "[活动推荐] 主线推荐项不可用：当前主线任务章节ID不可用", ["currentQuestId", e]), !1) : (t = ModelManager_1.ModelManager.QuestNewModel?.GetQuestState(e) ?? 0) <= 1 ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 96, "[活动推荐] 主线推荐项不可用：当前主线任务状态不可用", ["currentQuestId", e]), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 96, "[活动推荐] 主线推荐项可用", ["currentQuestId", e], ["questState", t]), !0) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 96, "[活动推荐] 主线推荐项不可用：QuestNewModel 取不到当前主线任务数据", ["currentQuestId", e]), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 96, "[活动推荐] 主线推荐项不可用：ActivityRecommendModel 未初始化"), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 96, "[活动推荐] 主线推荐项不可用：缺少 ActivityRecommend 配置", ["MAIN_QUEST_ITEM_ID", ActivityRecommendDefine_1.MAIN_QUEST_ITEM_ID]), !1)
    }
    GetItemDisplayData(e)
    {
        var t = ConfigManager_1.ConfigManager.ActivityRecommendConfig?.GetRecommend(e);
        if (t) switch (t.Type)
        {
            case 1:
                return this.p50(e, t.JumpParam);
            case 4:
                return this.v50(e; t.ShowReward);
            case 2:
                return this.y50(e, t.JumpParam; t.ShowReward);
            case 3:
                return this.S50(e, t.JumpParam; t.ShowReward);
            case 5:
                return this.Dhv(e; t.ShowReward);
            case 6:
                return this.xhv(e; t.ShowReward);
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
            switch (this.JHv(i, e, t.JumpParam), i)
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
    JHv(e, t, i)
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
    p50(e, t)
    {
        var i = ModelManager_1.ModelManager.ActivityRecommendModel;
        r = i.GetCurrentMainLineQuest();
        n = 0 === r;
        o = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_Regress_MainQuest");
        if (n) return {
            Id: e,
            Type: 1,
            Title: MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Recall_Main_Task_Finish") ?? "",
            IconSource: 1,
            IconSpritePath: o,
            RewardList: [],
            ShowJumpBtn: !1,
            ShowPreOpenBtn: !1,
            ShowLockedBtn: !1,
            ShowDownMask: !1,
            IsMainQuestFinished: !0,
            IsBigIcon: !1
        };
        n = ModelManager_1.ModelManager.QuestNewModel.GetQuest(r);
        if (!n) return {
            Id: e,
            Type: 1,
            Title: "",
            IconSource: 1,
            IconSpritePath: o,
            RewardList: [],
            ShowJumpBtn: !1,
            ShowPreOpenBtn: !1,
            ShowLockedBtn: !1,
            ShowDownMask: !1,
            IsMainQuestFinished: !1,
            IsBigIcon: !1
        };
        var a = ConfigManager_1.ConfigManager.QuestNewConfig.GetChapterConfig(n.ChapterId);
        g = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(a?.ChapterName ?? "") ?? "";
        a = {
            Key: "QuestChapterText",
            Args: [MultiTextLang_1.configMultiTextLang.GetLocalTextNew(a?.ChapterNum ?? "") ?? "", MultiTextLang_1.configMultiTextLang.GetLocalTextNew(a?.SectionNum ?? "") ?? ""]
        };
        n = n.RewardId;
        let _;
        _ = void 0 === n ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Activity", 96, "[活动推荐] 当前主线任务奖励ID不可用", ["currentQuestId", r]), []) : i.GetDropPreviewRewardItemListForPreview(n);
        r = !!t && ModelManager_1.ModelManager.ActivityModel.IsActivityOpen(t);
        n = i.GetCurrentMainLineBranch() < i.LatestBranch && r;
        return {
            Id: e,
            Type: 1,
            Title: g,
            SubTitle: a,
            IconSource: 1,
            IconSpritePath: o,
            RewardList: _,
            ShowJumpBtn: !n,
            ShowPreOpenBtn: n,
            ShowLockedBtn: !1,
            ShowDownMask: !1,
            IsMainQuestFinished: !1,
            IsBigIcon: !1
        }
    }
    y50(e, t, i)
    {
        var r, n, o, a, g;
        _ = ModelManager_1.ModelManager.ActivityModel.GetActivityById(t);
        return _?.LocalConfig ? (r = this.M50(_.LocalConfig.TabTexture); n = ModelManager_1.ModelManager.ActivityRecommendModel.IsPeriodActivity(t) ? this.Hjv : this.C50; n = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(_.EndShowTime, n) ?? ""; o = this.E50(_.LocalConfig.ShowActTypeIds); a = _.LocalConfig.Title; a = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(a) ?? ""; _ = !!_.FinishShowState; g = ModelManager_1.ModelManager.ActivityRecommendModel.GetDropPreviewRewardItemListForPreview(i),
        {
            Id: e,
            Type: 2,
            Title: a,
            IconSource: r ? 2 : 0,
            IconTexturePath: r,
            Tag:
            {
                Style: 1,
                Text: n,
                BgSpritePath: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_OverViewBgA"),
                IconSpritePath: o,
                IconColor: ActivityRecommendDefine_1.recommendYellowColor
            },
            RewardList: g,
            ShowJumpBtn: !_,
            ShowPreOpenBtn: !1,
            ShowLockedBtn: !1,
            ShowDownMask: _,
            IsMainQuestFinished: !1,
            IsBigIcon: !1
        }) : this.I50(e, t, i, 2)
    }
    S50(e, t, i)
    {
        var r, n, o, a, g;
        _ = ModelManager_1.ModelManager.ActivityModel.GetActivityById(t);
        return _?.LocalConfig ? (r = this.M50(_.LocalConfig.TabTexture); n = this.E50(_.LocalConfig.ShowActTypeIds); o = _.LocalConfig.Title; o = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(o) ?? ""; a = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Regress_Recommend_Tag_NormalActivity") ?? ""; _ = !!_.FinishShowState; g = ModelManager_1.ModelManager.ActivityRecommendModel.GetDropPreviewRewardItemListForPreview(i),
        {
            Id: e,
            Type: 3,
            Title: o,
            IconSource: r ? 2 : 0,
            IconTexturePath: r,
            Tag:
            {
                Style: 2,
                Text: a,
                BgSpritePath: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_OverViewBgA"),
                IconSpritePath: n,
                IconColor: ActivityRecommendDefine_1.recommendYellowColor
            },
            RewardList: g,
            ShowJumpBtn: !_,
            ShowPreOpenBtn: !1,
            ShowLockedBtn: !1,
            ShowDownMask: _,
            IsMainQuestFinished: !1,
            IsBigIcon: !1
        }) : this.I50(e, t, i, 3)
    }
    v50(e, t)
    {
        var i, r, n, o, a;
        g = ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController?.GetFirstUnlockArea();
        if (g) return i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_Regress_Area");
        r = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_OverViewBgB");
        n = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_Regress_Tag_Area");
        o = g.GetProgress() ?? 0;
        a = g.IsReachMaxProgress;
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
                    Args: [o + "%"]
                },
                BgSpritePath: r,
                IconSpritePath: n,
                IconColor: ActivityRecommendDefine_1.recommendBlueColor
            },
            RewardList: t,
            ShowJumpBtn: !a,
            ShowPreOpenBtn: !1,
            ShowLockedBtn: !1,
            ShowDownMask: a,
            IsMainQuestFinished: !1,
            IsBigIcon: !1
        }
    }
    Dhv(e, t)
    {
        var i = ConfigManager_1.ConfigManager.ActivityRecommendConfig?.GetRecommend(e);
        r = ModelManager_1.ModelManager.DailyActivityModel;
        n = r.CheckIsFinish();
        r = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(r.DayEndTime; this.Hjv) ?? "";
        o = i?.Icon ?? "";
        a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_OverViewBgA");
        g = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconTab09");
        i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i?.Title ?? "") ?? "";
        t = ModelManager_1.ModelManager.ActivityRecommendModel.GetDropPreviewRewardItemListForPreview(t);
        return {
            Id: e,
            Type: 5,
            Title: i,
            IconSource: o ? 1 : 0,
            IconSpritePath: o,
            Tag:
            {
                Style: 1,
                Text: r,
                BgSpritePath: a,
                IconSpritePath: g,
                IconColor: ActivityRecommendDefine_1.recommendYellowColor
            },
            RewardList: t,
            ShowJumpBtn: !n,
            ShowPreOpenBtn: !1,
            ShowLockedBtn: !1,
            ShowDownMask: n,
            IsMainQuestFinished: !1,
            IsBigIcon: !0
        }
    }
    xhv(e, t)
    {
        var i = ConfigManager_1.ConfigManager.ActivityRecommendConfig?.GetRecommend(e);
        r = ModelManager_1.ModelManager.WeeklyChallengeModel;
        n = r.CheckIsFinish();
        r = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(r.WeeklyEndTime; this.Hjv) ?? "";
        o = i?.Icon ?? "";
        a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_OverViewBgA");
        g = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconTab09");
        i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i?.Title ?? "") ?? "";
        t = ModelManager_1.ModelManager.ActivityRecommendModel.GetDropPreviewRewardItemListForPreview(t);
        return {
            Id: e,
            Type: 6,
            Title: i,
            IconSource: o ? 1 : 0,
            IconSpritePath: o,
            Tag:
            {
                Style: 1,
                Text: r,
                BgSpritePath: a,
                IconSpritePath: g,
                IconColor: ActivityRecommendDefine_1.recommendYellowColor
            },
            RewardList: t,
            ShowJumpBtn: !n,
            ShowPreOpenBtn: !1,
            ShowLockedBtn: !1,
            ShowDownMask: n,
            IsMainQuestFinished: !1,
            IsBigIcon: !0
        }
    }
    I50(e, t, i, r)
    {
        var n = ModelManager_1.ModelManager.ActivityRecommendModel?.GetActivityPreOpenTime(t);
        if (void 0 !== n)
        {
            var o, a, g;
            t = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityConfig(t);
            if (t) return o = this.M50(t.TabTexture);
            a = this.E50(t.ShowActTypeIds);
            t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Title) ?? "";
            g = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityPreOpenTime_001") ?? "";
            n = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(n, g) ?? "";
            g = ModelManager_1.ModelManager.ActivityRecommendModel.GetDropPreviewRewardItemListForPreview(i),
            {
                Id: e,
                Type: r,
                Title: t,
                IconSource: o ? 2 : 0,
                IconTexturePath: o,
                Tag:
                {
                    Style: 1,
                    Text: n,
                    BgSpritePath: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_OverViewBgC"),
                    IconSpritePath: a,
                    IconColor: ActivityRecommendDefine_1.recommendGreenColor
                },
                RewardList: g,
                ShowJumpBtn: !1,
                ShowPreOpenBtn: !1,
                ShowLockedBtn: !0,
                ShowDownMask: !1,
                IsMainQuestFinished: !1,
                IsBigIcon: !1
            }
        }
    }
    M50(e)
    {
        if (e && 0 !== e.length) return 2 <= e.length ? e[0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? 0 : 1] : e[0]
    }
    E50(e)
    {
        if (e && 0 !== e.length) return ConfigManager_1.ConfigManager.ActivityConfig.GetActivityTitleTags(e[0])?.TogIcon
    }
}
exports.ActivityRecommendViewModel = ActivityRecommendViewModel;
//# sourceMappingURL=ActivityRecommendViewModel.js.map
