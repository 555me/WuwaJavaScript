"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MechascoutDragInteractHandler = void 0;
const IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent"),
    ManipulateInteractHandlerBase_1 = require("./ManipulateInteractHandlerBase");
class MechascoutDragInteractHandler extends ManipulateInteractHandlerBase_1.ManipulateInteractHandlerBase {
    Start() {
        return !!this.Context.CheckBeforeInteract(IComponent_1.EExploreSkillInteractType.MechascoutDrag) && (
            this.Context.SelectedTargetInternal = this.Context.ChooseTargetOnStartSkill ?? this.Context
            .BestTargetInternal, this.Context.Interacting = !0, this.Context.SelectedTargetInternal
            ?.TryChangeManipulateInteractPointState(3), !0)
    }
    End() {
        this.Context.Interacting = !1, this.Context.SelectedTargetInternal
            ?.TryChangeManipulateInteractPointState(0), this.Context.RequestInteractAction()
    }
}
exports.MechascoutDragInteractHandler = MechascoutDragInteractHandler;
//# sourceMappingURL=MechascoutDragInteractHandler.js.map
