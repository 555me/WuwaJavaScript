"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DirectTrainSubActivityViewModel = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    MapDefine_1 = require("../../../../Map/MapDefine"),
    ActivityDirectTrainHelper_1 = require("../ActivityDirectTrainHelper");
class DirectTrainSubActivityViewModel {
    constructor() {
        this.SubActivityId = 0, this.IsUnLock = !1, this.IsFinish = !1, this.InShowTime = !1, this.VersionTitle =
            "", this.Name = "", this.ShowRecommend = !1, this.EntryPicPath = "", this.BgPrefabResourceId = "", this
            .SubTitle = "", this.ConditionGroupId = 0, this.HelpId = 0, this.ButtonText = "", this
            .HighlightList = []
    }
    LoadConfig(e) {
        this.SubActivityId = e.Id, this.IsUnLock = e.IsUnLock, this.IsFinish = e.IsFinish, this.InShowTime = e
            .InShowTime;
        e = ConfigManager_1.ConfigManager.ActivityDirectTrainConfig?.GetDirectTrainActivityConfById(this
            .SubActivityId);
        if (e) {
            this.VersionTitle = e.VersionTitle ?? "", this.ShowRecommend = e.ShowRecommend, this.SubTitle = e
                .SubTitle ?? "", this.ButtonText = e.ButtonText ?? "";
            var i = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
            this.EntryPicPath = i ? e.EntryPicMale ?? "" : e.EntryPicFemale ?? "", this.BgPrefabResourceId = i ? e
                .BgPicMale ?? "" : e.BgPicFemale ?? "", this.HighlightList.length = 0;
            for (const r of e.HighlightList) {
                var t = ConfigManager_1.ConfigManager.ActivityDirectTrainConfig?.GetDirectTrainHighlightConfById(r);
                t && this.HighlightList.push({
                    Id: t.Id,
                    TabTitle: t.TabTitle ?? "",
                    FeatureDesc: t.FeatureDesc ?? ""
                })
            }
        }
        i = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(this.SubActivityId) ?? ModelManager_1
            .ModelManager.ActivityDirectTrainModel?.GetActivityById(this.SubActivityId);
        i && (this.Name = i.GetTitle(), this.ConditionGroupId = i.ConditionGroupId, this.HelpId = i.GetHelpId()),
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95,
                "[DirectTrainMain] SubActivityVM LoadConfig", ["subActivityId", this.SubActivityId], ["解锁", this
                    .IsUnLock
                ], ["完成", this.IsFinish], ["展示中", this.InShowTime])
    }
    MarkGotoRedDotDisplayed() {
        var e = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(this.SubActivityId);
        e && (e.HaveDisplayedGotoRedDot = !0)
    }
    HasSubPackage() {
        return ModelManager_1.ModelManager.SubPackageDownLoadModel.CheckActivityTeleportHaveSubPackage(this
            .SubActivityId)
    }
    OpenConditionView() {
        ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityConditionView(this.SubActivityId)
    }
    OpenSubPackageDownLoadConfirm() {
        var e = (ModelManager_1.ModelManager.ActivityModel?.GetActivityById(this.SubActivityId) ?? ModelManager_1
                .ModelManager.ActivityDirectTrainModel?.GetActivityById(this.SubActivityId))
            ?.LocalConfig;
        if (e) {
            for (const t of e.DownLoadSubPackageList) {
                var i = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(t);
                if (i)
                    for (const r of i.Area)
                        if (ControllerHolder_1.ControllerHolder.ResourceManagerController.IsNeedReOpenMap(r))
                        return void ModelManager_1.ModelManager.SubPackageDownLoadModel
                            .OpenBlockNeedReLoginConfirm()
            }
            ModelManager_1.ModelManager.SubPackageDownLoadModel.OpenSubPackageDownLoadConfirmBySubPackageIds(e
                .AreaTips, e.DownLoadSubPackageList)
        }
    }
    IsRecommendQuestUnfinished() {
        var e = ModelManager_1.ModelManager.ActivityDirectTrainModel.GetRecommendQuestId(this.SubActivityId);
        return !ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e)
    }
    GetSkipQuestId() {
        return ModelManager_1.ModelManager.ActivityDirectTrainModel.GetSkipQuestId(this.SubActivityId)
    }
    GetSkipQuestState() {
        return ModelManager_1.ModelManager.QuestNewModel.GetQuestState(this.GetSkipQuestId())
    }
    GetRecommendQuestLinkId() {
        return ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.GetRecommendQuestLinkId(this.SubActivityId)
    }
    RequestThroughTrain(e) {
        ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.RequestThroughTrain(this.SubActivityId, e)
    }
    CheckDoubleConfirm() {
        var e = ModelManager_1.ModelManager.WorldMapModel.IsPlayerInInstanceDungeon();
        return e || ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ? [!1,
            "DirectTrainActivity_Intercept_Content"
        ] : !e && ModelManager_1.ModelManager.CreatureModel.GetInstanceId() !== MapDefine_1.BIG_WORLD_MAP_ID ? [
            !1, "DirectTrainActivity_LockAdvance_Text"
        ] : [!0, void 0]
    }
}
exports.DirectTrainSubActivityViewModel = DirectTrainSubActivityViewModel;
//# sourceMappingURL=DirectTrainSubActivityViewModel.js.map
