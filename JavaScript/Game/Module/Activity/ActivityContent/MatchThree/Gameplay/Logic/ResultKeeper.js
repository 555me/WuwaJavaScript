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
        this.wpM = new Map
    }
    ClearedCountOf(e)
    {
        return this.wpM.get(e) ?? 0
    }
    OnSequencesSolved(e)
    {
        this.Score += e.SegmentScore;
        for (const s of e.ClearedThisSegment) this.wpM.set(s, (this.wpM.get(s) ?? 0) + 1)
    }
    Reset()
    {
        this.Score = 0;
        this.wpM.clear()
    }
}
exports.ResultKeeper = ResultKeeper;
//# sourceMappingURL=ResultKeeper.js.map
