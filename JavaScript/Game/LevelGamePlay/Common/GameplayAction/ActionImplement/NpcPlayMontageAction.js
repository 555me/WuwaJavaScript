"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NpcPlayMontageAction = void 0;
const TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
GameplayAction_1 = require("../GameplayAction");
class NpcPlayMontageAction extends GameplayAction_1.GameplayAction
{

    constructor()
    {

        super(...arguments);
        this.sDe = void 0;
        this.H4f = void 0;
        this.uMg = !0
    }
    Init(t, e, i; s = !0)
    {

        this.IsLoopInner = i;
        this.sDe = t;
        this.H4f = e;
        this.uMg = s
    }
    OnExecuteAction()
    {

        var t, e;
        i = this.H4f;
        i?.IsValid() && (t = this.sDe)?.IsInit && (t = t.Entity.GetComponent(51)) ? (e = this.IsLoopInner, t.PlayPerformMontage(2,
        {

            MontageAsset: i,
            IsLoop: e
        }, void 0, e ? void 0 : () =>
        {

            TimerSystem_1.TimerSystem.Next(() =>
            {

                this.FinishExecute()
            })
        })) : this.FinishExecute()
    }
    OnInterruptAction()
    {

        var t, e;
        this.uMg && (t = this.H4f)?.IsValid() && (e = this.sDe)?.IsInit && (e = e.Entity.GetComponent(51)) && e.StopPerformMontage(2,
        {

            Method: 0,
            Montage: t,
            BlendOutTime: .1
        })
    }
}
exports.NpcPlayMontageAction = NpcPlayMontageAction;
//# sourceMappingURL=NpcPlayMontageAction.js.map
