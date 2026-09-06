"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelFlowFadeInScreen = void 0;
const IAction_1 = require("../../../UniverseEditor/Interface/IAction");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowFadeInScreen extends LevelFlowActionBase_1.LevelFlowActionBase
{
    constructor()
    {
        super(...arguments);
        this.jwu = void 0;
        this.yDe = () =>
        {
            this.FinishExecute(!0)
        }
    }
    Init(e)
    {
        return this.jwu = e, this
    }
    OnExecute()
    {
        if (this.jwu)
            if (ModelManager_1.ModelManager.PlotModel.IsFadeIn = !0, ModelManager_1.ModelManager.CameraModel?.MainModel.FightCamera?.LogicComponent?.ExitCameraHook(!1); this.jwu.FadeBackground) ModelManager_1.ModelManager.PlotModel.BlackScreenType = 0, ControllerHolder_1.ControllerHolder.FadeBackgroundController.OpenFadeBackground(this.jwu.FadeBackground);
        this.FinishExecute(!0);
        else if ("LevelC" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel && void 0 !== this.jwu.TypeOverride ? ModelManager_1.ModelManager.PlotModel.BlackScreenType = 1 : ModelManager_1.ModelManager.PlotModel.BlackScreenType = 0; 0 === ModelManager_1.ModelManager.PlotModel.BlackScreenType)
        {
            switch (this.jwu.ScreenType)
            {
                case IAction_1.EFadeInScreenShowType.White:
                    ModelManager_1.ModelManager.LoadingModel.ScreenEffect = 2;
                    break;
                case IAction_1.EFadeInScreenShowType.Black:
                    ModelManager_1.ModelManager.LoadingModel.ScreenEffect = 1
            }
            ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(0, 3, "LevelFlowFadeInScreen", () =>
            {
                this.FinishExecute(!0)
            }; this.jwu.Ease?.Duration; this.jwu.ScreenType, !0, !0, void 0)
        }
        else EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewBgFadeBlackScreen, !0; this.yDe)
    }
}
exports.LevelFlowFadeInScreen = LevelFlowFadeInScreen;
//# sourceMappingURL=LevelFlowFadeInScreen.js.map
