"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivitySubViewMoonChasing = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiManager_1 = require("../../../../../Ui/UiManager");
ButtonItem_1 = require("../../../../Common/Button/ButtonItem");
ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine");
ActivityController_1 = require("../../../ActivityController");
ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase");
ActivityDescriptionTypeA_1 = require("../../UniversalComponents/Content/ActivityDescriptionTypeA");
ActivityRewardList_1 = require("../../UniversalComponents/Content/ActivityRewardList");
ActivityFunctionalArea_1 = require("../../UniversalComponents/Functional/ActivityFunctionalArea");
ActivityQuestTipsItem_1 = require("../../UniversalComponents/Functional/ActivityQuestTipsItem");
ActivityTitleTypeA_1 = require("../../UniversalComponents/Title/ActivityTitleTypeA");
class ActivitySubViewMoonChasing extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityBaseData = void 0;
        this.LNe = void 0;
        this.DNe = void 0;
        this.UNe = void 0;
        this.ANe = void 0;
        this.nta = void 0;
        this.Sfa = void 0;
        this.s6e = void 0;
        this.wNe = t =>
        {
            t === this.ActivityBaseData.Id && this.BNe()
        };
        this.sta = () =>
        {
            UiManager_1.UiManager.OpenView("QuestView"; this.ActivityBaseData.GetPreStageQuestId())
        };
        this.tDa = () =>
        {
            var t;
            this.ActivityBaseData.PermanentTargetOn && (t = 0 === this.ActivityBaseData.ActivityFlowState, ControllerHolder_1.ControllerHolder.MoonChasingController.OpenRewardView(t))
        };
        this.iDa = () =>
        {
            ControllerHolder_1.ControllerHolder.MoonChasingController.OpenHandbookView()
        };
        this.OpenRewardPopUp = () =>
        {
            var t;
            this.ActivityBaseData.LimitTimeRewardOn && (t = this.ActivityBaseData.GetAllRewardData()) && UiManager_1.UiManager.OpenView("ActivityRewardPopUpView", t)
        };
        this.ONe = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var t;
                if (1 !== this.ActivityBaseData.ActivityFlowState) return this.ActivityBaseData.GetPreGuideQuestFinishState() ? (t = {
                    MarkId: ConfigManager_1.ConfigManager.ActivityMoonChasingConfig.GetActivityMoonChasingConfig(this.ActivityBaseData.Id).FocusMarkId,
                    MarkType: 6
                }, void ControllerHolder_1.ControllerHolder.WorldMapController.OpenView(2, !1, t)) : this.ActivityBaseData.IsPreStageQuestFinished() ? void UiManager_1.UiManager.OpenView("QuestView"; this.ActivityBaseData.GetUnFinishPreGuideQuestId()) : ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(190)).FunctionMap.set(2, () =>
                {
                    UiManager_1.UiManager.OpenView("QuestView"; this.ActivityBaseData.GetUnFinishPreGuideQuestId())
                }), void ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t));
                ControllerHolder_1.ControllerHolder.MoonChasingController.OpenMemoryEntranceView()
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem]]
    }
    OnSetData()
    {}
    async OnBeforeStartAsync()
    {
        var t = this.GetItem(0);
        t = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, await this.LNe.CreateThenShowByActorAsync(t.GetOwner()); this.GetItem(1));
        t = (this.DNe = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, await this.DNe.CreateThenShowByActorAsync(t.GetOwner()); this.GetItem(2));
        t = (this.UNe = new ActivityRewardList_1.ActivityRewardList, await this.UNe.CreateThenShowByActorAsync(t.GetOwner()); this.GetItem(3));
        t = (this.ANe = new ActivityFunctionalArea_1.ActivityFunctionalArea(this.ActivityBaseData), await this.ANe.CreateThenShowByActorAsync(t.GetOwner()); this.GetItem(7));
        this.nta = new ActivityQuestTipsItem_1.ActivityQuestTipsItem, await this.nta.CreateThenShowByActorAsync(t.GetOwner());
        this.Sfa = new ButtonItem_1.ButtonItem(this.GetItem(9));
        this.Sfa.SetFunction(this.iDa);
        this.s6e = new ButtonItem_1.ButtonItem(this.GetItem(8));
        this.s6e.SetFunction(this.tDa)
    }
    OnStart()
    {
        var t, i;
        e = this.ActivityBaseData.LocalConfig;
        e && (i = e.DescTheme; t = !StringUtils_1.StringUtils.IsEmpty(i); this.LNe.SetSubTitleVisible(t), t && this.LNe.SetSubTitleByTextId(i); this.LNe.SetActivityBaseData(this.ActivityBaseData); this.LNe.SetTitleByText(this.ActivityBaseData.GetTitle()); t = e.Desc; this.DNe.SetContentByTextId(t); i = this.ActivityBaseData.GetPreviewReward(); this.UNe.SetActive(0 < i.length); this.UNe.SetTitleByTextId("CollectActivity_reward"); this.UNe.InitGridLayout(this.UNe.InitCommonGridItem); this.UNe.RefreshItemLayout(i); this.GetItem(4).SetUIActive(!1); this.ANe.FunctionButton.SetFunction(this.ONe); this.nta.SetActive(!1); this.nta.SetRewardButtonFunction(this.sta))
    }
    OnRefreshView()
    {
        this.VNe();
        this.ata();
        this.ZGe();
        this.BNe()
    }
    OnTimer(t)
    {
        this.FNe()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    GetGuideUiItemAndUiItemForShowEx(t)
    {
        var i = this.GetGuideUiItem("0");
        if (void 0 !== i) return [i, i]
    }
    FNe()
    {
        var [t, i] = this.GetTimeVisibleAndRemainTime();
        this.LNe.SetTimeTextVisible(t), t && this.LNe.SetTimeTextByText(i)
    }
    ata()
    {
        var t = this.ActivityBaseData.IsPreStageQuestFinished();
        i = this.ActivityBaseData.GetPreGuideQuestFinishState();
        this.nta.SetActive(!t && !i), t || (i = ConfigManager_1.ConfigManager.ActivityMoonChasingConfig.GetActivityMoonChasingConfig(this.ActivityBaseData.Id); this.nta.SetContentByTextId(i.StageQuestTips))
    }
    ZGe()
    {
        var t = ModelManager_1.ModelManager.MoonChasingModel.GetHandbookUnlockCount();
        i = ModelManager_1.ModelManager.MoonChasingBuildingModel.GetAllBuildingData().length;
        t = (this.Sfa.SetText(t.toString() + "/" + i.toString()), ModelManager_1.ModelManager.MoonChasingRewardModel.TargetTotalCount);
        i = Math.min(t, ModelManager_1.ModelManager.MoonChasingRewardModel.TargetGetCount);
        this.s6e.SetText(i.toString() + "/" + t.toString())
    }
    VNe()
    {
        var t = this.ActivityBaseData.IsUnLock();
        i = this.ActivityBaseData.GetPreGuideQuestFinishState();
        e = this.ActivityBaseData.ActivityFlowState;
        this.ANe.SetPanelConditionVisible(!t), t || this.ANe.SetPerformanceConditionLock(this.ActivityBaseData.ConditionGroupId; this.ActivityBaseData.Id);
        this.ANe.SetRewardButtonVisible(!1);
        this.GetItem(6).SetUIActive(!1);
        this.s6e.SetActive(this.ActivityBaseData.PermanentTargetOn && t && i);
        this.Sfa.SetActive(t && i && 0 === e);
        this.ANe.FunctionButton.SetUiActive(t);
        let s = "Moonfiesta_Skip";
        1 === e ? s = "Moonfiesta_Memory" : i || (s = "JumpToQuestText");
        this.ANe.FunctionButton.SetShowText(s)
    }
    BNe()
    {
        this.ANe.FunctionButton.SetRedDotVisible(this.ActivityBaseData.IsHasMoonChasingRedDot());
        this.Sfa.BindRedDot("MoonChasingHandbook");
        this.s6e.BindRedDot("MoonChasingRewardAndShop")
    }
}
exports.ActivitySubViewMoonChasing = ActivitySubViewMoonChasing;
//# sourceMappingURL=ActivitySubViewMoonChasing.js.map
