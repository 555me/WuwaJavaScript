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
        this.i5S = void 0;
        this.CommonInfoPanel = void 0;
        this.r5S = e =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var e;
                ModelManager_1.ModelManager.GameModeModel.IsMulti ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Farm_ConnectBan") : void 0 !== this.i5S && (this.i5S.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView("MatchThreeSelectLevelView") : (e = this.i5S.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", e)))
            })
        };
        this.o5S = e =>
        {
            this.i5S && e === this.i5S.Id && (this.Nqe(); this.BNe())
        };
        this.n5S = e =>
        {
            this.Nqe();
            this.BNe()
        }
    }
    OnSetData()
    {
        this.i5S = this.ActivityBaseData
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.CommonInfoPanel.SetData(this.ActivityBaseData), await this.CommonInfoPanel.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.CommonInfoPanel.SetClickFunc(this.r5S);
        this.CommonInfoPanel.SetBtnText("CollectActivity_Button_ahead")
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.o5S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate; this.n5S)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.o5S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate; this.n5S)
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
        this.i5S && (e = this.i5S.GetPreGuideQuestFinishState(); this.GetItem(1)?.SetUIActive(e); this.GetText(2)?.SetUIActive(e), e) && (e = this.i5S.GetCompleteChallengeCount(); t = this.i5S.GetDisplayChallengeCount(); this.GetText(2)?.SetText(e + "/" + t))
    }
    BNe()
    {
        this.i5S && this.CommonInfoPanel && this.CommonInfoPanel.SetFunctionRedDotVisible(this.i5S.GetExDataRedPointShowState())
    }
}
exports.ActivityMatchThreeSubView = ActivityMatchThreeSubView;
//# sourceMappingURL=ActivityMatchThreeSubView.js.map
