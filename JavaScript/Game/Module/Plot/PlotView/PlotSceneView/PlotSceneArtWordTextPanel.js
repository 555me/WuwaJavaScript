"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotSceneArtWordTextPanel = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../Util/LguiUtil");
class PlotSceneArtWordTextPanel extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    ApplyConfig(e)
    {
        var t = this.GetText(0);
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, e.TextKey), StringUtils_1.StringUtils.IsEmpty(e.Color) || t?.SetColor(UE.Color.FromHex(e.Color)), 0 < e.Size && t?.SetFontSize(e.Size)
    }
}
exports.PlotSceneArtWordTextPanel = PlotSceneArtWordTextPanel;
//# sourceMappingURL=PlotSceneArtWordTextPanel.js.map
