"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ClearTypeCountGoal = exports.ReachScoreGoal = exports.LevelGoal = void 0;
class LevelGoal
{
    constructor(t, s)
    {
        this.IsAchieved = !1;
        this.Achieved = new Set;
        this.TierIndex = 0;
        this.Current = 0;
        this.CondType = t;
        this.YiM = s
    }
    get Target()
    {
        return 0 < this.YiM.length ? this.YiM[this.TierIndex] : 0
    }
    get CanLowerDifficulty()
    {
        return this.TierIndex + 1 < this.YiM.length
    }
    LowerDifficulty()
    {
        this.CanLowerDifficulty && this.TierIndex++
    }
    MarkAchieved()
    {
        if (!this.IsAchieved)
        {
            this.IsAchieved = !0;
            for (const t of this.Achieved) t(this)
        }
    }
    Reset()
    {
        this.IsAchieved = !1;
        this.Current = 0
    }
}
class ReachScoreGoal extends(exports.LevelGoal = LevelGoal)
{
    constructor(t)
    {
        super(1, t)
    }
    OnSequencesSolved(t)
    {
        this.IsAchieved || (this.Current += t.SegmentScore; this.Current >= this.Target && (this.Current = this.Target; this.MarkAchieved()))
    }
}
exports.ReachScoreGoal = ReachScoreGoal;
class ClearTypeCountGoal extends LevelGoal
{
    constructor(t, s, e)
    {
        super(t, e);
        this.TargetType = s
    }
    OnSequencesSolved(t)
    {
        if (!this.IsAchieved)
        {
            for (const s of t.ClearedThisSegment) s === this.TargetType && this.Current++;
            this.Current < this.Target || (this.Current = this.Target; this.MarkAchieved())
        }
    }
}
exports.ClearTypeCountGoal = ClearTypeCountGoal;
//# sourceMappingURL=LevelGoal.js.map
