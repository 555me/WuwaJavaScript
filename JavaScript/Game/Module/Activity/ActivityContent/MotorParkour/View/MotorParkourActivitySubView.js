"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorParkourActivitySubView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiManager_1 = require("../../../../../Ui/UiManager");
ActivityController_1 = require("../../../ActivityController");
ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../../View/SubView/ActivitySubViewGeneralInfo");
class MotorParkourActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase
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
                var e;
                this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView("MotorParkourMainView"; this.ActivityBaseData) : (e = this.ActivityBaseData.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", e))
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture], [2, UE.UITexture]]
    }
    async OnBeforeStartAsync()
    {
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.CommonInfoPanel.SetData(this.ActivityBaseData);
        var e = [this.CommonInfoPanel.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())];
        e = (await Promise.all(e); this.CommonInfoPanel?.SetBtnText("LongShanStage_Join01"); this.CommonInfoPanel?.SetClickFunc(this.tWt); 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender());
        i = e ? "T_LevelSelectBgFemale" : "T_LevelSelectBgMale";
        i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i);
        i = (this.SetTextureByPath(i; this.GetTexture(1)), e ? "T_RoleFemale" : "T_RoleMale");
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i);
        this.SetTextureByPath(e; this.GetTexture(2))
    }
    OnRefreshView()
    {
        this.CommonInfoPanel.SetFunctionRedDotVisible(this.ActivityBaseData.RedPointShowState);
        this.CommonInfoPanel?.OnRefreshView()
    }
}
exports.MotorParkourActivitySubView = MotorParkourActivitySubView;
//# sourceMappingURL=MotorParkourActivitySubView.js.map
