"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.StatueInteractHandler = void 0;
const TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent"),
    ManipulateInteractHandlerBase_1 = require("./ManipulateInteractHandlerBase");
class StatueInteractHandler extends ManipulateInteractHandlerBase_1.ManipulateInteractHandlerBase {
    Start() {
        return this.Context.SelectedTargetInternal = this.Context.ChooseTargetOnStartSkill ?? this.Context
            .BestTargetInternal, !!this.Context.CheckBeforeInteract(IComponent_1.EExploreSkillInteractType
                .StatueInteractPoint) && (this.Context.Interacting = !0, this.Context.SelectedTargetInternal
                ?.TryChangeManipulateInteractPointState(3), this.ApplyInteractBuff(), !0)
    }
    End() {
        const e = this.Context.SelectedTargetInternal;
        TimerSystem_1.TimerSystem.Delay(() => {
                this.Context.Interacting = !1, e?.EndInteractPullStatue(), this
                .RemoveInteractBuffImmediate()
            }, 200), e?.TryChangeManipulateInteractPointState(0), e?.MoveToOutlet(), this.Context
            .SelectedTargetInternal = void 0
    }
}
exports.StatueInteractHandler = StatueInteractHandler;
//# sourceMappingURL=StatueInteractHandler.js.map
