"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlowActionPhoneSystemInteract = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    FlowActionLevelAsyncAction_1 = require("./FlowActionLevelAsyncAction"),
    VALID_PLOT_LEVELS = new Set(["LevelA", "LevelB", "LevelC"]);
class FlowActionPhoneSystemInteract extends FlowActionLevelAsyncAction_1.FlowActionLevelAsyncAction {
    OnExecute() {
        var e = ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel;
        e && VALID_PLOT_LEVELS.has(e) ? (ModelManager_1.ModelManager.SequenceModel.IsPlaying &&
            ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!1), super.OnExecute()) : (Log_1
            .Log.CheckError() && Log_1.Log.Error("Plot", 7, "PhoneSystemInteract只允许在剧情A/B/C级别中执行", [
                "PlotLevel", e
            ]), this.FinishExecute(!1))
    }
    OnBackgroundExecute() {
        this.FinishExecute(!0)
    }
    OnActionFinish(e) {
        ModelManager_1.ModelManager.SequenceModel.IsPlaying && ControllerHolder_1.ControllerHolder
            .FlowController.EnableSkip(!0), this.FinishExecute(!0)
    }
}
exports.FlowActionPhoneSystemInteract = FlowActionPhoneSystemInteract;
//# sourceMappingURL=FlowActionPhoneSystemInteract.js.map
