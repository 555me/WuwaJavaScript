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
        this.KfM = t;
        this.Caps = 0
    }
    OnCleared(t, e, s, o)
    {
        this.KfM <= 0 || (t.AddCharge(this.KfM), t.EmitEnergyTrail(this.KfM))
    }
}
exports.ChargeGainComponent = ChargeGainComponent;
//# sourceMappingURL=ChargeGainComponent.js.map
