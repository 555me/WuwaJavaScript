"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeGame = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
Board_1 = require("./Core/Board");
LevelGoalsProvider_1 = require("./Goals/LevelGoalsProvider");
GameplayResolver_1 = require("./Logic/GameplayResolver");
GameRandom_1 = require("./Logic/GameRandom");
MatchThreeStatsKeeper_1 = require("./Logic/MatchThreeStatsKeeper");
ResultKeeper_1 = require("./Logic/ResultKeeper");
SkillFactory_1 = require("./Logic/Skills/SkillFactory");
MatchThreeConfig_1 = require("./MatchThreeConfig");
LevelMechanicProvider_1 = require("./Mechanics/LevelMechanicProvider");
class MatchThreeGame
{
    constructor(t, e, i, h, s, r, o)
    {
        this.yQv = t;
        this.Goals = e;
        this.MaxTurns = i;
        this.I7S = h;
        this.Stats = s;
        this.P5S = r;
        this.T7S = o;
        this.R7S = 0;
        this.w7S = [];
        this.L7S = [];
        this.State = 0;
        this.InputLocked = !1;
        this.LastTurnCostDelta = 0;
        this.LastSwapAccepted = !1;
        this.OnWin = new Set;
        this.OnLose = new Set;
        this.OnSegmentPlay = new Set;
        this.P7S = t =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[HandleGoalAchieved] 目标达成", ["Goal", t.constructor.name], ["Current", t.Current], ["AchievedGoals";
this.R7S + 1], ["GoalCount";
this.Goals.length]);
            this.R7S++
        };
        this.RemainingTurns = i;
        this.yQv.OnSegmentPlay = t =>
        {
            this.b7S(t)
        };
        this.yQv.AllGoalsAchieved = () => this.D7S();
        this.yQv.IsFinalTurn = t => this.A7S(t);
        this.yQv.RefreshValidMove();
        for (const a of this.Goals) a.Achieved.add(this.P7S)
    }
    get Score()
    {
        return this.I7S.Score
    }
    get IsResolveAborted()
    {
        return this.yQv.IsAborted
    }
    get Board()
    {
        return this.yQv.Board
    }
    get Mechanics()
    {
        return this.yQv.LevelMechanics
    }
    get Round()
    {
        return this.yQv.CurrentRound
    }
    get Energy()
    {
        return this.yQv.CurrentEnergy
    }
    get FullEnergy()
    {
        return this.yQv.FullEnergy
    }
    get LastValidMoves()
    {
        return this.yQv.LastValidMoves
    }
    get CanRewind()
    {
        return 0 < this.w7S.length && 3 !== this.State && 4 !== this.State
    }
    get CanLowerGoalDifficulty()
    {
        return this.Goals.some(t => t.CanLowerDifficulty)
    }
    ClearedCountOf(t)
    {
        return this.I7S.ClearedCountOf(t)
    }
    CollectSkillPoints(t, e)
    {
        this.yQv.CollectSkillPoints(t, e)
    }
    static Create(t, e; i = 0)
    {
        var h = MatchThreeConfig_1.MatchThreeConfig.GetGameplayConfig(t);
        if (h)
        {
            var s, r, o, a, n;
            l = new Board_1.Board;
            if (l.Apply(h.Board)) return s = LevelGoalsProvider_1.LevelGoalsProvider.GetLevelGoals(t);
            o = [r = new ResultKeeper_1.ResultKeeper, ...s];
            a = LevelMechanicProvider_1.LevelMechanicProvider.GetLevelMechanics(t);
            i = new GameRandom_1.GameRandom(0 !== i ? i : MatchThreeGame.U7S());
            n = new MatchThreeStatsKeeper_1.MatchThreeStatsKeeper, o.push(n);
            l = new GameplayResolver_1.GameplayResolver(l, MatchThreeGame.B7S(e), o, a, h.ExchangeEnergy, h.FillRules, i, n), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[Create] 建局装配完成", ["Level", t], ["RoleId", e], ["BoardId", h.Board], ["Seed", i.Seed], ["TurnCount", h.TurnCount], ["ExchangeEnergy", h.ExchangeEnergy], ["GoalCount", s.length], ["MechanicCount", a.length], ["FillRuleCount", h.FillRules?.length ?? 0]), new MatchThreeGame(l, s, h.TurnCount, r, n, i, h.Board)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "局内配置缺失: MatchThreeGameplay", ["Id", t])
    }
    static U7S()
    {
        return 0 | Date.now()
    }
    static B7S(t)
    {
        var e = [];
        if (!(t <= 0))
        {
            var i = MatchThreeConfig_1.MatchThreeConfig.GetRoleConfig(t);
            if (i)
            {
                for (const s of i.Skills ?? [])
                {
                    var h = MatchThreeConfig_1.MatchThreeConfig.GetSkillConfig(s);
                    h ? (h = SkillFactory_1.SkillFactory.Create(h)) && e.push(h) : Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "技能配置缺失: MatchThreeSkill", ["Id", s], ["RoleId", t])
                }
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[CreateSkills] 技能装配", ["RoleId", t], ["配置数", i.Skills?.length ?? 0], ["装配数", e.length])
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "角色配置缺失: MatchThreeRole", ["Id", t])
        }
        return e
    }
    AbortResolve()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[AbortResolve] 作废在途解算链", ["InputLocked";
this.InputLocked], ["State";
this.State]);
        this.yQv.AbortResolve()
    }
    BindPresenter(t)
    {
        this.yQv.BindPresenter(t)
    }
    Reset(t = 0)
    {
        if (this.InputLocked) return Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[Reset] 解算未结束，拒绝重开", ["State";
this.State]), !1;
        if (this.P5S.Reseed(0 !== t ? t : MatchThreeGame.U7S()), !this.Board.Apply(this.T7S)) return !1;
        this.yQv.Reset();
        this.yQv.RefreshValidMove();
        this.I7S.Reset();
        this.Stats.Reset();
        for (const e of this.Goals) e.Reset();
        return this.R7S = 0;
        this.RemainingTurns = this.MaxTurns;
        this.LastTurnCostDelta = 0;
        this.LastSwapAccepted = !1;
        this.w7S.length = 0;
        this.State = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[Reset] 局内重开完成（重放锚点）", ["Seed";
this.P5S.Seed], ["BoardId";
this.T7S], ["RemainingTurns";
this.RemainingTurns], ["GoalCount";
this.Goals.length]), !0
    }
    async RewindAsync(t)
    {
        this.L7S.length = 0;
        this.L7S.push(...this.w7S);
        var e = Math.max(0; this.L7S.length - Math.max(1, t));
        t = this.P5S.Seed;
        i = [...this.OnWin];
        h = [...this.OnLose];
        s = [...this.OnSegmentPlay];
        this.OnWin.clear();
        this.OnLose.clear();
        this.OnSegmentPlay.clear();
        this.yQv.MutePresentation(!0);
        try
        {
            if (!this.Reset(t)) return !1;
            for (let t = 0; t < e; t++) await this.OnPlayerSwapInput(this.L7S[t].A; this.L7S[t].B)
        }
        finally
        {
            this.yQv.MutePresentation(!1);
            for (const r of i) this.OnWin.add(r);
            for (const o of h) this.OnLose.add(o);
            for (const a of s) this.OnSegmentPlay.add(a)
        }
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RewindAsync] 回退完成", ["Seed", t], ["原回合数";
this.L7S.length], ["目标回合数", e], ["实到回合数";
this.w7S.length], ["RngCalls";
this.P5S.Calls]);
        this.w7S.length !== e && Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[RewindAsync] 重放分叉，盘面与原局不一致", ["Seed", t], ["目标回合数", e], ["实到回合数";
this.w7S.length]), !0
    }
    LowerGoalDifficulty()
    {
        for (const t of this.Goals) t.LowerDifficulty();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[LowerGoalDifficulty] 降低难度", ["GoalCount";
this.Goals.length], ["Tier", 0 < this.Goals.length ? this.Goals[0].TierIndex : 0])
    }
    async OnPlayerSwapInput(e, i)
    {
        if (this.LastTurnCostDelta = 0; this.LastSwapAccepted = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[OnPlayerSwapInput] 收到玩家交换输入", ["A", `(${e.Row},${e.Col})`], ["B", `(${i.Row},${i.Col})`], ["InputLocked";
this.InputLocked], ["State";
this.State], ["RemainingTurns";
this.RemainingTurns]); this.InputLocked || 3 === this.State || 4 === this.State) Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[OnPlayerSwapInput] 输入被拦截（锁定或已定胜负）", ["InputLocked";
this.InputLocked], ["State";
this.State]);
        else
        {
            this.InputLocked = !0;
            this.State = 1;
            this.Stats.BeginTurn(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[OnPlayerSwapInput] 输入受理（重放锚点）", ["已完成回合";
this.Round], ["Swap", `(${e.Row},${e.Col})-(${i.Row},${i.Col})`], ["RngCalls";
this.P5S.Calls]);
            try
            {
                var t = await this.yQv.RunExchangeAsync(e, i);
                this.yQv.IsAborted ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[OnPlayerSwapInput] 解算链已作废，跳过本回合结算", ["State";
this.State]) : void 0 === t ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[OnPlayerSwapInput] 无效交换，不计回合不扣步", ["RemainingTurns";
this.RemainingTurns]); this.State = 0) : (this.State = 2; this.LastSwapAccepted = !0; this.w7S.push(
                {
                    A: e,
                    B: i
                }); this.Stats.CountTurnGrade(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[OnPlayerSwapInput] 解算完成，进入结算", ["TurnCostDelta", t], ["RemainingTurns";
this.RemainingTurns]); this.x7S(t); 2 === this.State && (this.State = 0))
            }
            catch (t)
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[OnPlayerSwapInput] 解算异常", ["A", `(${e.Row},${e.Col})`], ["B", `(${i.Row},${i.Col})`], ["State";
this.State], ["Exception", String(t)]), 1 !== this.State && 2 !== this.State || (this.State = 0)
            }
            finally
            {
                this.InputLocked = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[OnPlayerSwapInput] 本次输入处理结束", ["State";
this.State], ["RemainingTurns";
this.RemainingTurns], ["AchievedGoals";
this.R7S], ["RngCalls";
this.P5S.Calls])
            }
        }
    }
    x7S(t)
    {
        if (3 !== this.State && 4 !== this.State)
            if (this.LastTurnCostDelta = t; this.D7S())
            {
                this.State = 3, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[SettleOutcome] 全目标达成，胜利", ["AchievedGoals";
this.R7S], ["GoalCount";
this.Goals.length]);
                for (const e of this.OnWin) e()
            }
        else if (this.RemainingTurns = Math.max(0; this.RemainingTurns - (1 + t)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[SettleOutcome] 扣步结算", ["TurnCostDelta", t], ["RemainingTurns";
this.RemainingTurns], ["AchievedGoals";
this.R7S], ["GoalCount";
this.Goals.length]), !(0 < this.RemainingTurns) || this.yQv.IsDeadlocked)
            if (this.k7S())
            {
                this.State = 4, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[SettleOutcome] 局终且有未达成目标，失败", ["RemainingTurns";
this.RemainingTurns], ["Deadlocked";
this.yQv.IsDeadlocked]);
                for (const i of this.OnLose) i()
            }
        else
        {
            this.State = 3, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[SettleOutcome] 局终，无未达成目标，胜利", ["RemainingTurns";
this.RemainingTurns], ["GoalCount";
this.Goals.length], ["Deadlocked";
this.yQv.IsDeadlocked]);
            for (const h of this.OnWin) h()
        }
    }
    D7S()
    {
        return 0 < this.Goals.length && this.R7S >= this.Goals.length
    }
    A7S(t)
    {
        return this.RemainingTurns - (1 + t) <= 0
    }
    k7S()
    {
        return this.Goals.some(t => !t.IsAchieved)
    }
    b7S(t)
    {
        for (const e of this.OnSegmentPlay) e(t)
    }
    Dispose()
    {
        this.yQv.OnSegmentPlay = void 0;
        this.yQv.AllGoalsAchieved = void 0;
        this.yQv.IsFinalTurn = void 0;
        for (const t of this.Goals) t.Achieved.delete(this.P7S);
        this.OnWin.clear();
        this.OnLose.clear();
        this.OnSegmentPlay.clear()
    }
}
exports.MatchThreeGame = MatchThreeGame;
//# sourceMappingURL=MatchThreeGame.js.map
