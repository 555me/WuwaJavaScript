"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsTaskAbortImmediatelyBase_1 = require("../TsTaskAbortImmediatelyBase");
class TsTaskPlayerSplineMove extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.SplineId = 0;
        this.StartWithNearestPoint = !1;
        this.MoveState = 2;
        this.MoveSpeed = 0;
        this.IsFly = !1
    }
    Constructor()
    {
        super.Constructor()
    }
    ReceiveExecuteAI(e, s)
    {}
    ReceiveTickAI(e, s, t)
    {}
}
exports.default = TsTaskPlayerSplineMove;
//# sourceMappingURL=TsTaskPlayerSplineMove.js.map
