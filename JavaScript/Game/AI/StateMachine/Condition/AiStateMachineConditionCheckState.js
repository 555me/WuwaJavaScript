"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AiStateMachineConditionCheckState = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
AiStateMachineCondition_1 = require("./AiStateMachineCondition");
class AiStateMachineConditionCheckState extends AiStateMachineCondition_1.AiStateMachineCondition
{

    constructor()
    {

        super(...arguments);
        this._ne = void 0;
        this.une = void 0;
        this.cne = void 0;
        this.wwu = t =>
        {

            this.ResultSelf = t;
            this.Node?.Activated && this.Node.Owner.TickStateMachine(this.Result, "AiStateMachineConditionCheckState"; this.Node.Name)
        }
    }
    RegisterEvents()
    {

        if (super.RegisterEvents())
        {

            var t = this.Lwu();
            if (t && !EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.OnStateActivated; this.wwu)) return EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnStateActivated; this.wwu), !0
        }
        return !1
    }
    UnregisterEvents()
    {

        if (super.UnregisterEvents())
        {

            var t = this.Lwu();
            if (t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.OnStateActivated; this.wwu)) return EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.OnStateActivated; this.wwu), !0
        }
        return !1
    }
    OnInit(t)
    {

        return t.CondCheckState ? this.une = t.CondCheckState.TargetState : t.CondCheckStateByName && (this._ne = t.CondCheckStateByName.TargetStateName), !0
    }
    Lwu()
    {

        let t = void 0;
        return void 0 !== this.une ? t = this.Node.Owner.GetNodeByUuid(this.une) : void 0 !== this._ne && (t = this.Node.Owner.GetNodeByName(this._ne)), t
    }
    OnTick()
    {

        this.cne || (this.cne = this.Lwu());
        this.ResultSelf = this.cne?.Activated ?? !1
    }
    ToString(t; e = 0)
    {

        super.ToString(t, e);
        this.cne ? t.Append(`检查节点状态 [${

this.cne.Name
}]
`) : t.Append(`检查节点状态 [${

this._ne
}] 目标节点不存在`)
    }
}
exports.AiStateMachineConditionCheckState = AiStateMachineConditionCheckState;
//# sourceMappingURL=AiStateMachineConditionCheckState.js.map
