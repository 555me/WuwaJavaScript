"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityMatchThreeSubView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiManager_1 = require("../../../../../Ui/UiManager");
ActivityController_1 = require("../../../ActivityController");
ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../../View/SubView/ActivitySubViewGeneralInfo");
class ActivityMatchThreeSubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.DfM = void 0;
        this.CommonInfoPanel = void 0;
        this.AfM = e =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var e;
                ModelManager_1.ModelManager.GameModeModel.IsMulti ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Farm_ConnectBan") : void 0 !== this.DfM && (this.DfM.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView("MatchThreeSelectLevelView") : (e = this.DfM.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", e)))
            })
        };
        this.UfM = e =>
        {
            this.DfM && e === this.DfM.Id && (this.Nqe(); this.BNe())
        };
        this.BfM = e =>
        {
            this.Nqe();
            this.BNe()
        }
    }
    OnSetData()
    {
        this.DfM = this.ActivityBaseData
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.CommonInfoPanel.SetData(this.ActivityBaseData), await this.CommonInfoPanel.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.CommonInfoPanel.SetClickFunc(this.AfM);
        this.CommonInfoPanel.SetBtnText("CollectActivity_Button_ahead")
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.UfM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate; this.BfM)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.UfM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate; this.BfM)
    }
    OnStart()
    {
        this.Nqe();
        this.BNe()
    }
    OnRefreshView()
    {
        this.CommonInfoPanel?.OnRefreshView();
        this.Nqe();
        this.BNe()
    }
    Nqe()
    {
        var e, t;
        this.DfM && (e = this.DfM.GetPreGuideQuestFinishState(); this.GetItem(1)?.SetUIActive(e); this.GetText(2)?.SetUIActive(e), e) && (e = this.DfM.GetCompleteChallengeCount(); t = this.DfM.GetDisplayChallengeCount(); this.GetText(2)?.SetText(e + "/" + t))
    }
    BNe()
    {
        this.DfM && this.CommonInfoPanel && this.CommonInfoPanel.SetFunctionRedDotVisible(this.DfM.GetExDataRedPointShowState())
    }
}
exports.ActivityMatchThreeSubView = ActivityMatchThreeSubView;
//# sourceMappingURL=ActivityMatchThreeSubView.js.map
