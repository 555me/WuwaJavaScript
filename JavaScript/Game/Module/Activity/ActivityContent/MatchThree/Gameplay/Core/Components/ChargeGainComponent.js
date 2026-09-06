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
        this.p5S = t;
        this.Caps = 0
    }
    OnCleared(t, e, s, o)
    {
        this.p5S <= 0 || (t.AddCharge(this.p5S), t.EmitEnergyTrail(this.p5S))
    }
}
exports.ChargeGainComponent = ChargeGainComponent;
//# sourceMappingURL=ChargeGainComponent.js.map
