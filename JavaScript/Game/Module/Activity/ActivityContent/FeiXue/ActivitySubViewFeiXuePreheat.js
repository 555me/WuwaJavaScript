"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivitySubViewFeiXuePreheat = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo"),
    RecommendQuestTipsSubPanel_1 = require("../DirectTrain/SubView/RecommendQuestTipsSubPanel"),
    FeiXueDefine_1 = require("./FeiXueDefine");
class ActivitySubViewFeiXuePreheat extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.CommonInfoPanel = void 0, this.cxl = void 0,
            this.s6e = void 0, this.wNe = e => {
                this.ActivityBaseData.Id === e && this.CommonInfoPanel?.SetFunctionRedDotVisible(this.mGC())
            }, this.tWt = () => {
                var e;
                this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView(
                        "FeiXuePreheatMainView", this.ActivityBaseData) : (e = this.ActivityBaseData
                        .GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", e)),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshActivityTab, this
                        .ActivityBaseData.Id)
            }, this.g6e = () => {
                UiManager_1.UiManager.OpenView("FeiXuePreheatRewardView", this.ActivityBaseData)
            }, this.mxl = () => {
                ModelManager_1.ModelManager.QuestNewModel.GetQuest(FeiXueDefine_1.FEIXUE_RECOMMEND_QUEST_ID) ||
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(FeiXueDefine_1
                        .FEIXUE_NO_QUEST_TIPS_ID), UiManager_1.UiManager.OpenView("QuestView", FeiXueDefine_1
                        .FEIXUE_RECOMMEND_QUEST_ID)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.CommonInfoPanel
            .SetData(this.ActivityBaseData);
        var e = [this.CommonInfoPanel.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())],
            e = (await Promise.all(e), this.s6e = new ButtonItem_1.ButtonItem(this.GetItem(1)), this.s6e
                .SetFunction(this.g6e), this.GetItem(2));
        this.cxl = new RecommendQuestTipsSubPanel_1.RecommendQuestTipsSubPanel, await this.cxl
            .CreateThenShowByActorAsync(e.GetOwner()), this.cxl.BindClickBtnTipsCallBack(this.mxl)
    }
    OnRefreshView() {
        this.CommonInfoPanel?.OnRefreshView(), this.CommonInfoPanel?.SetFunctionRedDotVisible(this.mGC()), this
            ._Fe(), this.s6e?.SetRedDotVisible(this.ActivityBaseData.IsExistClaimableTask()), this.s6e?.SetText(
                this.ActivityBaseData.GetFinishedTaskNum() + "/" + this.ActivityBaseData.GetTotalTaskNum()),
            this.Cxl()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    mGC() {
        return this.ActivityBaseData.IsFirstDoingTaskIsUnClick() || this.ActivityBaseData.IsExistClaimableTask()
    }
    _Fe() {
        var e = this.CommonInfoPanel.GetFunctional(),
            i = {
                UnlockBtnTextId: FeiXueDefine_1.FEIXUE_UNLOCK_BTN_TEXT_ID,
                UnlockBtnFunction: this.tWt
            };
        e.RefreshGeneralPerformance(i)
    }
    PwC() {
        var e = this.ActivityBaseData.IsUnLock(),
            i = this.ActivityBaseData.CanPreOpen();
        return !e && i
    }
    Cxl() {
        var e = this.PwC();
        this.cxl.SetUiActive(e), e && this.cxl.SetTipsTxtByTextId(FeiXueDefine_1.FEIXUE_RECOMMEND_TEXT_ID)
    }
}
exports.ActivitySubViewFeiXuePreheat = ActivitySubViewFeiXuePreheat;
//# sourceMappingURL=ActivitySubViewFeiXuePreheat.js.map
