"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DirectTrainSubActivityViewModel = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiManager_1 = require("../../../../../Ui/UiManager");
LogReportController_1 = require("../../../../LogReport/LogReportController");
LogReportDefine_1 = require("../../../../LogReport/LogReportDefine");
ConditionGroupData_1 = require("../../../ConditionGroupData");
ActivityDirectTrainHelper_1 = require("../ActivityDirectTrainHelper");
class DirectTrainSubActivityViewModel
{
    constructor()
    {
        this.SubActivityId = 0;
        this.MainActivityId = 0;
        this.IsUnLock = !1;
        this.IsFinish = !1;
        this.InShowTime = !1;
        this.IsUnRead = !1;
        this.VersionTitle = "";
        this.Name = "";
        this.ShowRecommend = !1;
        this.EntryPicPath = "";
        this.BgPrefabResourceId = "";
        this.SubTitle = "";
        this.ConditionGroupId = 0;
        this.HelpId = 0;
        this.ButtonText = "";
        this.OpenQuestViewOnConfirm = !1;
        this.HighlightList = []
    }
    LoadConfig(e)
    {
        this.SubActivityId = e.Id;
        this.IsUnLock = e.IsUnLock;
        this.IsFinish = e.IsFinish;
        this.InShowTime = e.InShowTime;
        this.IsUnRead = ModelManager_1.ModelManager.DirectTrainModel?.IsSubActivityUnRead(this.SubActivityId) ?? !1;
        e = ConfigManager_1.ConfigManager.ActivityDirectTrainConfig?.GetDirectTrainActivityConfById(this.SubActivityId);
        if (e)
        {
            this.VersionTitle = e.VersionTitle ?? "";
            this.ShowRecommend = e.ShowRecommend;
            this.SubTitle = e.SubTitle ?? "";
            this.ButtonText = e.ButtonText ?? "";
            this.OpenQuestViewOnConfirm = e.OpenQuestViewOnConfirm;
            var r = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
            this.EntryPicPath = r ? e.EntryPicMale ?? "" : e.EntryPicFemale ?? "";
            this.BgPrefabResourceId = r ? e.BgPicMale ?? "" : e.BgPicFemale ?? "";
            this.HighlightList.length = 0;
            for (const t of e.HighlightList)
            {
                var i = ConfigManager_1.ConfigManager.ActivityDirectTrainConfig?.GetDirectTrainHighlightConfById(t);
                i && this.HighlightList.push(
                {
                    Id: i.Id,
                    TabTitle: i.TabTitle ?? "",
                    FeatureDesc: i.FeatureDesc ?? ""
                })
            }
        }
        r = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(this.SubActivityId) ?? ModelManager_1.ModelManager.ActivityDirectTrainModel?.GetActivityById(this.SubActivityId);
        r && (this.Name = r.GetTitle(); this.ConditionGroupId = r.ConditionGroupId; this.HelpId = r.GetHelpId()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainMain] SubActivityVM LoadConfig", ["subActivityId";
this.SubActivityId], ["解锁";
this.IsUnLock], ["完成";
this.IsFinish], ["展示中";
this.InShowTime])
    }
    MarkGotoRedDotDisplayed()
    {
        var e = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(this.SubActivityId);
        e && (e.HaveDisplayedGotoRedDot = !0)
    }
    HasSubPackage()
    {
        return ModelManager_1.ModelManager.SubPackageDownLoadModel.CheckActivityTeleportHaveSubPackage(this.SubActivityId)
    }
    OpenConditionView()
    {
        var e, r, i, t;
        ModelManager_1.ModelManager.ActivityModel?.GetActivityById(this.SubActivityId) ? ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityConditionView(this.SubActivityId) : (e = ModelManager_1.ModelManager.ActivityDirectTrainModel?.GetActivityById(this.SubActivityId)) && (ModelManager_1.ModelManager.ActivityModel.SendActivityLockConditionLogData(e); r = ModelManager_1.ModelManager.ActivityModel.GetActivityConditionData(e); t = (i = e.HasPreOpenCondition()) ? e.PreOpenConditionGroupId : e.ConditionGroupId; t = new ConditionGroupData_1.ConditionGroupData(t, r, e.LocalConfig.Name, i), UiManager_1.UiManager.OpenView("CommonConditionView", t))
    }
    OpenSubPackageDownLoadConfirm()
    {
        var e = (ModelManager_1.ModelManager.ActivityModel?.GetActivityById(this.SubActivityId) ?? ModelManager_1.ModelManager.ActivityDirectTrainModel?.GetActivityById(this.SubActivityId))?.LocalConfig;
        if (e)
        {
            for (const i of e.DownLoadSubPackageList)
            {
                var r = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(i);
                if (r)
                    for (const t of r.Area)
                        if (ControllerHolder_1.ControllerHolder.ResourceManagerController.IsNeedReOpenMap(t)) return void ModelManager_1.ModelManager.SubPackageDownLoadModel.OpenBlockNeedReLoginConfirm()
            }
            ModelManager_1.ModelManager.SubPackageDownLoadModel.OpenSubPackageDownLoadConfirmBySubPackageIds(e.AreaTips, e.DownLoadSubPackageList)
        }
    }
    IsRecommendQuestUnfinished()
    {
        var e = ModelManager_1.ModelManager.ActivityDirectTrainModel.GetRecommendQuestId(this.SubActivityId);
        return !ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e)
    }
    GetSkipQuestId()
    {
        return ModelManager_1.ModelManager.ActivityDirectTrainModel.GetSkipQuestId(this.SubActivityId)
    }
    GetSkipQuestState()
    {
        return ModelManager_1.ModelManager.QuestNewModel.GetQuestState(this.GetSkipQuestId())
    }
    GetRecommendQuestLinkId()
    {
        return ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.GetRecommendQuestLinkId(this.SubActivityId)
    }
    RequestThroughTrain(e)
    {
        ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.RequestThroughTrain(this.SubActivityId, e)
    }
    ReportOpenModule()
    {
        var e = ModelManager_1.ModelManager.ActivityDirectTrainModel.GetSkipQuestId(this.SubActivityId);
        r = ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e);
        i = new LogReportDefine_1.DirectTrainOpenModuleLogEvent;
        i.i_activity_id = this.MainActivityId;
        i.i_id = this.SubActivityId;
        i.i_quest_id = e;
        i.i_if_finish = r ? 1 : 0;
        i.i_unlock = this.IsUnLock ? 0 : 1, LogReportController_1.LogReportController.LogReport(i)
    }
    ReportGotoQuest()
    {
        var e = ModelManager_1.ModelManager.ActivityDirectTrainModel.GetSkipQuestId(this.SubActivityId);
        r = ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e);
        i = new LogReportDefine_1.DirectTrainGotoQuestLogEvent;
        i.i_activity_id = this.MainActivityId;
        i.i_id = this.SubActivityId;
        i.i_quest_id = e;
        i.i_if_finish = r ? 1 : 0, LogReportController_1.LogReportController.LogReport(i)
    }
    CheckDoubleConfirm()
    {
        if (ModelManager_1.ModelManager.WorldMapModel.IsPlayerInInstanceDungeon() || ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) return [!1, "DirectTrainActivity_Intercept_Content"];
        var e = ConfigManager_1.ConfigManager.ActivityDirectTrainConfig?.GetDirectTrainActivityConfById(this.SubActivityId);
        r = e?.LimitInstanceId;
        if (r && 0 < r.length)
        {
            var i = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
            if (!r.includes(i)) return [!1, e.LimitInstanceText]
        }
        return [!0, void 0]
    }
}
exports.DirectTrainSubActivityViewModel = DirectTrainSubActivityViewModel;
//# sourceMappingURL=DirectTrainSubActivityViewModel.js.map
