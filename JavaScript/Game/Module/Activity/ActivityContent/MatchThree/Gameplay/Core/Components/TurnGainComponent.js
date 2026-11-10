"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TurnGainComponent = void 0;
class TurnGainComponent
{
    constructor(t)
    {
        this.WiM = t;
        this.Caps = 0
    }
    OnCleared(t, s, e, o)
    {
        0 < this.WiM && t.AddTurns(this.WiM)
    }
}
exports.TurnGainComponent = TurnGainComponent;
//# sourceMappingURL=TurnGainComponent.js.map
