"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiStateMachineTaskGroupPerform = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    AiStateMachineTask_1 = require("./AiStateMachineTask");
class AiStateMachineTaskGroupPerform extends AiStateMachineTask_1.AiStateMachineTask {
    OnEnter(e) {
        var r = ControllerHolder_1.ControllerHolder.MonsterGroupEcologyController.GetMonsterInfoByEntityId(this
            .Node.Entity.Id);
        r && (r.GroupEcologyState = 1)
    }
    OnExit(e) {
        var r = ControllerHolder_1.ControllerHolder.MonsterGroupEcologyController.GetMonsterInfoByEntityId(this
            .Node.Entity.Id);
        r && (r.GroupEcologyState = 0)
    }
    OnTick(e, r) {
        ControllerHolder_1.ControllerHolder.MonsterGroupEcologyController.CheckEntityInMonsterGroup(this.Node
            .Entity.Id) || (this.Node.TaskFinished = !0)
    }
}
exports.AiStateMachineTaskGroupPerform = AiStateMachineTaskGroupPerform;
//# sourceMappingURL=AiStateMachineTaskGroupPerform.js.map
