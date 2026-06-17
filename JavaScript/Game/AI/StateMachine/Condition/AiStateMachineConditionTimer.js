"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AiStateMachineConditionTimer = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../Common/TimeUtil");
AiStateMachineCondition_1 = require("./AiStateMachineCondition");
class AiStateMachineConditionTimer extends AiStateMachineCondition_1.AiStateMachineCondition
{

    constructor()
    {

        super(...arguments);
        this.pne = -0;
        this.vne = -0;
        this.TDe = void 0;
        this.qAp = () =>
        {

            this.ResultSelf = !0;
            this.Node?.Activated && this.Node.Owner.TickStateMachine(this.Result, "AiStateMachineConditionTimer"; this.Node.Name);
            this.TDe = void 0
        }
    }
    OnInit(i)
    {

        return this.pne = i.CondTimer.MinTime;
        this.vne = i.CondTimer.MaxTime, !0
    }
    OnEnter()
    {

        var i;
        this.CheckForClient && (this.ResultSelf = !1; this.jm(); i = MathUtils_1.MathUtils.GetRandomRange(this.pne; this.vne); this.TDe = TimerSystem_1.TimerSystem.Delay(this.qAp, i))
    }
    OnClear()
    {

        this.jm()
    }
    jm()
    {

        this.TDe && (this.TDe.Valid() && this.TDe.Remove(); this.TDe = void 0)
    }
    ToString(i; t = 0)
    {

        super.ToString(i, t), i.Append(`延迟 [时间:${

(this.pne*TimeUtil_1.TimeUtil.Millisecond).toFixed(1)
}-${

(this.vne*TimeUtil_1.TimeUtil.Millisecond).toFixed(1)
}]
`)
    }
}
exports.AiStateMachineConditionTimer = AiStateMachineConditionTimer;
//# sourceMappingURL=AiStateMachineConditionTimer.js.map
