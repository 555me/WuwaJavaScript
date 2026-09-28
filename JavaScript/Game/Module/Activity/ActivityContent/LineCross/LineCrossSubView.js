"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LineCrossSubView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
WorldMapController_1 = require("../../../WorldMap/WorldMapController");
ActivityController_1 = require("../../ActivityController");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo");
class LineCrossSubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.kid = void 0;
        this.Q6a = void 0;
        this.DFe = e =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var e = this.ActivityBaseData.GetUnFinishPreGuideQuestId();
                0 < e ? UiManager_1.UiManager.OpenView("QuestView", e) : (e = {
                    MarkId: ConfigManager_1.ConfigManager.LineCrossConfig.GetLineCrossActivityById(this.ActivityBaseData.Id).MarkId,
                    MarkType: 0,
                    OpenFogId: 0
                }, WorldMapController_1.WorldMapController.OpenView(2, !1, e))
            })
        };
        this.$R1 = () =>
        {
            var e = this.kid.RedPointShowState;
            this.Q6a?.SetFunctionRedDotVisible(e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        this.Q6a = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.Q6a.SetData(this.ActivityBaseData);
        this.Q6a.SetClickFunc(this.DFe), await this.Q6a.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    OnStart()
    {
        this.kid = this.ActivityBaseData
    }
    OnBeforeShow()
    {
        0 < this.ActivityBaseData.GetUnFinishPreGuideQuestId() ? this.Q6a.SetBtnText("LineCrossQuestUnFinish") : this.Q6a.SetBtnText("LineCrossQuestFinish");
        this.RefreshProgressText();
        this.$R1()
    }
    RefreshProgressText()
    {
        var e = ModelManager_1.ModelManager.LineCrossModel.GetProgressByActivityId(this.kid.Id, "LineCross_Finish_Progress_Activity");
        this.GetText(1)?.SetText(e)
    }
}
exports.LineCrossSubView = LineCrossSubView;
//# sourceMappingURL=LineCrossSubView.js.map
