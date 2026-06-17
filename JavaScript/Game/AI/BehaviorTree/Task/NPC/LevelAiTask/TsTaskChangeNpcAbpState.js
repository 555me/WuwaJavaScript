"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const Log_1 = require("../../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
TsTaskAbortImmediatelyBase_1 = require("../../TsTaskAbortImmediatelyBase");
DEFAULT_BLEND_TIME = 100;
class TsTaskChangeNpcAbpState extends TsTaskAbortImmediatelyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.EntityId = 0;
        this.TargetState = "";
        this.Handle = void 0
    }
    Constructor()
    {

        super.Constructor();
        this.Handle = void 0
    }
    ReceiveExecuteAI(e, t)
    {

        var s = e.AiController;
        if (s)
        {

            const i = (s.CharActorComp?.Entity)?.GetComponent(201);
            i ? this.Handle = TimerSystem_1.TimerSystem.Delay(() =>
            {

                this.Handle = void 0, i.PerformSwitchState(3,
                {

                    TargetStateName: this.TargetState,
                    IsNoTransition: !1,
                    Context: "TsTaskChangeNpcApbState"
                }, void 0, () =>
                {

                    this.FinishExecute(!0)
                })
            }, DEFAULT_BLEND_TIME) : this.FinishExecute(!0)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type";
e.GetClass().GetName()]);
        this.FinishExecute(!0)
    }
    OnAbort()
    {

        this.Handle && TimerSystem_1.TimerSystem.Remove(this.Handle);
        this.Handle = void 0
    }
}
exports.default = TsTaskChangeNpcAbpState;
//# sourceMappingURL=TsTaskChangeNpcAbpState.js.map
