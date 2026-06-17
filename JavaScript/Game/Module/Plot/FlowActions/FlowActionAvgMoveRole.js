"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlowActionAvgMoveRole = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager"),
    FlowActionBase_1 = require("./FlowActionBase");
class FlowActionAvgMoveRole extends FlowActionBase_1.FlowActionBase {
    OnExecute() {
        var e = this.ActionInfo.Params,
            e = {
                CharacterId: e.RoleId,
                AnimationType: e.AnimationType,
                TargetPosition: e.TargetPosition,
                EaseCurve: e.EaseCurve
            };
        this.ActionInfo.Async ? (ModelManager_1.ModelManager.PlotModel.PlotAvg.AvgCharacterMoveAsync(e), this
                .FinishExecute(!0)) : ModelManager_1.ModelManager.PlotModel.PlotAvg.AvgCharacterMoveAsync(e)
            .finally(() => {
                this.FinishExecute(!0)
            })
    }
}
exports.FlowActionAvgMoveRole = FlowActionAvgMoveRole;
//# sourceMappingURL=FlowActionAvgMoveRole.js.map
