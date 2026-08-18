"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotSequenceSceneWordArtView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
SceneUiView_1 = require("../../../Ui/SceneUi/SceneUiView");
class PlotSequenceSceneWordArtView extends SceneUiView_1.SceneUiView
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture]]
    }
    async OnBeforeStartAsync()
    {
        var e;
        i = this.GetOpenParamString();
        i && (e = this.GetTexture(0); i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i)) && await this.SetTextureAsync(i, e)
    }
}
exports.PlotSequenceSceneWordArtView = PlotSequenceSceneWordArtView;
//# sourceMappingURL=PlotSequenceSceneWordArtView.js.map
