"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FlowActionFadeInScreen = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
LevelLoadingController_1 = require("../../LevelLoading/LevelLoadingController");
FlowActionBase_1 = require("./FlowActionBase");
class FlowActionFadeInScreen extends FlowActionBase_1.FlowActionBase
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
        ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!1);
        var e = this.ActionInfo.Params;
        ModelManager_1.ModelManager.PlotModel.IsFadeIn = !0;
        ModelManager_1.ModelManager.PlotModel.BlackScreenType = 1, e.FadeBackground ? (ModelManager_1.ModelManager.PlotModel.BlackScreenType = 0, ControllerHolder_1.ControllerHolder.FadeBackgroundController.OpenFadeBackground(e.FadeBackground); this.RecordAction(); this.yDe()) : ("LevelC" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel && void 0 !== e.TypeOverride ? ModelManager_1.ModelManager.PlotModel.BlackScreenType = 1 : ModelManager_1.ModelManager.PlotModel.BlackScreenType = 0; 0 === ModelManager_1.ModelManager.PlotModel.BlackScreenType ? LevelLoadingController_1.LevelLoadingController.OpenLoading(0, 3, "FlowActionFadeInScreen"; this.yDe, e?.Ease?.Duration, e?.ScreenType ? e.ScreenType : LevelLoadingController_1.LevelLoadingController.CameraFade.ColorSearch()) : ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.PlotViewBgFadeBlackScreen(!0; this.yDe); this.RecordAction())
    }
    OnBackgroundExecute()
    {
        ModelManager_1.ModelManager.PlotModel.IsFadeIn = !0;
        this.FinishExecute(!0)
    }
    OnRollback(e, o)
    {
        ControllerHolder_1.ControllerHolder.FadeBackgroundController.CloseFadeBackground(), LevelLoadingController_1.LevelLoadingController.CloseLoading(0, "FlowActionFadeInScreen_Rollback")
    }
}
exports.FlowActionFadeInScreen = FlowActionFadeInScreen;
//# sourceMappingURL=FlowActionFadeInScreen.js.map
