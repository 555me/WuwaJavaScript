"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiStateMachineConditionHasMoveInput = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    AiStateMachineCondition_1 = require("./AiStateMachineCondition");
class AiStateMachineConditionHasMoveInput extends AiStateMachineCondition_1.AiStateMachineCondition {
    constructor() {
        super(...arguments), this.Awu = (t, e) => {
            this.ResultSelf = this.Node.MoveComponent.HasMoveInput || !!this.Node.FloatingComponent
                ?.HasFloatingMoveInput, this.Node?.Activated && this.Node.Owner.TickStateMachine(this
                    .Result, "AiStateMachineConditionHasMoveInput", this.Node.Name)
        }, this.$Hg = (t, e) => {
            this.ResultSelf = this.Node.MoveComponent.HasMoveInput || !!this.Node.FloatingComponent
                ?.HasFloatingMoveInput, this.Node?.Activated && this.Node.Owner.TickStateMachine(this
                    .Result, "AiStateMachineConditionHasFloatingMoveInput", this.Node.Name)
        }
    }
    RegisterEvents() {
        if (super.RegisterEvents() && this.Node && this.Node.Entity) {
            let t = !1;
            return EventSystem_1.EventSystem.HasWithTarget(this.Node.Entity, EventDefine_1.EEventName
                    .OnInputMoveChanged, this.Awu) || (EventSystem_1.EventSystem.AddWithTarget(this.Node.Entity,
                    EventDefine_1.EEventName.OnInputMoveChanged, this.Awu), t = !0), EventSystem_1.EventSystem
                .HasWithTarget(this.Node.Entity, EventDefine_1.EEventName.OnFloatingMoveInputChanged, this
                .$Hg) || (EventSystem_1.EventSystem.AddWithTarget(this.Node.Entity, EventDefine_1.EEventName
                    .OnFloatingMoveInputChanged, this.$Hg), t = !0), t
        }
        return !1
    }
    UnregisterEvents() {
        if (super.UnregisterEvents() && this.Node && this.Node.Entity) {
            let t = !1;
            return EventSystem_1.EventSystem.HasWithTarget(this.Node.Entity, EventDefine_1.EEventName
                    .OnInputMoveChanged, this.Awu) && (EventSystem_1.EventSystem.RemoveWithTarget(this.Node
                    .Entity, EventDefine_1.EEventName.OnInputMoveChanged, this.Awu), t = !0), EventSystem_1
                .EventSystem.HasWithTarget(this.Node.Entity, EventDefine_1.EEventName
                    .OnFloatingMoveInputChanged, this.$Hg) && (EventSystem_1.EventSystem.RemoveWithTarget(this
                    .Node.Entity, EventDefine_1.EEventName.OnFloatingMoveInputChanged, this.$Hg), t = !0), t
        }
        return !1
    }
    OnInit(t) {
        return this.RegisterEvents(), !0
    }
    OnClear() {
        this.UnregisterEvents()
    }
    OnTick() {
        this.ResultSelf = this.Node.MoveComponent.HasMoveInput || !!this.Node.FloatingComponent
            ?.HasFloatingMoveInput
    }
    ToString(t, e = 0) {
        super.ToString(t, e), t.Append(`有移动输入
`)
    }
}
exports.AiStateMachineConditionHasMoveInput = AiStateMachineConditionHasMoveInput;
//# sourceMappingURL=AiStateMachineConditionHasMoveInput.js.map
