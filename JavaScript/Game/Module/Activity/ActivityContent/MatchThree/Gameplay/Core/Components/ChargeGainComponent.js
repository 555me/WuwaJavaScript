"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChargeGainComponent = void 0;
class ChargeGainComponent
{
    constructor(t)
    {
        this.jiM = t;
        this.Caps = 0
    }
    OnCleared(t, e, s, o)
    {
        this.jiM <= 0 || (t.AddCharge(this.jiM), t.EmitEnergyTrail(this.jiM))
    }
}
exports.ChargeGainComponent = ChargeGainComponent;
//# sourceMappingURL=ChargeGainComponent.js.map
