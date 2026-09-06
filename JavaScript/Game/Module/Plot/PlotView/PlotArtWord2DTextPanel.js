"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotArtWord2dTextPanel = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../Util/LguiUtil");
class PlotArtWord2dTextPanel extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    SetTextKey(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e)
    }
    SetTextAlpha(e)
    {
        this.GetText(0)?.SetAlpha(e)
    }
    GetTextActor()
    {
        return this.GetText(0)?.GetOwner()
    }
}
exports.PlotArtWord2dTextPanel = PlotArtWord2dTextPanel;
//# sourceMappingURL=PlotArtWord2DTextPanel.js.map
