"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueSubView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityDescriptionTypeA_1 = require(
        "../../Activity/ActivityContent/UniversalComponents/Content/ActivityDescriptionTypeA"),
    ActivityRewardList_1 = require("../../Activity/ActivityContent/UniversalComponents/Content/ActivityRewardList"),
    ActivityFunctionalTypeA_1 = require(
        "../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityTitleTypeA_1 = require("../../Activity/ActivityContent/UniversalComponents/Title/ActivityTitleTypeA"),
    ActivitySubViewBase_1 = require("../../Activity/View/SubView/ActivitySubViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class WeeklyRogueSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.LNe = void 0, this.DNe = void 0, this.UNe =
            void 0, this.ANe = void 0, this.DFe = () => {
                var t;
                this.ActivityBaseData?.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView(
                    "WeeklyRogueActivityView", 0) : 0 < (t = this.ActivityBaseData
                    .GetUnFinishPreGuideQuestId()) && UiManager_1.UiManager.OpenView("QuestView", t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        var t = this.GetItem(0),
            t = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, await this.LNe
                .CreateThenShowByActorAsync(t.GetOwner()), this.GetItem(1)),
            t = (this.DNe = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, await this.DNe
                .CreateThenShowByActorAsync(t.GetOwner()), this.GetItem(2)),
            t = (this.UNe = new ActivityRewardList_1.ActivityRewardList, await this.UNe
                .CreateThenShowByActorAsync(t.GetOwner()), this.GetItem(3));
        this.ANe = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(this.ActivityBaseData), await this.ANe
            .CreateThenShowByActorAsync(t.GetOwner())
    }
    OnStart() {
        var t, i, e = this.ActivityBaseData.LocalConfig;
        e && (t = e.DescTheme, i = !StringUtils_1.StringUtils.IsEmpty(t), this.LNe.SetSubTitleVisible(i), i &&
            this.LNe.SetSubTitleByTextId(t), this.LNe.SetActivityBaseData(this.ActivityBaseData), this.LNe
            .SetTitleByText(this.ActivityBaseData.GetTitle()), i = e.Desc, this.DNe.SetContentByTextId(i),
            t = this.ActivityBaseData.GetPreviewReward(), this.UNe.SetTitleByTextId(
                "CollectActivity_reward"), this.UNe.InitGridLayout(this.UNe.InitCommonGridItem), this.UNe
            .RefreshItemLayout(t), this.ANe.FunctionButton.SetFunction(this.DFe), e = MultiTextLang_1
            .configMultiTextLang.GetLocalTextNew("CollectActivity_Button_ahead"), this.ANe.FunctionButton
            .SetText(e), i = this.ActivityBaseData?.GetCycleConfig(), this.SetTextureByPath(i
                .ViewBackground, this.GetTexture(7)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6),
                "PrefabTextItem_1382682910_Text", this.ActivityBaseData.Score.toString(), i.MaxScore), this
            .GetItem(5)
            ?.SetUIActive(!1), this.OnRefreshView())
    }
    OnRefreshView() {
        this.FNe(), this.BNe(), this._Fe(), this.l3e()
    }
    OnTimer(t) {
        this.FNe()
    }
    BNe() {
        var t = this.ActivityBaseData.HasNewCycle();
        t && this.ANe.SetPanelTipByTextId("WeRougeCycleUpdateBubbleText"), this.ANe.SetPanelTipVisible(t), this
            .ANe.SetFunctionRedDotVisible(t)
    }
    FNe() {
        var t, i = this.ActivityBaseData?.GetCycleCountDownData();
        i && (t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("WeeklyRogue_Activity_Time"), t =
            StringUtils_1.StringUtils.Format(t, i.CountDownText), this.LNe.SetTimeTextByText(t))
    }
    _Fe() {
        this.ActivityBaseData.IsUnLock() ? (this.ANe.FunctionButton?.SetUiActive(!0), this.ANe
            .SetPanelConditionVisible(!1)) : (this.ANe.SetPanelTipVisible(!1), this.ANe.FunctionButton
            ?.SetUiActive(!1), this.ANe.SetPerformanceConditionLock(this.ActivityBaseData.ConditionGroupId,
                this.ActivityBaseData.Id))
    }
    l3e() {
        var t = this.ActivityBaseData?.GetCycleConfig();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "PrefabTextItem_1382682910_Text", this
            .ActivityBaseData.Score.toString(), t.MaxScore)
    }
}
exports.WeeklyRogueSubView = WeeklyRogueSubView;
//# sourceMappingURL=WeeklyRogueSubView.js.map
