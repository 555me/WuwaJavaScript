"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NpcStopMontageAction = void 0;
const GameplayAction_1 = require("../GameplayAction");
class NpcStopMontageAction extends GameplayAction_1.GameplayAction
{

    constructor()
    {

        super(...arguments);
        this.sDe = void 0;
        this.H4f = void 0;
        this.rxr = 0
    }
    Init(t, e; i = .1)
    {

        this.sDe = t;
        this.H4f = e;
        this.rxr = i
    }
    OnExecuteAction()
    {

        var t;
        e = this.H4f;
        e?.IsValid() && (t = this.sDe)?.IsInit && (t = t.Entity.GetComponent(51)) ? t.StopPerformMontage(2,
        {

            Method: 0,
            Montage: e,
            BlendOutTime: this.rxr
        }) : this.FinishExecute()
    }
    OnInterruptAction()
    {}
}
exports.NpcStopMontageAction = NpcStopMontageAction;
//# sourceMappingURL=NpcStopMontageAction.js.map
