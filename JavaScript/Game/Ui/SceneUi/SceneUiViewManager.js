"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneUiViewManager = void 0;
const PlotSceneArtWordView_1 = require("../../Module/Plot/PlotView/PlotSceneView/PlotSceneArtWordView");
PlotSequenceSceneWordArtView_1 = require("../../Module/Plot/PlotView/PlotSequenceSceneWordArtView");
SceneUiDefine_1 = require("./SceneUiDefine");
class SceneUiViewManager
{
    static Init()
    {
        SceneUiDefine_1.SceneUiStorage.Register([["PlotSequenceSceneWordArtView", () => new PlotSequenceSceneWordArtView_1.PlotSequenceSceneWordArtView, "UiView_MainStoryTextB"], ["PlotSceneArtWordView", () => new PlotSceneArtWordView_1.PlotSceneArtWordView, "UiView_PopupTextAMain"]])
    }
}
exports.SceneUiViewManager = SceneUiViewManager;
//# sourceMappingURL=SceneUiViewManager.js.map
