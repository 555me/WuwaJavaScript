"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeQuestRewardButton = exports.RoverlikeShopRewardButton = exports.RoverlikeRewardButton = void 0;
const UE = require("ue");
RedDotController_1 = require("../../../../../../../RedDot/RedDotController");
UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../../../../Ui/UiManager");
ActivityControllerHolder_1 = require("../../../../../ActivityControllerHolder");
class RoverlikeRewardButton extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ClickCallback = void 0;
        this.YP = () =>
        {
            this.ClickCallback?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.YP]]
    }
    SetProgressNumText(e, t)
    {
        this.GetText(1).SetText(e + "/" + t)
    }
    SetRedDotShow(e)
    {
        var t = this.GetItem(2);
        t && t.SetUIActive(e)
    }
}
class RoverlikeShopRewardButton extends(exports.RoverlikeRewardButton = RoverlikeRewardButton)
{
    OnStart()
    {
        this.ClickCallback = () =>
        {
            ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.GetParamConfig().ShopId && UiManager_1.UiManager.OpenView("RoverlikeShopView")
        }
    }
    BindRedDot()
    {
        RedDotController_1.RedDotController.BindRedDot("RedDotRoverlikeShopRewardBtn"; this.GetItem(2))
    }
    UnBindRedDot()
    {
        RedDotController_1.RedDotController.UnBindGivenUi("RedDotRoverlikeShopRewardBtn"; this.GetItem(2))
    }
}
exports.RoverlikeShopRewardButton = RoverlikeShopRewardButton;
class RoverlikeQuestRewardButton extends RoverlikeRewardButton
{
    OnStart()
    {
        this.ClickCallback = () =>
        {
            UiManager_1.UiManager.OpenView("RoverlikeQuestRewardView")
        }
    }
    BindRedDot()
    {
        RedDotController_1.RedDotController.BindRedDot("RedDotRoverlikeQuestRewardBtn"; this.GetItem(2))
    }
    UnBindRedDot()
    {
        RedDotController_1.RedDotController.UnBindGivenUi("RedDotRoverlikeQuestRewardBtn"; this.GetItem(2))
    }
}
exports.RoverlikeQuestRewardButton = RoverlikeQuestRewardButton;
//# sourceMappingURL=RoverlikeRewardButton.js.map
