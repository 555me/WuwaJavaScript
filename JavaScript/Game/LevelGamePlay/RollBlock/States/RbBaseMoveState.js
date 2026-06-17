"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RbBaseMoveState = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../Core/Net/Net");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
class RbBaseMoveState
{

    constructor(t)
    {

        this.Owner = void 0;
        this.NeedUpdate = !1;
        this.StateName = 1;
        this.IsFinishedInternal = !1;
        this.Owner = t;
        this.NeedUpdate = this.Update !== RbBaseMoveState.prototype.Update;
        this.IsFinishedInternal = !1
    }
    Enter(t)
    {}
    Exit()
    {}
    Update(t)
    {}
    IsFinished()
    {

        return this.IsFinishedInternal
    }
    NotifyServerMovementFinish()
    {

        var t = Protocol_1.Aki.Protocol.Hem.create();
        t.w5n = this.Owner.IncId;
        t.F4n = MathUtils_1.MathUtils.NumberToLong(this.Owner.CreatureDataId), Net_1.Net.Call(23585, t; t =>
        {})
    }
}
exports.RbBaseMoveState = RbBaseMoveState;
//# sourceMappingURL=RbBaseMoveState.js.map
