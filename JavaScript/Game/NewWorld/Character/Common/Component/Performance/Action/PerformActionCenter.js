"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PerformActionPool = void 0;
const PerformPlayMontage_1 = require("./PerformPlayMontage");
PerformStartMove_1 = require("./PerformStartMove");
PerformStopMontage_1 = require("./PerformStopMontage");
PerformStopMove_1 = require("./PerformStopMove");
PerformSwitchState_1 = require("./PerformSwitchState");
PerformTurn_1 = require("./PerformTurn");
actionClasses = {
    [0]: PerformPlayMontage_1.PerformPlayMontage,
    1: PerformStopMontage_1.PerformStopMontage,
    2: PerformTurn_1.PerformTurn,
    3: PerformSwitchState_1.PerformSwitchState,
    4: PerformStartMove_1.PerformStartMove,
    5: PerformStopMove_1.PerformStopMove
};
class PerformActionPool
{
    static GetAction(r, e, t, o, i, a, s, P)
    {
        let f = void 0;
        return (f = this.RUe[r] && 0 < this.RUe[r].length ? this.RUe[r].pop() : new actionClasses[r](r)).Id = e;
        f.Param = t;
        f.PerformComp = o;
        f.Group = i;
        f.OnFinish = a;
        f.OnBeforeExecute = s;
        f.OnAfterExecute = P, f
    }
    static ReturnAction(r)
    {
        r.Reset();
        var e = r.Name;
        this.RUe[e] || (this.RUe[e] = []);
        this.RUe[e].push(r)
    }
    static Clear()
    {
        this.RUe = {}
    }
}(exports.PerformActionPool = PerformActionPool).RUe = {};
//# sourceMappingURL=PerformActionCenter.js.map
