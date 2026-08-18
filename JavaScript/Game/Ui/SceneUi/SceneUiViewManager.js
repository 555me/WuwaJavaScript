"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneUiViewManager = void 0;
const PlotSequenceSceneWordArtView_1 = require("../../Module/Plot/PlotView/PlotSequenceSceneWordArtView");
SceneUiDefine_1 = require("./SceneUiDefine");
class SceneUiViewManager
{
    static Init()
    {
        SceneUiDefine_1.SceneUiStorage.Register([["PlotSequenceSceneWordArtView", () => new PlotSequenceSceneWordArtView_1.PlotSequenceSceneWordArtView, "UiView_MainStoryTextB"]])
    }
}
exports.SceneUiViewManager = SceneUiViewManager;
//# sourceMappingURL=SceneUiViewManager.js.map
