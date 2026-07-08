"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CaptionItem = exports.TETRISGAME_HELP_ID = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../Ui/UiManager");
WuWaGoGlobal_1 = require("../WuWaGoGlobal");
exports.TETRISGAME_HELP_ID = 581;
class CaptionItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.epp = () =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(WuWaGoGlobal_1.WuWaGoGlobal.Setting.HelpId)
        };
        this.dV1 = () =>
        {
            ControllerHolder_1.ControllerHolder.WuWaGoController.IsDamageBatchActive() || UiManager_1.UiManager.OpenView("WuWaGoPauseView")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent]];
        this.BtnBindInfo = [[2;
this.epp], [3;
this.dV1]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        this.GetButton(2)?.RootUIComp.SetUIActive(!1);
        this.GetButton(3)?.RootUIComp.SetUIActive(!0)
    }
    SetCloseButtonInteractive(e)
    {
        this.GetButton(3)?.SetSelfInteractive(e)
    }
    SetRightTopButtonsVisible(e)
    {
        this.GetButton(3)?.RootUIComp.SetUIActive(e)
    }
}
exports.CaptionItem = CaptionItem;
//# sourceMappingURL=CaptionItem.js.map
