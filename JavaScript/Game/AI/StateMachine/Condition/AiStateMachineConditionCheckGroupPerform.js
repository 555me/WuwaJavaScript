"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiStateMachineConditionCheckGroupPerform = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    AiStateMachineCondition_1 = require("./AiStateMachineCondition");
class AiStateMachineConditionCheckGroupPerform extends AiStateMachineCondition_1.AiStateMachineCondition {
    OnInit(e) {
        return !0
    }
    OnTick() {
        this.ResultSelf = ControllerHolder_1.ControllerHolder.MonsterGroupEcologyController
            .CheckEntityInMonsterGroup(this.Node.Entity.Id)
    }
    ToString(e, t = 0) {
        super.ToString(e, t), e.Append(`可以集群表演
`)
    }
}
exports.AiStateMachineConditionCheckGroupPerform = AiStateMachineConditionCheckGroupPerform;
//# sourceMappingURL=AiStateMachineConditionCheckGroupPerform.js.map
