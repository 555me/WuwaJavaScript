"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AiStateMachineActionSetRageFullAttribute = void 0;
const AiStateMachine_1 = require("../AiStateMachine");
AiStateMachineAction_1 = require("./AiStateMachineAction");
class AiStateMachineActionSetRageFullAttribute extends AiStateMachineAction_1.AiStateMachineAction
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
exports.AiStateMachineActionSetRageFullAttribute = AiStateMachineActionSetRageFullAttribute;
//# sourceMappingURL=AiStateMachineActionSetRageFullAttribute.js.map
