"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PullGiantInteractHandler = void 0;
const TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent"),
    ManipulateInteractHandlerBase_1 = require("./ManipulateInteractHandlerBase"),
    BUFF_REMOVE_DELAY_MS = 200;
class PullGiantInteractHandler extends ManipulateInteractHandlerBase_1.ManipulateInteractHandlerBase {
    Start() {
        return !!this.Context.CheckBeforeInteract(IComponent_1.EExploreSkillInteractType.PullGiant) && (this
            .Context.SelectedTargetInternal = this.Context.ChooseTargetOnStartSkill ?? this.Context
            .BestTargetInternal, this.Context.Interacting = !0, this.Context.TagComp.AddTag(-1408007765),
            this.Context.SelectedTargetInternal?.TryChangeManipulateInteractPointState(3), this
            .ApplyInteractBuff(), !0)
    }
    End() {
        this.Context.Interacting = !1, this.Context.TagComp.RemoveTag(-1408007765), this.Context.SpawnEffect(),
            this.Context.CurBuffId && TimerSystem_1.TimerSystem.Delay(() => {
                this.RemoveInteractBuffImmediate()
            }, BUFF_REMOVE_DELAY_MS), this.Context.SelectedTargetInternal
            ?.TryChangeManipulateInteractPointState(0), this.Context.RequestInteractAction()
    }
}
exports.PullGiantInteractHandler = PullGiantInteractHandler;
//# sourceMappingURL=PullGiantInteractHandler.js.map
