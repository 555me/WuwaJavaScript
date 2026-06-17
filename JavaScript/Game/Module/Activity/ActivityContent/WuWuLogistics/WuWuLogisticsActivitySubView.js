"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWuLogisticsActivitySubView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityDescriptionTypeA_1 = require("../UniversalComponents/Content/ActivityDescriptionTypeA"),
    ActivityRewardList_1 = require("../UniversalComponents/Content/ActivityRewardList"),
    ActivityFunctionalTypeA_1 = require("../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA");
class WuWuLogisticsActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityData = void 0, this.LNe = void 0, this.DNe = void 0, this.UNe =
            void 0, this.ConfirmQuick = void 0, this.Qkp = void 0, this.cnp = () => {
                var t;
                this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView(
                    "WuWuLogisticsMissionView") : (t = this.ActivityBaseData.GetUnFinishPreGuideQuestId(),
                    UiManager_1.UiManager.OpenView("QuestView", t))
            }, this.Fsp = () => {
                var t = this.ActivityData?.RedPointShowState ?? !1;
                this.ConfirmQuick?.SetRedDotVisible(t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Fsp)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Fsp)
    }
    OnSetData() {
        this.ActivityData = this.ActivityBaseData
    }
    async OnBeforeStartAsync() {
        var t = [],
            i = this.GetItem(0),
            i = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, t.push(this.LNe
                .CreateThenShowByActorAsync(i.GetOwner())), this.GetVerticalLayout(1)),
            i = (this.DNe = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, t.push(this.DNe
                .CreateThenShowByActorAsync(i.GetOwner())), this.GetItem(3));
        this.UNe = new ActivityRewardList_1.ActivityRewardList, t.push(this.UNe.CreateThenShowByActorAsync(i
            .GetOwner())), this.Qkp = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, t.push(
            this.Qkp.CreateByActorAsync(this.GetItem(5)
                .GetOwner())), await Promise.all(t)
    }
    OnStart() {
        var t = this.ActivityBaseData,
            i = (this.LNe?.SetActivityBaseData(t), this.LNe?.SetTitleByText(t.GetTitle()), t.LocalConfig
                .DescTheme);
        StringUtils_1.StringUtils.IsEmpty(i) || this.LNe.SetSubTitleByTextId(i), this.DNe?.SetContentByTextId(t
            .LocalConfig.Desc), this.InitButtonState(), this.Xkp()
    }
    OnRefreshView() {
        this.kNe(), this.FNe(), this.dnp(), this.Fsp(), this.Xkp()
    }
    OnTimer(t) {
        this.FNe()
    }
    InitButtonState() {
        this.ConfirmQuick = new ButtonItem_1.ButtonItem(this.GetButton(6)
            .RootUIComp), this.ConfirmQuick.SetFunction(this.cnp)
    }
    FNe() {
        var [t, i] = this.GetTimeVisibleAndRemainTime();
        t && this.LNe.SetTimeTextByText(i)
    }
    kNe() {
        var t = this.ActivityBaseData.GetPreviewReward();
        this.UNe.InitGridLayout(this.UNe.InitCommonGridItem), this.UNe.RefreshItemLayout(t)
    }
    Xkp() {
        const t = this.ActivityBaseData;
        var i, e = this.Qkp,
            s = this.GetItem(5);
        t && e && s && (t.IsUnLock() ? t.GetPreGuideQuestFinishState() ? (s.SetUIActive(!1), this.ConfirmQuick
            ?.SetUiActive(!0)) : (s.SetUIActive(!0), e.SetSpriteVisible(!1), e.SetButtonVisible(!1), i =
            t.GetPreShowGuideQuestName(), e.SetTextByTextId("Text_ActivityNeedPreGiideQuest_Text", i), e
            .ButtonCallBack = void 0, this.ConfirmQuick?.SetUiActive(!1)) : (s.SetUIActive(!0), e
            .SetSpriteVisible(!0), e.SetButtonVisible(!0), (i = LevelGeneralCommons_1
                .LevelGeneralCommons.GetConditionGroupHintText(t.ConditionGroupId)) && e
            .SetTextByTextId(i), e.ButtonCallBack = () => {
                ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityConditionView(t.Id)
            }, this.ConfirmQuick?.SetUiActive(!1)))
    }
    dnp() {
        var t = (ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetAllTaskPackage())
            ?.length ?? 0,
            i = this.ActivityData.GetCompletedPackCount();
        this.GetText(2)
            ?.SetText(i + "/" + t)
    }
}
exports.WuWuLogisticsActivitySubView = WuWuLogisticsActivitySubView;
//# sourceMappingURL=WuWuLogisticsActivitySubView.js.map
