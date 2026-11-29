"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotSceneArtWordTextPanel = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
FloatingSubtitleLanguageUtil_1 = require("../FloatingSubtitleLanguageUtil");
FloatingSubtitleSpaceMarkWatcher_1 = require("../FloatingSubtitleSpaceMarkWatcher");
class PlotSceneArtWordTextPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.poE = void 0;
        this.voE = void 0;
        this.yoE = new FloatingSubtitleSpaceMarkWatcher_1.FloatingSubtitleSpaceMarkWatcher
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem]]
    }
    ApplyConfig(t, e, i)
    {
        var a = this.GetText(0);
        a?.SetText(e), StringUtils_1.StringUtils.IsEmpty(t.Color) || a?.SetColor(UE.Color.FromHex(t.Color)), 0 < i && (a?.SetFontSize(i), FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.EnableTextAdaptSize(a));
        this.SoE(a, FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.GetLayoutScale(i));
        this.yoE.Start(a)
    }
    OnBeforeDestroy()
    {
        this.yoE.Stop()
    }
    SoE(t, e)
    {
        t && (this.voE ??= t.GetAnchorOffsetY(); t.SetAnchorOffsetY(this.voE * e));
        t = this.GetItem(1);
        t && (this.poE ??= t.GetAnchorOffsetY(); t.SetAnchorOffsetY(this.poE * e))
    }
}
exports.PlotSceneArtWordTextPanel = PlotSceneArtWordTextPanel;
//# sourceMappingURL=PlotSceneArtWordTextPanel.js.map
