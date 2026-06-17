"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BabelTowerSubView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityDescriptionTypeA_1 = require("../UniversalComponents/Content/ActivityDescriptionTypeA"),
    ActivityRewardList_1 = require("../UniversalComponents/Content/ActivityRewardList"),
    ActivityFunctionalTypeA_1 = require("../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA"),
    BabelTowerController_1 = require("./BabelTowerController");
class BabelTowerSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.LNe = void 0, this.DNe = void 0, this.UNe = void 0, this.ANe = void 0, this
            .DFe = () => {
                var t;
                this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView(
                    "BabelTowerMainView") : (t = this.ActivityBaseData.GetUnFinishPreGuideQuestId(),
                    UiManager_1.UiManager.OpenView("QuestView", t))
            }, this.Ud_ = () => {
                var t;
                this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView(
                    "BabelTowerQuestView") : (t = this.ActivityBaseData.GetUnFinishPreGuideQuestId(),
                    UiManager_1.UiManager.OpenView("QuestView", t))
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
            [7, UE.UIText]
        ], this.BtnBindInfo = [
            [4, this.Ud_]
        ]
    }
    async OnBeforeStartAsync() {
        var t = this.GetItem(0),
            i = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, this.GetItem(1)),
            e = (this.DNe = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, this.GetItem(2)),
            s = (this.UNe = new ActivityRewardList_1.ActivityRewardList, this.GetItem(3));
        this.ANe = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(this.ActivityBaseData), await Promise
            .all([this.LNe.CreateThenShowByActorAsync(t.GetOwner()), this.DNe.CreateThenShowByActorAsync(i
                    .GetOwner()), this.UNe.CreateThenShowByActorAsync(e.GetOwner()), this.ANe
                .CreateThenShowByActorAsync(s.GetOwner())
            ]), this.UNe.InitGridLayout(this.UNe.InitCommonGridItem), this.ANe.FunctionButton.SetFunction(this
                .DFe), this.ANe.SetRewardButtonVisible(!1)
    }
    OnStart() {
        RedDotController_1.RedDotController.BindRedDot("BabelTowerQuestRedDot", this.GetItem(5))
    }
    OnBeforeDestroy() {
        RedDotController_1.RedDotController.UnBindGivenUi("BabelTowerQuestRedDot", this.GetItem(5))
    }
    OnRefreshView() {
        this.ActivityBaseData.LocalConfig && (this.Pqe(), this.mGe(), this.jqe(), this._Oe(), this.gbc(), this
            .r60())
    }
    r60() {
        var [t, i] = BabelTowerController_1.BabelTowerController.GetBabelTowerData()
            .GetNormalQuestCount();
        this.GetText(6)
            .SetText("/" + i), this.GetText(7)
            .SetText("" + t)
    }
    Pqe() {
        var t = this.ActivityBaseData.LocalConfig,
            i = t.DescTheme,
            t = t.Desc,
            e = !StringUtils_1.StringUtils.IsEmpty(i);
        this.LNe.SetSubTitleVisible(e), e && this.LNe.SetSubTitleByTextId(i), this.DNe.SetContentByTextId(t)
    }
    mGe() {
        this.LNe.SetActivityBaseData(this.ActivityBaseData), this.LNe.SetTitleByText(this.ActivityBaseData
            .GetTitle());
        var [t, i] = this.GetTimeVisibleAndRemainTime();
        this.LNe.SetTimeTextVisible(t), t && this.LNe.SetTimeTextByText(i)
    }
    jqe() {
        var t = this.ActivityBaseData.GetPreviewReward();
        this.UNe.RefreshItemLayout(t)
    }
    _Oe() {
        var t = this.ActivityBaseData.IsUnLock();
        this.ANe.SetPanelConditionVisible(!t), t || this.ANe.SetPerformanceConditionLock(this.ActivityBaseData
            .ConditionGroupId, this.ActivityBaseData.Id), this.ANe.FunctionButton.SetUiActive(t)
    }
    gbc() {
        var t = BabelTowerController_1.BabelTowerController.GetBabelTowerData(),
            t = t.GetDifficultyNewLevelRedDot(0) || t.GetDifficultyNewLevelRedDot(1);
        this.ANe.SetFunctionRedDotVisible(t)
    }
}
exports.BabelTowerSubView = BabelTowerSubView;
//# sourceMappingURL=BabelTowerSubView.js.map
