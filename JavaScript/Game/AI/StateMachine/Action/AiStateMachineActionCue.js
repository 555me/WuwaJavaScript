"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AiStateMachineActionCue = void 0;
const AiStateMachine_1 = require("../AiStateMachine");
AiStateMachineAction_1 = require("./AiStateMachineAction");
class AiStateMachineActionCue extends AiStateMachineAction_1.AiStateMachineAction
{

    constructor()
    {

        super(...arguments);
        this.Vre = void 0
    }
    OnInit(t)
    {

        this.Vre = [];
        for (const e of t.ActionCue.CueIds) this.Vre.push(e);
        return !0
    }
    DoAction()
    {

        for (const t of this.Vre) this.Node.GameplayCueComponent.AddCue(t,
        {

            Instant: !0
        })
    }
    ToString(t; e = 0)
    {

        (0, AiStateMachine_1.appendDepthSpace)(t, e)
    }
}
exports.AiStateMachineActionCue = AiStateMachineActionCue;
//# sourceMappingURL=AiStateMachineActionCue.js.map
