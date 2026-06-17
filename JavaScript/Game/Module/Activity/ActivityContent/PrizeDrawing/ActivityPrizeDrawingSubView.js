"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityPrizeDrawingSubView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityDescriptionTypeA_1 = require("../UniversalComponents/Content/ActivityDescriptionTypeA"),
    ActivityRewardList_1 = require("../UniversalComponents/Content/ActivityRewardList"),
    ActivityButtonItem_1 = require("../UniversalComponents/Functional/ActivityButtonItem"),
    ActivityFunctionalTypeA_1 = require("../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA"),
    PrizeDrawingQuestItem_1 = require("./Components/PrizeDrawingQuestItem");
class ActivityPrizeDrawingSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.LNe = void 0, this.DNe = void 0, this.UNe =
            void 0, this.j8d = void 0, this.vKt = void 0, this.ZTn = void 0, this.H8d = !1, this.OKd = () => {
                this.OnRefreshView()
            }, this.xJa = () => {
                this.ActivityBaseData && ModelManager_1.ModelManager.ActivityModel
                    .SendActivityViewJumpClickLogData(this.ActivityBaseData)
            }, this.$Ht = () => {
                var i;
                this.ActivityBaseData.GetPreGuideQuestFinishState() ? (this.H8d = !0, UiManager_1.UiManager
                    .OpenView("PrizeDrawingMainView")) : (i = this.ActivityBaseData
                    .GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", i))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [8, this.$Ht]
        ]
    }
    async OnBeforeStartAsync() {
        var i = [],
            t = this.GetItem(2),
            t = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, i.push(this.LNe
                .CreateThenShowByActorAsync(t.GetOwner())), this.GetItem(3)),
            t = (this.DNe = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, i.push(this.DNe
                .CreateThenShowByActorAsync(t.GetOwner())), this.GetItem(7)),
            t = (this.j8d = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, i.push(this.j8d
                .CreateByActorAsync(t.GetOwner())), this.GetItem(9)),
            t = (this.vKt = new ActivityButtonItem_1.ActivityButtonItem, i.push(this.vKt.CreateByActorAsync(t
                .GetOwner())), this.GetItem(6));
        this.UNe = new ActivityRewardList_1.ActivityRewardList, i.push(this.UNe.CreateThenShowByActorAsync(t
            .GetOwner())), this.ZTn = new PrizeDrawingQuestItem_1.PrizeDrawingQuestItem, i.push(this.ZTn
            .CreateThenShowByActorAsync(this.GetItem(10)
                .GetOwner())), await Promise.all(i)
    }
    OnStart() {
        const i = this.ActivityBaseData;
        i.ReadRedDot(), this.LNe.SetActivityBaseData(i), this.LNe.SetTitleByText(i.GetTitle()), this.DNe
            .SetContentByTextId(i.LocalConfig.Desc);
        var t = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(i.ConditionGroupId);
        t && this.j8d.SetTextByTextId(t), this.j8d.ButtonCallBack = () => {
            ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityConditionView(i.Id)
        }, this.vKt.SetExtraFunction(this.xJa), this.vKt.SetFunction(this.$Ht)
    }
    OnRefreshView() {
        this.kNe(), this.Mem(), this.FNe(), this.Nqe(), this.hLn()
    }
    OnTimer(i) {
        this.FNe()
    }
    async OnBeforeHideSelfAsync() {
        this.H8d && (this.H8d = !1, await this.LevelSequencePlayer.PlaySequenceAsync("HideView",
            new CustomPromise_1.CustomPromise, !0))
    }
    OnBeforeDestroy() {
        this.LevelSequencePlayer?.Clear()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPrizeDrawingQuestUpdated, this.OKd)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPrizeDrawingQuestUpdated, this.OKd)
    }
    Nqe() {
        var i = this.ActivityBaseData,
            t = i.GetCurrentProgress(),
            i = i.GetTotalProgress();
        this.GetText(4)
            ?.SetText(t + "/" + i), this.GetItem(5)
            ?.SetUIActive(i <= t)
    }
    hLn() {
        var i, t;
        this.ActivityBaseData.GetPreGuideQuestFinishState() ? (this.ZTn?.GetRootItem()
                .SetUIActive(!0), (i = this.ActivityBaseData)
                .IsQuestAllCompleted() ? this.ZTn?.RefreshFinishState(!0) : (this.ZTn?.RefreshFinishState(!1), (
                    t = i.GetCurrentQuestId()) && this.ZTn?.RefreshByQuestId(t, i.GetQuestProgress(), i
                    .GetQuestTotalProgress()))) : this.ZTn?.GetRootItem()
            .SetUIActive(!1)
    }
    FNe() {
        var [i, t] = this.GetTimeVisibleAndRemainTime();
        this.LNe.SetTimeTextVisible(i), i && this.LNe.SetTimeTextByText(t)
    }
    kNe() {
        var i = this.ActivityBaseData.GetPreviewReward();
        this.UNe.InitGridLayout(this.UNe.InitCommonGridItem), this.UNe.RefreshItemLayout(i)
    }
    Mem() {
        this.ActivityBaseData?.IsUnLock() ? this.ActivityBaseData.GetPreGuideQuestFinishState() ? this
            .ActivityBaseData?.IsAllFinished() ? this.$8d(3) : this.$8d(2) : this.$8d(1) : this.$8d(0)
    }
    $8d(i) {
        switch (this.GetItem(0)
            ?.SetUIActive(0 === i), this.GetItem(1)
            ?.SetUIActive(0 !== i), this.GetItem(11)
            ?.SetUIActive(2 === i || 3 === i), this.GetItem(7)
            ?.SetUIActive(0 === i), this.GetButton(8)
            ?.RootUIComp.SetUIActive(3 === i), this.GetItem(9)
            ?.SetUIActive(1 === i || 2 === i), i) {
            case 1:
                this.vKt?.SetShowText("Ichiban_Kuji_GuideQuestTips"), this.vKt?.SetRedDotVisible(this
                    .ActivityBaseData.NeedFinishGuideQuest());
                break;
            case 0:
                break;
            case 2:
            case 3:
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetActivityViewCurrency, [this
                    .ActivityBaseData.GetCostCoinId()
                ]), this.vKt?.SetShowText("Ichiban_Kuji_SkipMainViewTips"), this.vKt?.SetRedDotVisible(this
                    .ActivityBaseData.ShouldShowButtonRedDot())
        }
    }
}
exports.ActivityPrizeDrawingSubView = ActivityPrizeDrawingSubView;
//# sourceMappingURL=ActivityPrizeDrawingSubView.js.map
