"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FlowActionFadeOutScreen = void 0;
const Global_1 = require("../../../Global");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
LevelLoadingController_1 = require("../../LevelLoading/LevelLoadingController");
PlotModel_1 = require("../PlotModel");
FlowActionBase_1 = require("./FlowActionBase");
class FlowActionFadeOutScreen extends FlowActionBase_1.FlowActionBase
{
    constructor()
    {
        super(...arguments);
        this.yDe = () =>
        {
            this.FinishExecute(!0)
        }
    }
    OnExecute()
    {
        ControllerHolder_1.ControllerHolder.FadeBackgroundController.CloseFadeBackground(), ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!0);
        var e = this.ActionInfo.Params;
        ModelManager_1.ModelManager.PlotModel.IsFadeIn = !1;
        ModelManager_1.ModelManager.PlotModel.LastPlotAspect = PlotModel_1.INVALID_NUM;
        1 === ModelManager_1.ModelManager.PlotModel.BlackScreenType && "LevelC" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel ? ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.PlotViewBgFadeBlackScreen(!1; this.yDe) : (Global_1.Global.CharacterCameraManager.FadeAmount = 0, LevelLoadingController_1.LevelLoadingController.CloseLoading(0, "FlowActionFadeOutScreen"; this.yDe, e?.Ease?.Duration))
    }
    OnBackgroundExecute()
    {
        ControllerHolder_1.ControllerHolder.FadeBackgroundController.CloseFadeBackground();
        ModelManager_1.ModelManager.PlotModel.IsFadeIn = !1;
        this.FinishExecute(!0)
    }
}
exports.FlowActionFadeOutScreen = FlowActionFadeOutScreen;
//# sourceMappingURL=FlowActionFadeOutScreen.js.map
