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
        this.XfM = t;
        this.Caps = 0
    }
    OnCleared(t, s, e, o)
    {
        0 < this.XfM && t.AddTurns(this.XfM)
    }
}
exports.TurnGainComponent = TurnGainComponent;
//# sourceMappingURL=TurnGainComponent.js.map
