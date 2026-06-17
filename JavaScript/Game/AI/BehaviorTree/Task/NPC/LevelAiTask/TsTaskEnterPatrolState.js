"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const Log_1 = require("../../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    TsTaskAbortImmediatelyBase_1 = require("../../TsTaskAbortImmediatelyBase"),
    TRY_CHECK_TIME_INTERVAL = 1e3;
class TsTaskEnterPatrolState extends TsTaskAbortImmediatelyBase_1.default {
    constructor() {
        super(...arguments), this.EntityId = 0, this.TimeHandle = void 0, this.CheckGroupPatrolAction = () => {
            this.TimeHandle && (TimerSystem_1.FlowTimeTimerSystem.Remove(this.TimeHandle), this.TimeHandle =
                void 0);
            var e = ModelManager_1.ModelManager.MonsterGroupPatrolModel.GetMonsterInfoByEntityId(this
                .EntityId);
            e ? e.GroupPatrolState = 1 : this.TimeHandle = TimerSystem_1.FlowTimeTimerSystem.Delay(this
                .CheckGroupPatrolAction, TRY_CHECK_TIME_INTERVAL)
        }
    }
    Constructor() {
        super.Constructor(), this.TimeHandle = void 0, this.CheckGroupPatrolAction = () => {
            this.TimeHandle && (TimerSystem_1.FlowTimeTimerSystem.Remove(this.TimeHandle), this.TimeHandle =
                void 0);
            var e = ModelManager_1.ModelManager.MonsterGroupPatrolModel.GetMonsterInfoByEntityId(this
                .EntityId);
            e ? e.GroupPatrolState = 1 : this.TimeHandle = TimerSystem_1.FlowTimeTimerSystem.Delay(this
                .CheckGroupPatrolAction, TRY_CHECK_TIME_INTERVAL)
        }
    }
    ReceiveExecuteAI(e, t) {
        var s = e.AiController;
        s ? (s = s.CharActorComp, this.EntityId = s.Entity.Id, this.CheckGroupPatrolAction()) : (Log_1.Log
            .CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type", e.GetClass()
                .GetName()
            ]), this.FinishExecute(!0))
    }
    OnAbort() {
        var e = ModelManager_1.ModelManager.MonsterGroupPatrolModel.GetMonsterInfoByEntityId(this.EntityId);
        e && (e.Group?.PausePatrol(), e.GroupPatrolState = 0), this.TimeHandle && (TimerSystem_1
            .FlowTimeTimerSystem.Remove(this.TimeHandle), this.TimeHandle = void 0)
    }
}
exports.default = TsTaskEnterPatrolState;
//# sourceMappingURL=TsTaskEnterPatrolState.js.map
