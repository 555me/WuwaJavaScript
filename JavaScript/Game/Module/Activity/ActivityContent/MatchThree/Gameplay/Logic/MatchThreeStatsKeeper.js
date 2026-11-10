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
        this.MDM = [];
        this.gsM = 0
    }
    get RoundCountByGrade()
    {
        return this.EDM()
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
        this.gsM += t.SegmentScore;
        for (const e of t.ClearedThisSegment) 1 === e && this.ClearedUltimateCount++
    }
    BeginTurn()
    {
        this.gsM = 0
    }
    CountTurnGrade()
    {
        var t, e, s;
        this.gsM <= 0 || ([, t] = MatchThreeConfig_1.MatchThreeConfig.GetCommentConfigWithGrade(this.gsM); e = this.EDM(), (s = t - 1) < 0 || s >= e.length ? Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[CountTurnGrade] 档位越界，本回合不计入", ["GradeLevel", t], ["TurnScore";
this.gsM], ["档数", e.length]) : e[s]++)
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
        this.gsM = 0;
        this.MDM = []
    }
    EDM()
    {
        return 0 === this.MDM.length && (this.MDM = new Array(MatchThreeConfig_1.MatchThreeConfig.ScoreGradeCount).fill(0));
        this.MDM
    }
}
exports.MatchThreeStatsKeeper = MatchThreeStatsKeeper;
//# sourceMappingURL=MatchThreeStatsKeeper.js.map
