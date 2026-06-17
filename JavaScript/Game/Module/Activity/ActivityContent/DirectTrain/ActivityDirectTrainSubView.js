"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityDirectTrainSubView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    MapDefine_1 = require("../../../Map/MapDefine"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityDescriptionTypeA_1 = require("../UniversalComponents/Content/ActivityDescriptionTypeA"),
    ActivityRewardList_1 = require("../UniversalComponents/Content/ActivityRewardList"),
    ActivityFunctionalTypeA_1 = require("../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA"),
    ActivityDirectTrainHelper_1 = require("./ActivityDirectTrainHelper"),
    RecommendQuestTipsSubPanel_1 = require("./SubView/RecommendQuestTipsSubPanel");
class ActivityDirectTrainSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.LNe = void 0, this.DNe = void 0, this.UNe = void 0, this.uxl = void 0, this
            .cxl = void 0, this.Nda = () => {
                const t = ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.IsGetActivityRewards(this.LOe);
                this.UNe.GetLayoutItemList()
                    .forEach(i => {
                        i.SetReceivedVisible(t)
                    })
            }, this.mxl = () => {
                var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(237);
                i.FunctionMap.set(2, () => {
                    var i = ActivityDirectTrainHelper_1.ActivityDirectTrainHelper
                        .GetRecommendQuestLinkId(this.LOe);
                    UiManager_1.UiManager.OpenView("QuestView", i)
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
            }, this.dxl = () => {
                this.ActivityDirectTrainData.HaveDisplayedGotoRedDot = !0;
                var i = this.RPl(),
                    t = ModelManager_1.ModelManager.ActivityDirectTrainModel.GetSkipQuestId(this.LOe);
                i && 0 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t) ? this.uo_() && (i = {
                        SkipCallBack: () => {
                            ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.RequestThroughTrain(
                                this.LOe, () => {
                                    UiManager_1.UiManager.ResetToBattleView()
                                })
                        },
                        ActivityId: this.LOe
                    }, UiManager_1.UiManager.OpenView("SkipMainQuestWindowView", i)) : UiManager_1.UiManager
                    .OpenView("QuestView", t)
            }
    }
    get ActivityDirectTrainData() {
        return this.ActivityBaseData
    }
    get LOe() {
        return this.ActivityBaseData.Id
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(0),
            i = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, await this.LNe
                .CreateThenShowByActorAsync(i.GetOwner()), this.GetItem(1)),
            i = (this.DNe = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, await this.DNe
                .CreateThenShowByActorAsync(i.GetOwner()), this.GetItem(2)),
            i = (this.UNe = new ActivityRewardList_1.ActivityRewardList, await this.UNe
                .CreateThenShowByActorAsync(i.GetOwner()), this.UNe.InitGridLayout(this.UNe.InitCommonGridItem),
                this.ActivityDirectTrainData),
            t = this.GetItem(3),
            t = (this.uxl = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(i), await this.uxl
                .CreateThenShowByActorAsync(t.GetOwner()), this.uxl.FunctionButton.SetFunction(this.dxl),
                ModelManager_1.ModelManager.FunctionModel.IsOpen(10053) ? this.uxl.FunctionButton.BindRedDot(
                    "ActivityDirectTrain", i.Id) : this.uxl.FunctionButton.BindRedDot("ActivityDirectTrainPro",
                    i.Id), this.GetItem(4));
        this.cxl = new RecommendQuestTipsSubPanel_1.RecommendQuestTipsSubPanel, await this.cxl
            .CreateThenShowByActorAsync(t.GetOwner()), this.cxl.BindClickBtnTipsCallBack(this.mxl)
    }
    OnStart() {
        this.mGe(), this.ufo(), this.KGt(), this.NDn(), this.Cxl()
    }
    OnRefreshView() {
        this.KGt(), this.Cxl(), this.NDn()
    }
    OnTimer(i) {
        this.gxl()
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        return 0 === i.length || "ConfirmBtn" !== i[0] || void 0 === (i = this.uxl?.FunctionButton
            ?.GetGuideUiItemAndUiItemForShowEx(i)) ? void 0 : i
    }
    mGe() {
        var i = this.ActivityDirectTrainData.GetTitle();
        this.LNe.SetActivityBaseData(this.ActivityBaseData), this.LNe.SetTitleByText(i), this.gxl()
    }
    gxl() {
        var i = this.ActivityDirectTrainData,
            [t, e] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(i);
        0 !== i.EndShowTime && i.EndShowTime < TimeUtil_1.TimeUtil.GetServerTime() ? this.LNe
            .SetTimeTextVisible(!1) : (this.LNe.SetTimeTextVisible(t), t && this.LNe.SetTimeTextByText(e))
    }
    ufo() {
        var i = this.ActivityDirectTrainData.LocalConfig,
            t = i.DescTheme,
            i = i.Desc,
            e = !StringUtils_1.StringUtils.IsEmpty(t);
        this.LNe.SetSubTitleVisible(e), e && this.LNe.SetSubTitleByTextId(t), this.DNe.SetContentByTextId(i)
    }
    KGt() {
        var i = this.ActivityDirectTrainData.GetPreviewReward();
        this.UNe.SetTitleByTextId("CollectActivity_reward"), this.UNe.RefreshItemLayout(i, this.Nda)
    }
    RPl() {
        var i = ModelManager_1.ModelManager.ActivityDirectTrainModel.GetRecommendQuestId(this.LOe);
        return !ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(i)
    }
    Cxl() {
        var i = this.RPl();
        this.cxl.SetUiActive(i), i && (i = ModelManager_1.ModelManager.ActivityDirectTrainModel
            .GetRecommendQuestTipsTextId(this.LOe), this.cxl.SetTipsTxtByTextId(i))
    }
    NDn() {
        var i = this.ActivityDirectTrainData,
            t = i.IsUnLock(),
            e = ModelManager_1.ModelManager.ActivityDirectTrainModel.GetSkipQuestId(this.LOe),
            e = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e),
            r = ModelManager_1.ModelManager.SubPackageDownLoadModel.CheckActivityTeleportHaveSubPackage(i.Id),
            i = (t ? r ? this.uxl.FunctionButton.SetLocalTextNew(0 === e ? "DirectTrainActivity_Button_Unlock" :
                "DirectTrainActivity_Button_Goto") : (this.uxl.SetPerformanceSubPackageLock(i.LocalConfig
                .AreaTips, i.LocalConfig.DownLoadSubPackageList), this.uxl.SetLockTextByTextId(
                "SubPackageDownLoad_ActivityLock_Des")) : this.uxl.SetPerformanceConditionLock(i
                .ConditionGroupId, i.Id), this.uxl.SetPanelConditionVisible(!t || !r), 3 === e);
        this.uxl.FunctionButton.SetUiActive(t && !i && r), this.uxl.PanelActivate.SetUiActive(t && i && r), i &&
            this.uxl.PanelActivate.SetTextByTextId("DirectTrainActivity_Finish")
    }
    uo_() {
        var i = ModelManager_1.ModelManager.WorldMapModel.IsPlayerInInstanceDungeon();
        return i || ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ? (
            ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                "DirectTrainActivity_Intercept_Content"), !1) : !(!i && ModelManager_1.ModelManager
            .CreatureModel.GetInstanceId() !== MapDefine_1.BIG_WORLD_MAP_ID) || (ScrollingTipsController_1
            .ScrollingTipsController.ShowTipsByTextId("DirectTrainActivity_LockAdvance_Text"), !1)
    }
}
exports.ActivityDirectTrainSubView = ActivityDirectTrainSubView;
//# sourceMappingURL=ActivityDirectTrainSubView.js.map
