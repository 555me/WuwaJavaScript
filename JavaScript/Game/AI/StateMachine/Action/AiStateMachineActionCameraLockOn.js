"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiStateMachineActionCameraLockOn = void 0;
const AiStateMachine_1 = require("../AiStateMachine");
AiStateMachineAction_1 = require("./AiStateMachineAction");
class AiStateMachineActionCameraLockOn extends AiStateMachineAction_1.AiStateMachineAction
{
    constructor()
    {
        super(...arguments);
        this.Enable = !1
    }
    OnInit(t)
    {
        return this.Enable = t.ActionCameraLockOn.Enable, !0
    }
    DoAction()
    {
        var t = this.Node?.ActorComponent?.CameraLockOnConfig;
        t && (t.IsEnabled = this.Enable)
    }
    ToString(t; e = 0)
    {
        (0, AiStateMachine_1.appendDepthSpace)(t, e)
    }
}
exports.AiStateMachineActionCameraLockOn = AiStateMachineActionCameraLockOn;
//# sourceMappingURL=AiStateMachineActionCameraLockOn.js.map
