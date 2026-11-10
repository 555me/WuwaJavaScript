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
        this.InM = new Map
    }
    ClearedCountOf(e)
    {
        return this.InM.get(e) ?? 0
    }
    OnSequencesSolved(e)
    {
        this.Score += e.SegmentScore;
        for (const s of e.ClearedThisSegment) this.InM.set(s, (this.InM.get(s) ?? 0) + 1)
    }
    Reset()
    {
        this.Score = 0;
        this.InM.clear()
    }
}
exports.ResultKeeper = ResultKeeper;
//# sourceMappingURL=ResultKeeper.js.map
