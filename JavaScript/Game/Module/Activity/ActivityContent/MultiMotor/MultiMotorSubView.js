"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiMotorSubView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityDescriptionTypeA_1 = require("../UniversalComponents/Content/ActivityDescriptionTypeA"),
    ActivityRewardList_1 = require("../UniversalComponents/Content/ActivityRewardList"),
    ActivityFunctionalTypeA_1 = require("../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA");
class MultiMotorSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.LNe = void 0, this.DNe = void 0, this.UNe = void 0, this.ANe = void 0, this.DFe = () => {
            var i;
            ModelManager_1.ModelManager.GameModeModel.IsMulti && !ModelManager_1.ModelManager.OnlineModel.GetIsMyTeam() ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MultiMotorOnlineDisable") : this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView("MultiMotorChoseLevelView") : (i = this.ActivityBaseData.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", i))
        }, this.R2e = () => {
            ModelManager_1.ModelManager.MowingTowerModel.CurrentSelectActivityId = this.ActivityBaseData.Id;
            var i = this.ActivityBaseData,
                t = i.GetLevelDataList();
            0 < t.length && (i = {
                ActivityData: i,
                SelectLevelData: t[0]
            }, UiManager_1.UiManager.OpenView("MultiMotorRewardView", i))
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
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [4, this.R2e]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(0),
            t = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, this.GetItem(1)),
            e = (this.DNe = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, this.GetItem(2)),
            s = (this.UNe = new ActivityRewardList_1.ActivityRewardList, this.GetItem(3));
        this.ANe = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(this.ActivityBaseData), await Promise.all([this.LNe.CreateThenShowByActorAsync(i.GetOwner()), this.DNe.CreateThenShowByActorAsync(t.GetOwner()), this.UNe.CreateThenShowByActorAsync(e.GetOwner()), this.ANe.CreateThenShowByActorAsync(s.GetOwner())]), this.UNe.InitGridLayout(this.UNe.InitCommonGridItem), this.ANe.FunctionButton.SetFunction(this.DFe)
    }
    OnStart() {}
    OnRefreshView() {
        this.ActivityBaseData.LocalConfig && (this.Pqe(), this.mGe(), this.jqe(), this.VNe(), this._Oe())
    }
    Pqe() {
        var i = this.ActivityBaseData.LocalConfig,
            t = i.DescTheme,
            i = i.Desc,
            e = !StringUtils_1.StringUtils.IsEmpty(t);
        this.LNe.SetSubTitleVisible(e), e && this.LNe.SetSubTitleByTextId(t), this.DNe.SetContentByTextId(i)
    }
    mGe() {
        this.LNe.SetActivityBaseData(this.ActivityBaseData), this.LNe.SetTitleByText(this.ActivityBaseData.GetTitle());
        var [i, t] = this.GetTimeVisibleAndRemainTime();
        this.LNe.SetTimeTextVisible(i), i && this.LNe.SetTimeTextByText(t)
    }
    jqe() {
        var i = this.ActivityBaseData.GetPreviewReward();
        this.UNe.SetTitleByTextId("BossRushCollectReward"), this.UNe.RefreshItemLayout(i)
    }
    VNe() {
        var i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("BossRushEnterText");
        this.ANe.FunctionButton.SetText(i)
    }
    OnTimer(i) {
        super.OnTimer(i), this.mGe()
    }
    _Oe() {
        this.GetItem(3)?.SetUIActive(!0);
        var i = this.ActivityBaseData.IsUnLock();
        this.ANe.SetPanelConditionVisible(!i), this.ANe.FunctionButton.SetUiActive(i), i || this.ANe.SetPerformanceConditionLock(this.ActivityBaseData.ConditionGroupId, this.ActivityBaseData.Id)
    }
}
exports.MultiMotorSubView = MultiMotorSubView;
//# sourceMappingURL=MultiMotorSubView.js.map