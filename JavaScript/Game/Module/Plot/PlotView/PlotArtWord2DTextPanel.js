"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotArtWord2dTextPanel = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../Util/LguiUtil");
FloatingSubtitleLanguageUtil_1 = require("./FloatingSubtitleLanguageUtil");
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
    ApplyLanguageScale(e)
    {
        var t;
        Math.abs(e - 1) < 1e-4 || (t = this.GetText(0)) && (e = t.GetSize() * e; t.SetFontSize(e); t.SetWidth(e))
    }
    SetTextAlpha(e)
    {
        this.GetText(0)?.SetAlpha(e)
    }
    ApplySpaceMark()
    {
        FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.ApplySpaceMark(this.GetText(0))
    }
    GetTextActor()
    {
        return this.GetText(0)?.GetOwner()
    }
}
exports.PlotArtWord2dTextPanel = PlotArtWord2dTextPanel;
//# sourceMappingURL=PlotArtWord2DTextPanel.js.map
