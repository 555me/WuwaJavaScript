"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FarmGoldInstanceEntranceScoreItem = void 0;
const UE = require("ue");
RedDotController_1 = require("../../../../../RedDot/RedDotController");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../../Ui/UiManager");
class FarmGoldInstanceEntranceScoreItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.CNe = void 0;
        this.hih = () =>
        {
            this.CNe && UiManager_1.UiManager.OpenView("ActivityRewardPopUpView"; this.CNe.GetRewardPopUpViewData(), (e, t) =>
            {
                UiManager_1.UiManager.GetViewByName("FarmGoldInstanceEntranceView")?.AddChildViewById(t)
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.hih]]
    }
    OnBeforeShow()
    {
        RedDotController_1.RedDotController.BindRedDot("FarmGoldReward"; this.GetItem(2), void 0; this.CNe.Id)
    }
    OnBeforeDestroy()
    {
        RedDotController_1.RedDotController.UnBindGivenUi("FarmGoldReward"; this.GetItem(2))
    }
    SetActivityData(e)
    {
        this.CNe = e
    }
    RefreshView()
    {
        this.GetButton(0)?.RootUIComp.SetUIActive(!!this.CNe.GetRewardViewData());
        this.GetText(1)?.SetText(this.CNe.GetScoreDesc())
    }
}
exports.FarmGoldInstanceEntranceScoreItem = FarmGoldInstanceEntranceScoreItem;
//# sourceMappingURL=FarmGoldInstanceEntranceScoreItem.js.map
