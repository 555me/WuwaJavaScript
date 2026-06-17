"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowFadeOutScreen = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    PlotModel_1 = require("../../Module/Plot/PlotModel"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowFadeOutScreen extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.jwu = void 0, this.yDe = () => {
            this.FinishExecute(!0)
        }
    }
    Init(e) {
        return this.jwu = e, this
    }
    OnExecute() {
        var e;
        this.jwu ? (e = this.jwu, ModelManager_1.ModelManager.PlotModel.IsFadeIn = !1, 1 === ModelManager_1
            .ModelManager.PlotModel.BlackScreenType && "LevelC" === ModelManager_1.ModelManager.PlotModel
            .PlotConfig.PlotLevel ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .PlotViewBgFadeBlackScreen, !1, this.yDe) : (Global_1.Global.CharacterCameraManager
                .FadeAmount = 0, ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0,
                    "LevelFlowFadeOutScreen", () => {
                        this.FinishExecute(!0), ModelManager_1.ModelManager.LoadingModel.ScreenEffect = 0,
                            ModelManager_1.ModelManager.PlotModel.LastPlotAspect = PlotModel_1.INVALID_NUM,
                            ModelManager_1.ModelManager.PlotModel.LastPlotColor = PlotModel_1.INVALID_NUM
                    }, e?.Ease?.Duration))) : this.FinishExecute(!1)
    }
}
exports.LevelFlowFadeOutScreen = LevelFlowFadeOutScreen;
//# sourceMappingURL=LevelFlowFadeOutScreen.js.map
