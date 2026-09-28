"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivitySubViewFunPlay = void 0;
const UE = require("ue");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityController_1 = require("../../ActivityController");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo");
class ActivitySubViewFunPlay extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityBaseData = void 0;
        this.CommonInfoPanel = void 0;
        this.tWt = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                this.ActivityBaseData.SetClickRedDotState();
                this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView("ActivityFunPlayView"; this.ActivityBaseData) : UiManager_1.UiManager.OpenView("QuestView"; this.ActivityBaseData.GetUnFinishPreGuideQuestId())
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture]]
    }
    async OnBeforeStartAsync()
    {
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.CommonInfoPanel.SetData(this.ActivityBaseData);
        this.CommonInfoPanel.SetClickFunc(this.tWt);
        var i = this.GetItem(0).GetOwner();
        await this.CommonInfoPanel.CreateThenShowByActorAsync(i);
        this.CommonInfoPanel.SetBtnText("PrefabTextItem_708485707_Text");
        this.SetTextureByPath(this.ActivityBaseData.BgTexturePath; this.GetTexture(1))
    }
    OnRefreshView()
    {
        this.CommonInfoPanel?.SetFunctionRedDotVisible(this.ActivityBaseData.CheckRedDot())
    }
}
exports.ActivitySubViewFunPlay = ActivitySubViewFunPlay;
//# sourceMappingURL=ActivitySubViewFunPlay.js.map
