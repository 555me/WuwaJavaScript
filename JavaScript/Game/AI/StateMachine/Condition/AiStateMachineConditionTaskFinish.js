"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiStateMachineConditionTaskFinish = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    AiStateMachineCondition_1 = require("./AiStateMachineCondition");
class AiStateMachineConditionTaskFinish extends AiStateMachineCondition_1.AiStateMachineCondition {
    constructor() {
        super(...arguments), this.Uwu = t => {
            this.ResultSelf = this.Node.CurrentLeafNode.TaskFinished, this.Node?.Activated && this.Node
                .Owner.TickStateMachine(this.Result, "AiStateMachineConditionTaskFinish", this.Node.Name)
        }
    }
    RegisterEvents() {
        if (super.RegisterEvents()) {
            var t = this.Node.CurrentLeafNode;
            if (t && !EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.OnStateTaskFinished,
                    this.Uwu)) return EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName
                .OnStateTaskFinished, this.Uwu), !0
        }
        return !1
    }
    UnregisterEvents() {
        if (super.UnregisterEvents()) {
            var t = this.Node.CurrentLeafNode;
            if (t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.OnStateTaskFinished,
                    this.Uwu)) return EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName
                .OnStateTaskFinished, this.Uwu), !0
        }
        return !1
    }
    OnInit(t) {
        return this.HasTaskFinishCondition = !0
    }
    OnClear() {
        this.HasTaskFinishCondition = !1
    }
    OnEnter() {
        this.ResultSelf = this.Node.CurrentLeafNode.TaskFinished
    }
    OnTick() {
        this.ResultSelf = this.Node.CurrentLeafNode.TaskFinished
    }
    ToString(t, e = 0) {
        super.ToString(t, e), t.Append(`节点任务完成
`)
    }
}
exports.AiStateMachineConditionTaskFinish = AiStateMachineConditionTaskFinish;
//# sourceMappingURL=AiStateMachineConditionTaskFinish.js.map
