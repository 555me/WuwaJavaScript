"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ScratchTicketActivityView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase"),
    ActivityDescriptionTypeA_1 = require("../../UniversalComponents/Content/ActivityDescriptionTypeA"),
    ActivityRewardList_1 = require("../../UniversalComponents/Content/ActivityRewardList"),
    ActivityFunctionalTypeA_1 = require("../../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityTitleTypeA_1 = require("../../UniversalComponents/Title/ActivityTitleTypeA"),
    ScratchTicketConditionItem_1 = require("./Item/ScratchTicketConditionItem"),
    ScratchTicketProgressItem_1 = require("./Item/ScratchTicketProgressItem");
class ScratchTicketActivityView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.gLt = void 0, this.nnl = void 0, this.snl = void 0, this.anl = void 0, this
            .lnl = void 0, this.o8a = void 0, this.Lol = void 0, this.DFe = () => {
                var i;
                this.Lol.ActivityHasClick() || this.Lol.ClickRedDot(), this.Lol.GetPreGuideQuestFinishState() ?
                    0 === (i = this.Lol.GetScratchCardActivityConfig())
                    .JumpId ? UiManager_1.UiManager.OpenView("ScratchTicketMainView", this.Lol) :
                    SkipTaskManager_1.SkipTaskManager.RunByConfigId(i.JumpId) : UiManager_1.UiManager.OpenView(
                        "QuestView", this.Lol.GetUnFinishPreGuideQuestId())
            }, this.hnl = () => new ScratchTicketProgressItem_1.ScratchTicketProgressItem, this.n8a = () =>
            new ScratchTicketConditionItem_1.ScratchTicketConditionItem
    }
    OnSetData() {
        this.Lol = this.ActivityBaseData
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIHorizontalLayout],
            [6, UE.UITexture],
            [7, UE.UIText],
            [8, UE.UIVerticalLayout],
            [9, UE.UIItem],
            [10, UE.UISprite],
            [11, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.gLt = new ActivityTitleTypeA_1.ActivityTitleTypeA, await this.gLt.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner()), this.nnl = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, await this.nnl
            .CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), this.snl = new ActivityRewardList_1.ActivityRewardList, await this.snl
            .CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), this.anl = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(void 0),
            await this.anl.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner()), this.lnl = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5), this
                .hnl), this.o8a = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(8), this.n8a)
    }
    OnStart() {
        var i, t, e = this.Lol.LocalConfig;
        e && (this.gLt.SetActivityBaseData(this.Lol), this.gLt.SetTitleByText(this.Lol.GetTitle()), i = e
            .DescTheme, t = !StringUtils_1.StringUtils.IsEmpty(i), this.gLt.SetSubTitleVisible(t), t && this
            .gLt.SetSubTitleByTextId(i), this.nnl.SetContentByTextId(e.Desc), t = this.Lol
            .GetPreviewReward(), this.snl.SetTitleByTextId("CollectActivity_reward"), this.snl
            .InitGridLayout(this.snl.InitCommonGridItem), this.snl.RefreshItemLayout(t), this.anl
            .FunctionButton.SetFunction(this.DFe))
    }
    OnRefreshView() {
        var i, t, e, s = this.Lol.GetScratchCardActivityConfig();
        s && (e = this.Lol.IsUnLock(), t = this.Lol.GetPreGuideQuestFinishState(), i = this.Lol
            .IsAllRoundFinish(), this.anl.SetPanelConditionVisible(!e), this.FNe(), e || this.anl
            .SetPerformanceConditionLock(this.Lol.ConditionGroupId, this.Lol.Id), this.anl.FunctionButton
            .SetUiActive(e), this.anl.FunctionButton.SetShowText(t ? "ScratchCardActivity_JoinIn02" :
                "ScratchCardActivity_JoinIn01"), this.anl.FunctionButton.SetRedDotVisible(this.Lol
                .RedPointShowState), this.nnl.SetUiActive(!t), this.GetItem(9)
            .SetUIActive(t && i), this.GetItem(4)
            .SetUIActive(t), e = this.Lol.GetRoundDataList(), this.lnl.RefreshByData(e), t && !i && (e =
                this.Lol.GetConditionDataList(), this.o8a.RefreshByData(e), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.SetActivityViewCurrency, [s.ItemId])), this.GetItem(11)
            .SetUIActive(!i), t = this.Lol.GetFirstProgressRoundData()) && (e = t.Config.TogRoundIcon, this
            .SetSpriteByPath(e, this.GetSprite(10), !1, void 0))
    }
    FNe() {
        var [, i] = this.GetTimeVisibleAndRemainTime();
        this.gLt.SetTimeTextByText(i)
    }
    OnTimer(i) {
        this.FNe()
    }
}
exports.ScratchTicketActivityView = ScratchTicketActivityView;
//# sourceMappingURL=ScratchTicketActivityView.js.map
