"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUpRecharge37InfoItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class TotalTopUpRecharge37InfoItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.wVc = void 0;
        this.fFo = () =>
        {
            this.wVc?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIText], [3, UE.UIButtonComponent]];
        this.BtnBindInfo = [[3;
this.fFo]]
    }
    SetScore(e)
    {
        this.GetText(1)?.SetText("" + e)
    }
    SetHelpVisible(e)
    {
        this.SetButtonUiActive(3, e)
    }
    SetHelpCallback(e)
    {
        this.wVc = e
    }
}
exports.TotalTopUpRecharge37InfoItem = TotalTopUpRecharge37InfoItem;
//# sourceMappingURL=TotalTopUpRecharge37InfoItem.js.map
