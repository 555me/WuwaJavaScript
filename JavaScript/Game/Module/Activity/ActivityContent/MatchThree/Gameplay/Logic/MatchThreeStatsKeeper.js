"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeStatsKeeper = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
MatchThreeConfig_1 = require("../MatchThreeConfig");
class MatchThreeStatsKeeper
{
    constructor()
    {
        this.BigSkillCount = 0;
        this.SmallSkillCount = 0;
        this.GeneratedBombCount = 0;
        this.GeneratedCrossCount = 0;
        this.GeneratedUltimateCount = 0;
        this.ClearedBombCount = 0;
        this.ClearedCrossCount = 0;
        this.ClearedUltimateCount = 0;
        this.MaxSegmentScore = 0;
        this.HourglassTurnGain = 0;
        this.ZVM = [];
        this.pvM = 0
    }
    get RoundCountByGrade()
    {
        return this.e7M()
    }
    AddSkillCast(t)
    {
        t ? this.BigSkillCount++ : this.SmallSkillCount++
    }
    AddGeneratedBomb()
    {
        this.GeneratedBombCount++
    }
    AddGeneratedCross()
    {
        this.GeneratedCrossCount++
    }
    AddGeneratedUltimate()
    {
        this.GeneratedUltimateCount++
    }
    AddClearedBomb()
    {
        this.ClearedBombCount++
    }
    AddClearedCross()
    {
        this.ClearedCrossCount++
    }
    OnSequencesSolved(t)
    {
        this.MaxSegmentScore = Math.max(this.MaxSegmentScore, t.SegmentScore);
        this.HourglassTurnGain += t.SegmentTurnGain;
        this.pvM += t.SegmentScore;
        for (const e of t.ClearedThisSegment) 1 === e && this.ClearedUltimateCount++
    }
    BeginTurn()
    {
        this.pvM = 0
    }
    CountTurnGrade()
    {
        var t, e, s;
        this.pvM <= 0 || ([, t] = MatchThreeConfig_1.MatchThreeConfig.GetCommentConfigWithGrade(this.pvM); e = this.e7M(), (s = t - 1) < 0 || s >= e.length ? Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[CountTurnGrade] 档位越界，本回合不计入", ["GradeLevel", t], ["TurnScore";
this.pvM], ["档数", e.length]) : e[s]++)
    }
    Reset()
    {
        this.BigSkillCount = 0;
        this.SmallSkillCount = 0;
        this.GeneratedBombCount = 0;
        this.GeneratedCrossCount = 0;
        this.GeneratedUltimateCount = 0;
        this.ClearedBombCount = 0;
        this.ClearedCrossCount = 0;
        this.ClearedUltimateCount = 0;
        this.MaxSegmentScore = 0;
        this.HourglassTurnGain = 0;
        this.pvM = 0;
        this.ZVM = []
    }
    e7M()
    {
        return 0 === this.ZVM.length && (this.ZVM = new Array(MatchThreeConfig_1.MatchThreeConfig.ScoreGradeCount).fill(0));
        this.ZVM
    }
}
exports.MatchThreeStatsKeeper = MatchThreeStatsKeeper;
//# sourceMappingURL=MatchThreeStatsKeeper.js.map
