"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivitySubViewSevenHills = void 0;
const UE = require("ue");
UiManager_1 = require("../../../../../../Ui/UiManager");
ActivityController_1 = require("../../../../ActivityController");
ActivitySubViewGeneralInfo_1 = require("../../../../View/SubView/ActivitySubViewGeneralInfo");
class ActivitySubViewSevenHills extends ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo
{
    constructor()
    {
        super(...arguments);
        this.ActivityBaseData = void 0;
        this.OnConfirmBtnClick = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                UiManager_1.UiManager.OpenView("SevenHillsMainView"; this.ActivityBaseData)
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIText]]
    }
    OnBeforeShow()
    {
        this.SetClickFunc(this.OnConfirmBtnClick);
        this.SetBtnText("LongShanStage_Join01");
        this.BNe();
        this.iDu()
    }
    iDu()
    {
        var i = this.ActivityBaseData.GetScoreItemCount();
        i = (this.GetText(4)?.SetText(i.toString()); this.ActivityBaseData.ScoreItemTotal);
        this.GetText(5)?.SetText("/" + i)
    }
    OnRefreshView()
    {
        this.RefreshFunction();
        this.RefreshTimerText();
        this.BNe();
        this.iDu()
    }
    BNe()
    {
        var i = this.ActivityBaseData.CheckAnyStageRed() || this.ActivityBaseData.CheckScoreRewardRedDot();
        this.SetFunctionRedDotVisible(i)
    }
}
exports.ActivitySubViewSevenHills = ActivitySubViewSevenHills;
//# sourceMappingURL=ActivitySubViewSevenHills.js.map
