"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ResultKeeper = void 0;
class ResultKeeper
{
    constructor()
    {
        this.Score = 0;
        this.J8S = new Map
    }
    ClearedCountOf(e)
    {
        return this.J8S.get(e) ?? 0
    }
    OnSequencesSolved(e)
    {
        this.Score += e.SegmentScore;
        for (const s of e.ClearedThisSegment) this.J8S.set(s, (this.J8S.get(s) ?? 0) + 1)
    }
    Reset()
    {
        this.Score = 0;
        this.J8S.clear()
    }
}
exports.ResultKeeper = ResultKeeper;
//# sourceMappingURL=ResultKeeper.js.map
