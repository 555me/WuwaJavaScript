"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LifePointSubView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
WorldMapController_1 = require("../../../WorldMap/WorldMapController");
ActivityController_1 = require("../../ActivityController");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo");
class LifePointSubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.YPu = void 0;
        this.Q6a = void 0;
        this.DFe = i =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var i = this.ActivityBaseData.GetUnFinishPreGuideQuestId();
                0 < i ? UiManager_1.UiManager.OpenView("QuestView", i) : (i = {
                    MarkId: ConfigManager_1.ConfigManager.LifePointDrawConfig.GetLifePointDrawActivityById(this.ActivityBaseData.Id).MarkId,
                    MarkType: 0,
                    OpenFogId: 0
                }, WorldMapController_1.WorldMapController.OpenView(2, !1, i))
            })
        };
        this.$R1 = () =>
        {
            var i = this.YPu.RedPointShowState;
            this.Q6a?.SetFunctionRedDotVisible(i)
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
        this.YPu = this.ActivityBaseData
    }
    OnBeforeShow()
    {
        0 < this.ActivityBaseData.GetUnFinishPreGuideQuestId() ? this.Q6a.SetBtnText("LifePointQuestUnFinish") : this.Q6a.SetBtnText("LifePointQuestFinish");
        this.RefreshProgressText();
        this.$R1()
    }
    RefreshProgressText()
    {
        var i = ModelManager_1.ModelManager.LifePointDrawModel.GetProgressByActivityId(this.YPu.Id, "Colorful_Finish_Progress_Activity");
        this.GetText(1)?.SetText(i)
    }
}
exports.LifePointSubView = LifePointSubView;
//# sourceMappingURL=LifePointSubView.js.map
