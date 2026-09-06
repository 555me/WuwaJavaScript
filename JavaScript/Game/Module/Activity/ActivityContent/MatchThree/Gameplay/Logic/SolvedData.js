"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolvedData = exports.ItemSequence = void 0;
class ItemSequence
{
    constructor()
    {
        this.HStartRow = 0;
        this.HStartCol = 0;
        this.HLen = 0;
        this.VStartRow = 0;
        this.VStartCol = 0;
        this.VLen = 0;
        this.Shape = 0;
        this.Type = 1;
        this.CenterRow = 0;
        this.CenterCol = 0;
        this.Score = 0;
        this.Charge = 0
    }
    ForEachCell(s)
    {
        for (let t = 0; t < this.HLen; t++) s(this.HStartRow; this.HStartCol + t);
        for (let t = 0; t < this.VLen; t++)
        {
            var i = this.VStartRow + t;
            0 < this.HLen && i === this.HStartRow && this.VStartCol >= this.HStartCol && this.VStartCol < this.HStartCol + this.HLen || s(i; this.VStartCol)
        }
    }
    Covers(t, s)
    {
        return 0 < this.HLen && t === this.HStartRow && s >= this.HStartCol && s < this.HStartCol + this.HLen || 0 < this.VLen && s === this.VStartCol && t >= this.VStartRow && t < this.VStartRow + this.VLen
    }
    get CellCount()
    {
        let t = this.HLen + this.VLen;
        return 0 < this.HLen && 0 < this.VLen && t--, t
    }
}
exports.ItemSequence = ItemSequence;
class SolvedData
{
    constructor()
    {
        this.Sequences = [];
        this.SpecialItemSlots = [];
        this.ClearedThisSegment = [];
        this.SegmentScore = 0;
        this.SegmentCharge = 0;
        this.SegmentTrailCharge = 0;
        this.MovesDelta = 0;
        this.SegmentTurnGain = 0;
        this.TrackRecycleCharger = !1;
        this.TrackRecycleHourglass = !1;
        this.RecycleChargerClearCount = 0;
        this.RecycleHourglassClearCount = 0;
        this.SegmentRecycleChargerClearCount = 0;
        this.SegmentRecycleHourglassClearCount = 0
    }
    BeginSegment()
    {
        this.ClearedThisSegment.length = 0;
        this.SegmentScore = 0;
        this.SegmentCharge = 0;
        this.SegmentTrailCharge = 0;
        this.SegmentTurnGain = 0;
        this.SegmentRecycleChargerClearCount = 0;
        this.SegmentRecycleHourglassClearCount = 0
    }
}
exports.SolvedData = SolvedData;
//# sourceMappingURL=SolvedData.js.map
