"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlowActionPreEnableSubLevel = void 0;
const LevelGeneralContextDefine_1 = require("../../../LevelGamePlay/LevelGeneralContextDefine"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    FlowActionBase_1 = require("./FlowActionBase");
class FlowActionPreEnableSubLevel extends FlowActionBase_1.FlowActionBase {
    OnExecute() {
        var e = LevelGeneralContextDefine_1.PlotContext.Create(this.Context.FlowIncId, this.Context.Context
            ?.SubType);
        ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew([this.ActionInfo], e), this
            .FinishExecute(!0)
    }
    OnBackgroundExecute() {
        this.OnExecute()
    }
}
exports.FlowActionPreEnableSubLevel = FlowActionPreEnableSubLevel;
//# sourceMappingURL=FlowActionPreEnableSubLevel.js.map
