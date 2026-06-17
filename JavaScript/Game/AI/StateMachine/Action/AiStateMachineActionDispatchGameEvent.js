"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AiStateMachineActionDispatchGameEvent = void 0;
const AiStateMachine_1 = require("../AiStateMachine");
AiStateMachineAction_1 = require("./AiStateMachineAction");
class AiStateMachineActionDispatchGameEvent extends AiStateMachineAction_1.AiStateMachineAction
{

    OnInit(t)
    {

        return !0
    }
    DoAction()
    {}
    ToString(t; e = 0)
    {

        (0, AiStateMachine_1.appendDepthSpace)(t, e)
    }
}
exports.AiStateMachineActionDispatchGameEvent = AiStateMachineActionDispatchGameEvent;
//# sourceMappingURL=AiStateMachineActionDispatchGameEvent.js.map
