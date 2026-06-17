"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoonSignInSubView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityDescriptionTypeA_1 = require("../UniversalComponents/Content/ActivityDescriptionTypeA"),
    ActivityRewardList_1 = require("../UniversalComponents/Content/ActivityRewardList"),
    ActivityFunctionalTypeA_1 = require("../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA"),
    MoonSignInController_1 = require("./MoonSignInController");
class MoonSignInSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.LNe = void 0, this.DNe = void 0, this.UNe = void 0, this.ANe = void 0, this
            .DFe = () => {
                var i;
                this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView(
                    "MoonSignInMainView") : (i = this.ActivityBaseData.GetUnFinishPreGuideQuestId(),
                    UiManager_1.UiManager.OpenView("QuestView", i))
            }, this.YDo = () => {
                var i;
                this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView(
                    "MoonSignInRewardView") : (i = this.ActivityBaseData.GetUnFinishPreGuideQuestId(),
                    UiManager_1.UiManager.OpenView("QuestView", i))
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
            [6, UE.UIItem],
            [7, UE.SpineSkeletonAnimationComponent],
            [8, UE.SpineSkeletonAnimationComponent],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.YDo]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(0),
            t = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, this.GetItem(1)),
            e = (this.DNe = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, this.GetItem(2)),
            s = (this.UNe = new ActivityRewardList_1.ActivityRewardList, this.GetItem(3));
        this.ANe = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(this.ActivityBaseData), await Promise
            .all([this.LNe.CreateThenShowByActorAsync(i.GetOwner()), this.DNe.CreateThenShowByActorAsync(t
                    .GetOwner()), this.UNe.CreateThenShowByActorAsync(e.GetOwner()), this.ANe
                .CreateThenShowByActorAsync(s.GetOwner())
            ]), this.UNe.InitGridLayout(this.UNe.InitCommonGridItem), this.ANe.FunctionButton.SetFunction(this
                .DFe)
    }
    OnStart() {
        var i = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        this.GetItem(9)
            .SetUIActive(i), this.GetItem(10)
            .SetUIActive(!i), (i ? this.GetSpine(7) : this.GetSpine(8))
            .SetAnimation(0, "Idle", !0)
    }
    OnTimer(i) {
        this.FNe()
    }
    OnRefreshView() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetActivityViewCurrency, [this.ActivityBaseData
            .UseItemId
        ]), this.ActivityBaseData.LocalConfig && (this.Pqe(), this.mGe(), this.jqe(), this._Oe(), this
        .wrd(), this.Lrd())
    }
    Pqe() {
        var i = this.ActivityBaseData.LocalConfig,
            t = i.DescTheme,
            i = i.Desc,
            e = !StringUtils_1.StringUtils.IsEmpty(t);
        this.LNe.SetSubTitleVisible(e), e && this.LNe.SetSubTitleByTextId(t), this.DNe.SetContentByTextId(i)
    }
    mGe() {
        this.LNe.SetActivityBaseData(this.ActivityBaseData), this.LNe.SetTitleByText(this.ActivityBaseData
            .GetTitle()), this.FNe()
    }
    FNe() {
        var [i, t] = this.GetTimeVisibleAndRemainTime();
        this.LNe.SetTimeTextVisible(i), i && this.LNe.SetTimeTextByText(t)
    }
    jqe() {
        var i = this.ActivityBaseData.GetPreviewReward();
        this.UNe.RefreshItemLayout(i)
    }
    _Oe() {
        var i = this.ActivityBaseData.IsUnLock();
        this.ANe.SetPanelConditionVisible(!i), i || this.ANe.SetPerformanceConditionLock(this.ActivityBaseData
            .ConditionGroupId, this.ActivityBaseData.Id), this.ANe.FunctionButton.SetUiActive(i)
    }
    wrd() {
        var i = MoonSignInController_1.MoonSignInController.GetData();
        i && this.GetText(5)
            .SetText(i.GetMoonPhaseProgress())
    }
    Lrd() {
        var i = MoonSignInController_1.MoonSignInController.GetData();
        i && (this.GetItem(6)
            .SetUIActive(i.GetCanGetMoonGrandReward()), this.ANe.SetFunctionRedDotVisible(i.GetAnyRedDot()))
    }
}
exports.MoonSignInSubView = MoonSignInSubView;
//# sourceMappingURL=MoonSignInSubView.js.map
