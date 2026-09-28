"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityEncircleSubView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
ActivityController_1 = require("../../ActivityController");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo");
ActivityEncircleController_1 = require("./ActivityEncircleController");
class ActivityEncircleSubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.CommonInfoPanel = void 0;
        this.GTg = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var e;
                ModelManager_1.ModelManager.GameModeModel.IsMulti ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Farm_ConnectBan") : this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView("EncircleSelectLevelView") : (e = this.ActivityBaseData.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", e))
            })
        };
        this.FTg = e =>
        {
            this.Nqe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EncircleDataUpdate; this.FTg)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EncircleDataUpdate; this.FTg)
    }
    async OnBeforeStartAsync()
    {
        var e = [];
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.CommonInfoPanel.SetData(this.ActivityBaseData), e.push(this.CommonInfoPanel.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), await Promise.all(e);
        this.CommonInfoPanel.SetClickFunc(this.GTg);
        this.CommonInfoPanel.SetBtnText("Encircle_OpenBtn_Text")
    }
    OnRefreshView()
    {
        this.BNe()
    }
    BNe()
    {
        this.CommonInfoPanel.SetFunctionRedDotVisible(ActivityEncircleController_1.ActivityEncircleController.GetRedPointShow())
    }
    OnStart()
    {
        this.Nqe()
    }
    Nqe()
    {
        var e = ActivityEncircleController_1.ActivityEncircleController.GetEncircleData();
        this.GetText(2)?.SetText(e.GetCompleteChallengeCount().toString() + "/" + e.GetCurrentChallengeCount().toString())
    }
}
exports.ActivityEncircleSubView = ActivityEncircleSubView;
//# sourceMappingURL=ActivityEncircleSubView.js.map
