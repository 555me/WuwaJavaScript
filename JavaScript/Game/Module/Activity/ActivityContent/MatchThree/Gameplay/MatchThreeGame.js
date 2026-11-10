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
        this.YQv = t;
        this.Goals = e;
        this.MaxTurns = i;
        this.YnM = h;
        this.Stats = s;
        this.trM = r;
        this.znM = o;
        this.JnM = 0;
        this.ZnM = [];
        this.esM = [];
        this.State = 0;
        this.InputLocked = !1;
        this.LastTurnCostDelta = 0;
        this.LastSwapAccepted = !1;
        this.OnWin = new Set;
        this.OnLose = new Set;
        this.OnSegmentPlay = new Set;
        this.tsM = t =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[HandleGoalAchieved] 目标达成", ["Goal", t.constructor.name], ["Current", t.Current], ["AchievedGoals";
this.JnM + 1], ["GoalCount";
this.Goals.length]);
            this.JnM++
        };
        this.RemainingTurns = i;
        this.YQv.OnSegmentPlay = t =>
        {
            this.isM(t)
        };
        this.YQv.AllGoalsAchieved = () => this.rsM();
        this.YQv.IsFinalTurn = t => this.osM(t);
        this.YQv.RefreshValidMove();
        for (const a of this.Goals) a.Achieved.add(this.tsM)
    }
    get Score()
    {
        return this.YnM.Score
    }
    get IsResolveAborted()
    {
        return this.YQv.IsAborted
    }
    get Board()
    {
        return this.YQv.Board
    }
    get Mechanics()
    {
        return this.YQv.LevelMechanics
    }
    get Round()
    {
        return this.YQv.CurrentRound
    }
    get Energy()
    {
        return this.YQv.CurrentEnergy
    }
    get FullEnergy()
    {
        return this.YQv.FullEnergy
    }
    get LastValidMoves()
    {
        return this.YQv.LastValidMoves
    }
    get CanRewind()
    {
        return 0 < this.ZnM.length && 3 !== this.State && 4 !== this.State
    }
    get CanLowerGoalDifficulty()
    {
        return this.Goals.some(t => t.CanLowerDifficulty)
    }
    ClearedCountOf(t)
    {
        return this.YnM.ClearedCountOf(t)
    }
    CollectSkillPoints(t, e)
    {
        this.YQv.CollectSkillPoints(t, e)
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
            i = new GameRandom_1.GameRandom(0 !== i ? i : MatchThreeGame.nsM());
            n = new MatchThreeStatsKeeper_1.MatchThreeStatsKeeper, o.push(n);
            l = new GameplayResolver_1.GameplayResolver(l, MatchThreeGame.ssM(e), o, a, h.ExchangeEnergy, h.FillRules, i, n), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[Create] 建局装配完成", ["Level", t], ["RoleId", e], ["BoardId", h.Board], ["Seed", i.Seed], ["TurnCount", h.TurnCount], ["ExchangeEnergy", h.ExchangeEnergy], ["GoalCount", s.length], ["MechanicCount", a.length], ["FillRuleCount", h.FillRules?.length ?? 0]), new MatchThreeGame(l, s, h.TurnCount, r, n, i, h.Board)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "局内配置缺失: MatchThreeGameplay", ["Id", t])
    }
    static nsM()
    {
        return 0 | Date.now()
    }
    static ssM(t)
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
        this.YQv.AbortResolve()
    }
    BindPresenter(t)
    {
        this.YQv.BindPresenter(t)
    }
    Reset(t = 0)
    {
        if (this.InputLocked) return Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[Reset] 解算未结束，拒绝重开", ["State";
this.State]), !1;
        if (this.trM.Reseed(0 !== t ? t : MatchThreeGame.nsM()), !this.Board.Apply(this.znM)) return !1;
        this.YQv.Reset();
        this.YQv.RefreshValidMove();
        this.YnM.Reset();
        this.Stats.Reset();
        for (const e of this.Goals) e.Reset();
        return this.JnM = 0;
        this.RemainingTurns = this.MaxTurns;
        this.LastTurnCostDelta = 0;
        this.LastSwapAccepted = !1;
        this.ZnM.length = 0;
        this.State = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[Reset] 局内重开完成（重放锚点）", ["Seed";
this.trM.Seed], ["BoardId";
this.znM], ["RemainingTurns";
this.RemainingTurns], ["GoalCount";
this.Goals.length]), !0
    }
    async RewindAsync(t)
    {
        this.esM.length = 0;
        this.esM.push(...this.ZnM);
        var e = Math.max(0; this.esM.length - Math.max(1, t));
        t = this.trM.Seed;
        i = [...this.OnWin];
        h = [...this.OnLose];
        s = [...this.OnSegmentPlay];
        this.OnWin.clear();
        this.OnLose.clear();
        this.OnSegmentPlay.clear();
        this.YQv.MutePresentation(!0);
        try
        {
            if (!this.Reset(t)) return !1;
            for (let t = 0; t < e; t++) await this.OnPlayerSwapInput(this.esM[t].A; this.esM[t].B)
        }
        finally
        {
            this.YQv.MutePresentation(!1);
            for (const r of i) this.OnWin.add(r);
            for (const o of h) this.OnLose.add(o);
            for (const a of s) this.OnSegmentPlay.add(a)
        }
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RewindAsync] 回退完成", ["Seed", t], ["原回合数";
this.esM.length], ["目标回合数", e], ["实到回合数";
this.ZnM.length], ["RngCalls";
this.trM.Calls]);
        this.ZnM.length !== e && Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[RewindAsync] 重放分叉，盘面与原局不一致", ["Seed", t], ["目标回合数", e], ["实到回合数";
this.ZnM.length]), !0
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
this.trM.Calls]);
            try
            {
                var t = await this.YQv.RunExchangeAsync(e, i);
                this.YQv.IsAborted ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[OnPlayerSwapInput] 解算链已作废，跳过本回合结算", ["State";
this.State]) : void 0 === t ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[OnPlayerSwapInput] 无效交换，不计回合不扣步", ["RemainingTurns";
this.RemainingTurns]); this.State = 0) : (this.State = 2; this.LastSwapAccepted = !0; this.ZnM.push(
                {
                    A: e,
                    B: i
                }); this.Stats.CountTurnGrade(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[OnPlayerSwapInput] 解算完成，进入结算", ["TurnCostDelta", t], ["RemainingTurns";
this.RemainingTurns]); this.asM(t); 2 === this.State && (this.State = 0))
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
this.JnM], ["RngCalls";
this.trM.Calls])
            }
        }
    }
    asM(t)
    {
        if (3 !== this.State && 4 !== this.State)
            if (this.LastTurnCostDelta = t; this.rsM())
            {
                this.State = 3, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[SettleOutcome] 全目标达成，胜利", ["AchievedGoals";
this.JnM], ["GoalCount";
this.Goals.length]);
                for (const e of this.OnWin) e()
            }
        else if (this.RemainingTurns = Math.max(0; this.RemainingTurns - (1 + t)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[SettleOutcome] 扣步结算", ["TurnCostDelta", t], ["RemainingTurns";
this.RemainingTurns], ["AchievedGoals";
this.JnM], ["GoalCount";
this.Goals.length]), !(0 < this.RemainingTurns) || this.YQv.IsDeadlocked)
            if (this.hsM())
            {
                this.State = 4, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[SettleOutcome] 局终且有未达成目标，失败", ["RemainingTurns";
this.RemainingTurns], ["Deadlocked";
this.YQv.IsDeadlocked]);
                for (const i of this.OnLose) i()
            }
        else
        {
            this.State = 3, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[SettleOutcome] 局终，无未达成目标，胜利", ["RemainingTurns";
this.RemainingTurns], ["GoalCount";
this.Goals.length], ["Deadlocked";
this.YQv.IsDeadlocked]);
            for (const h of this.OnWin) h()
        }
    }
    rsM()
    {
        return 0 < this.Goals.length && this.JnM >= this.Goals.length
    }
    osM(t)
    {
        return this.RemainingTurns - (1 + t) <= 0
    }
    hsM()
    {
        return this.Goals.some(t => !t.IsAchieved)
    }
    isM(t)
    {
        for (const e of this.OnSegmentPlay) e(t)
    }
    Dispose()
    {
        this.YQv.OnSegmentPlay = void 0;
        this.YQv.AllGoalsAchieved = void 0;
        this.YQv.IsFinalTurn = void 0;
        for (const t of this.Goals) t.Achieved.delete(this.tsM);
        this.OnWin.clear();
        this.OnLose.clear();
        this.OnSegmentPlay.clear()
    }
}
exports.MatchThreeGame = MatchThreeGame;
//# sourceMappingURL=MatchThreeGame.js.map
