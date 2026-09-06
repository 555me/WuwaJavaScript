"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchableComponent = void 0;
class MatchableComponent
{
    constructor()
    {
        this.Caps = 128
    }
    OnCleared(e, t, s, o)
    {
        var a = e.CurrentClearRule;
        a ? (e.AddScore(a.PieceScore); this.v5S(e, a.PieceEnergy)) : ([a, t] = e.Board.GetPieceGain(t.Type), e.AddScore(t); this.v5S(e, a))
    }
    v5S(e, t)
    {
        e.AddCharge(t), 0 < t && e.EmitEnergyTrail(t)
    }
}
exports.MatchableComponent = MatchableComponent;
//# sourceMappingURL=MatchableComponent.js.map
