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
        this.y5S = t;
        this.Caps = 0
    }
    OnCleared(t, s, e, o)
    {
        0 < this.y5S && t.AddTurns(this.y5S)
    }
}
exports.TurnGainComponent = TurnGainComponent;
//# sourceMappingURL=TurnGainComponent.js.map
