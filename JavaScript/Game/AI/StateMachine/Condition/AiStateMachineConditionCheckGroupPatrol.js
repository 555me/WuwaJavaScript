"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiStateMachineConditionCheckGroupPatrol = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    AiStateMachineCondition_1 = require("./AiStateMachineCondition");
class AiStateMachineConditionCheckGroupPatrol extends AiStateMachineCondition_1.AiStateMachineCondition {
    constructor() {
        super(...arguments), this.Rwu = e => {
            var t;
            this.Node && this.Node.Activated && !!(t = ModelManager_1.ModelManager.MonsterGroupPatrolModel
                .GetMonsterInfoByEntityId(this.Node.Entity.Id)) !== this.ResultSelf && (this
                .ResultSelf = !!t, this.Node.Owner.TickStateMachine(this.Result,
                    "AiStateMachineConditionCheckGroupPatrol", this.Node.Name))
        }
    }
    RegisterEvents() {
        return !(!super.RegisterEvents() || !this.Node.Entity || EventSystem_1.EventSystem.Has(EventDefine_1
            .EEventName.OnGeneratedMonsterPatrolGroup, this.Rwu) || (EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.OnGeneratedMonsterPatrolGroup, this.Rwu), 0))
    }
    UnregisterEvents() {
        return !!(super.UnregisterEvents() && this.Node.Entity && EventSystem_1.EventSystem.Has(EventDefine_1
            .EEventName.OnGeneratedMonsterPatrolGroup, this.Rwu)) && (EventSystem_1.EventSystem.Remove(
            EventDefine_1.EEventName.OnGeneratedMonsterPatrolGroup, this.Rwu), !0)
    }
    OnInit(e) {
        return this.RegisterEvents(), !0
    }
    OnClear() {
        this.UnregisterEvents()
    }
    OnTick() {
        var e = ModelManager_1.ModelManager.MonsterGroupPatrolModel.GetMonsterInfoByEntityId(this.Node.Entity
            .Id);
        this.ResultSelf = !!e
    }
    ToString(e, t = 0) {
        super.ToString(e, t), e.Append(`可以集群巡逻
`)
    }
}
exports.AiStateMachineConditionCheckGroupPatrol = AiStateMachineConditionCheckGroupPatrol;
//# sourceMappingURL=AiStateMachineConditionCheckGroupPatrol.js.map
