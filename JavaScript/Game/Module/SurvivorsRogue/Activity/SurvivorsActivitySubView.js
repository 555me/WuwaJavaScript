"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsActivitySubView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityDescriptionTypeA_1 = require(
        "../../Activity/ActivityContent/UniversalComponents/Content/ActivityDescriptionTypeA"),
    ActivityRewardList_1 = require("../../Activity/ActivityContent/UniversalComponents/Content/ActivityRewardList"),
    ActivityFunctionalTypeA_1 = require(
        "../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityTitleTypeA_1 = require("../../Activity/ActivityContent/UniversalComponents/Title/ActivityTitleTypeA"),
    ActivitySubViewBase_1 = require("../../Activity/View/SubView/ActivitySubViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class SurvivorsActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.LNe = void 0, this.DNe = void 0, this.UNe =
            void 0, this.ANe = void 0, this.PWa = i => {
                this.ActivityBaseData.Id === i && (this.A3d(), this.BNe())
            }, this.RQ_ = () => {
                UiManager_1.UiManager.OpenView("SurvivorsRogueRewardView", void 0, (i, t) => {
                    i && UiManager_1.UiManager.IsViewShow("CommonActivityView") && UiManager_1.UiManager
                        .GetViewByName("CommonActivityView")
                        ?.AddChildViewById(t)
                })
            }, this.DFe = () => {
                var i;
                this.ActivityBaseData.SaveCacheState(0, 0) || this.ActivityBaseData.RefreshActivityRedDot(),
                    this.ActivityBaseData?.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView(
                        "SurvivorsRogueMainView") : 0 < (i = this.ActivityBaseData
                .GetUnFinishPreGuideQuestId()) && UiManager_1.UiManager.OpenView("QuestView", i)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIText],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.RQ_]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(0),
            i = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, await this.LNe
                .CreateThenShowByActorAsync(i.GetOwner()), this.GetItem(1)),
            i = (this.DNe = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, await this.DNe
                .CreateThenShowByActorAsync(i.GetOwner()), this.GetItem(2)),
            i = (this.UNe = new ActivityRewardList_1.ActivityRewardList, await this.UNe
                .CreateThenShowByActorAsync(i.GetOwner()), this.GetItem(3));
        this.ANe = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(this.ActivityBaseData), await this.ANe
            .CreateThenShowByActorAsync(i.GetOwner())
    }
    OnStart() {
        var i, t, e = this.ActivityBaseData.LocalConfig;
        e && (t = e.DescTheme, i = !StringUtils_1.StringUtils.IsEmpty(t), this.LNe.SetSubTitleVisible(i), i &&
            this.LNe.SetSubTitleByTextId(t), this.LNe.SetActivityBaseData(this.ActivityBaseData), this.LNe
            .SetTitleByText(this.ActivityBaseData.GetTitle()), i = e.Desc, this.DNe.SetContentByTextId(i),
            t = this.ActivityBaseData.GetPreviewReward(), this.UNe.SetCommonTitle(), this.UNe
            .InitGridLayout(this.UNe.InitCommonGridItem), this.UNe.RefreshItemLayout(t), this.ANe
            .FunctionButton.SetFunction(this.DFe), this.OnRefreshView())
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa)
    }
    OnRefreshView() {
        this.FNe(), this.BNe(), this._Fe()
    }
    OnTimer(i) {
        this.FNe()
    }
    BNe() {
        this.GetItem(6)
            .SetUIActive(this.ActivityBaseData.GetRewardRedDotState()), this.ANe.SetFunctionRedDotVisible(this
                .ActivityBaseData.GetActivityRedDotState())
    }
    FNe() {
        var [i, t] = this.GetTimeVisibleAndRemainTime();
        this.LNe.SetTimeTextVisible(i), i && this.LNe.SetTimeTextByText(t)
    }
    _Fe() {
        this.A3d();
        var i = {
                UnlockBtnFunction: this.DFe
            },
            i = (this.ANe.RefreshGeneralPerformance(i), this.ActivityBaseData.GetLevelUnlockRedDotState());
        i && this.ANe.SetPanelTipByTextId("SurvivorsNewLevelUnlock"), this.ANe.SetPanelTipVisible(i)
    }
    A3d() {
        var i = this.ActivityBaseData.GetFinishedRewardTaskCount(),
            t = this.ActivityBaseData.RewardTaskMap.size;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "SurvivorsReward", i, t)
    }
}
exports.SurvivorsActivitySubView = SurvivorsActivitySubView;
//# sourceMappingURL=SurvivorsActivitySubView.js.map
