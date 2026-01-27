"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlowActionOpenSimpleGameplay = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    TsInteractionUtils_1 = require("../../Interaction/TsInteractionUtils"),
    FlowActionBase_1 = require("./FlowActionBase");
class FlowActionOpenSimpleGameplay extends FlowActionBase_1.FlowActionBase {
    OnExecute() {
        var e = this.ActionInfo.Params;
        e && "ItemInspection" === e.GameplayConfig.Type && ControllerHolder_1.ControllerHolder.ItemInspectController.OpenItemInspect(e.GameplayConfig, e => {
            TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName(e)
        }, () => {
            this.FinishExecute(!0)
        })
    }
    OnInterruptExecute() {
        "ItemInspection" === this.ActionInfo.Params.GameplayConfig.Type && ControllerHolder_1.ControllerHolder.ItemInspectController.InterruptItemInspect()
    }
}
exports.FlowActionOpenSimpleGameplay = FlowActionOpenSimpleGameplay;
//# sourceMappingURL=FlowActionOpenSimpleGameplay.js.map