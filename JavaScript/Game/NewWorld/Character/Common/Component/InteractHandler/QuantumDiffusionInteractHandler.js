"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuantumDiffusionInteractHandler = void 0;
const IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent"),
    ManipulateInteractHandlerBase_1 = require("./ManipulateInteractHandlerBase");
class QuantumDiffusionInteractHandler extends ManipulateInteractHandlerBase_1.ManipulateInteractHandlerBase {
    Start() {
        return !!this.Context.CheckBeforeInteract(IComponent_1.EExploreSkillInteractType.QuantumDiffusion) && (
            this.Context.SelectedTargetInternal = this.Context.ChooseTargetOnStartSkill ?? this.Context
            .BestTargetInternal, this.Context.RequestInteractAction(), !0)
    }
    End() {}
}
exports.QuantumDiffusionInteractHandler = QuantumDiffusionInteractHandler;
//# sourceMappingURL=QuantumDiffusionInteractHandler.js.map
