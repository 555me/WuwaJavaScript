"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ResolveContext = exports.GameplayResolver = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Jobs_1 = require("../Jobs/Jobs");
JobsPlayer_1 = require("../Jobs/JobsPlayer");
MatchThreeGameplayDefine_1 = require("../MatchThreeGameplayDefine");
LevelMechanic_1 = require("../Mechanics/LevelMechanic");
BoardFillStrategy_1 = require("./BoardFillStrategy");
CascadeResolver_1 = require("./CascadeResolver");
Reshuffler_1 = require("./Reshuffler");
SequenceDetector_1 = require("./SequenceDetector");
SkillRunner_1 = require("./SkillRunner");
SolvedData_1 = require("./SolvedData");
class GameplayResolver
{
    constructor(e, t, s, i, h, o, a, r)
    {
        this.Board = e;
        this.npM = s;
        this.spM = i;
        this.apM = h;
        this.pR1 = r;
        this.iCM = new SequenceDetector_1.SequenceDetector;
        this.ujr = new JobsPlayer_1.JobsPlayer;
        this.iKg = new SkillRunner_1.EnergyPool;
        this.jv1 = 0;
        this.hpM = !1;
        this.lpM = !1;
        this.yxM = [];
        this.OnSegmentPlay = void 0;
        this.AllGoalsAchieved = void 0;
        this.IsFinalTurn = void 0;
        this._pM = [];
        this.upM = new Set;
        this.cpM = new Jobs_1.SwapJob;
        this.dpM = new Jobs_1.SwapFailJob;
        this.mpM = [];
        this.$CM = new BoardFillStrategy_1.BoardFillStrategy(this.iCM, o, a);
        this.gpM = new CascadeResolver_1.CascadeResolver(e; this.iCM; this.$CM; this.iKg, a; this.pR1);
        this.fpM = new SkillRunner_1.SkillRunner(this.iKg, t);
        this.CpM = new Reshuffler_1.Reshuffler(this.iCM, a)
    }
    get LastValidMoves()
    {
        return this.yxM
    }
    get IsAborted()
    {
        return this.hpM
    }
    get IsDeadlocked()
    {
        return this.lpM
    }
    get CurrentRound()
    {
        return this.jv1
    }
    get LevelMechanics()
    {
        return this.spM
    }
    get CurrentEnergy()
    {
        return this.iKg.Energy
    }
    get FullEnergy()
    {
        return this.fpM.FullNode
    }
    CollectSkillPoints(e, t)
    {
        this.fpM.CollectDisplays(e, t)
    }
    BindPresenter(e)
    {
        this.ujr.BindPresenter(e)
    }
    MutePresentation(e)
    {
        this.ujr.Muted = e
    }
    RefreshValidMove()
    {
        this.iCM.CollectValidMoves(this.Board; this.yxM)
    }
    AbortResolve()
    {
        this.hpM = !0
    }
    Reset()
    {
        this.hpM = !1;
        this.lpM = !1;
        this.yxM.length = 0;
        this.jv1 = 0;
        this.iKg.Reset();
        this.fpM.Reset();
        this.$CM.Reset()
    }
    async RunExchangeAsync(e, t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RunExchangeAsync] 开始交换解算", ["A", `(${e.Row},${e.Col})`], ["B", `(${t.Row},${t.Col})`]);
        var s;
        i = this.BeginExchange(e, t);
        if (i)
        {
            if (await this.ppM(i), !this.hpM) return s = 0 < i.CascadeSegments;
            this.$CM.NotifyTurnResolved(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RunExchangeAsync] 交换解算完成", ["MovesDelta", i.Solved.MovesDelta], ["EliminationSegments", i.EliminationSegments], ["CascadeSegments", i.CascadeSegments], ["HadCascade", s]), i.Solved.MovesDelta;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RunExchangeAsync] 解算链已作废，本回合不结算", ["EliminationSegments", i.EliminationSegments])
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RunExchangeAsync] 无有效匹配，播放交换还原动画", ["A", `(${e.Row},${e.Col})`], ["B", `(${t.Row},${t.Col})`]);
        this.dpM.Set(e, t);
        this.mpM.length = 0;
        this.mpM.push(this.dpM), await this.ujr.RunAsync(this.mpM)
    }
    BeginExchange(t, s)
    {
        if (Math.abs(t.Row - s.Row) + Math.abs(t.Col - s.Col) !== 1) Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[BeginExchange] 交换门禁拒绝（非相邻格）", ["A", `(${t.Row},${t.Col})`], ["B", `(${s.Row},${s.Col})`]);
        else
        {
            var i = this.Board.GetPiece(t.Row, t.Col);
            h = this.Board.GetPiece(s.Row, s.Col);
            if (i?.Has(4) && h?.Has(4))
            {
                this.Board.SwapPiece(t, s);
                var o = new ResolveContext;
                a = (o.IsPlayerTurn = !0; this.SxM(o.Solved); this.gpM.FindSwapEffectPair(t, s));
                r = Math.min(t.Row, s.Row);
                n = Math.max(t.Row, s.Row);
                this.upM.clear();
                this.upM.add(t.Col);
                this.upM.add(s.Col);
                this._pM.length = 0;
                this.iCM.DetectInto(this.Board, r, n; this.upM; this._pM);
                let e = void 0;
                if (0 < this._pM.length) e = this.vHM(o, t, s, a);
                else
                {
                    if (!(e = this.gpM.ResolveSwap(o.Solved, t, s, s, t))) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[BeginExchange] 交换后无匹配序列，换回", ["A", `(${t.Row},${t.Col})`], ["B", `(${s.Row},${s.Col})`]), void this.Board.SwapPiece(t, s);
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[BeginExchange] 特殊子交换派发（SwapEffect）", ["A", `(${t.Row},${t.Col})`], ["B", `(${s.Row},${s.Col})`])
                }
                return this.cpM.Set(t, s);
                this.mpM.length = 0;
                this.mpM.push(this.cpM), e && (this.mpM.push(...e), o.PendingLandedCols.push(...this.gpM.LandedCols); this.ypM(o));
                this.MxM(o, s, i);
                this.MxM(o, t, h), GameplayResolver.SpM(o, 0), 0 < this.apM && (this.iKg.Charge(this.apM), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 88, "[BeginExchange] 有效交换充能", ["ExchangeEnergy";
this.apM], ["Energy";
this.iKg.Energy]);
                o.FirstSegment = this.mpM, o
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[BeginExchange] 交换门禁拒绝（不可交换格）", ["A", `(${t.Row},${t.Col})`], ["APiece", i?.Type], ["ASwappable", i?.Has(4) ?? !1], ["B", `(${s.Row},${s.Col})`], ["BPiece", h?.Type], ["BSwappable", h?.Has(4) ?? !1])
        }
    }
    vHM(e, t, s, i)
    {
        var h, o, a;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[ResolveMatchedSwap] 普通交换命中首消序列", ["SeqCount";
this._pM.length]), GameplayResolver.vpM(this._pM, t, s), e.Solved.Sequences.push(...this._pM), i ? ([i, h] = i; o = this.Board.GetPiece(t.Row, t.Col) === i ? t : s; a = this.Board.GetPiece(t.Row, t.Col) === h ? t : s, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[ResolveMatchedSwap] 普通首消与特殊子交换效果合并派发", ["SwapEffectType", i.Type], ["OtherType", h.Type]); this.gpM.ResolveMatchedSwapEffect(e.Solved, i, o, h, a, s, t)) : this.gpM.ResolveOneSegment(e.Solved, s, t)
    }
    MxM(e, t, s)
    {
        t.Row === MatchThreeGameplayDefine_1.ROWS - 1 && s.Has(32) && !e.PendingLandedCols.includes(t.Col) && e.PendingLandedCols.push(t.Col)
    }
    SxM(e)
    {
        for (const t of this.spM) t instanceof LevelMechanic_1.RecycleSpecialPieceMechanic && !(this.jv1 < t.MountRound) && (3 === t.TargetType ? e.TrackRecycleCharger = !0 : 2 === t.TargetType && (e.TrackRecycleHourglass = !0))
    }
    static vpM(e, t, s)
    {
        for (const i of e) i.Covers(t.Row, t.Col) ? (i.CenterRow = t.Row; i.CenterCol = t.Col) : i.Covers(s.Row, s.Col) && (i.CenterRow = s.Row; i.CenterCol = s.Col)
    }
    ComputeNext(e)
    {
        for (;;) switch (e.Phase)
        {
            case 0:
                var t = this.gpM.ResolveOneSegment(e.Solved);
                if (t) return e.PendingLandedCols.push(...this.gpM.LandedCols);
                this.ypM(e), e.CascadeSegments++, GameplayResolver.SpM(e, 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] Cascade 产出消除段", ["SegScore", e.Solved.SegmentScore], ["SegCharge", e.Solved.SegmentCharge], ["Cleared", e.Solved.ClearedThisSegment.length], ["NextSeq", e.Solved.Sequences.length], ["LandedCols";
this.gpM.LandedCols.length]), t;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] Cascade 连锁耗尽", ["PendingLandedCols", e.PendingLandedCols.length]), GameplayResolver.SpM(e, 2);
                continue;
            case 1:
                t = this.gpM.ResolveLandedBottom(e.Solved, e.PendingLandedCols);
                if (e.PendingLandedCols.length = 0, t) return e.PendingLandedCols.push(...this.gpM.LandedCols);
                this.ypM(e);
                e.Solved.Sequences.length = 0;
                this.iCM.DetectAll(this.Board, e.Solved.Sequences), GameplayResolver.SpM(e, 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] Land 落底行为产出消除", ["Cleared", e.Solved.ClearedThisSegment.length], ["NextSeq", e.Solved.Sequences.length], ["LandedCols";
this.gpM.LandedCols.length], ["NextPhase", e.Phase]), t;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] Land 排空无产出，回到", ["ReturnPhase", e.LandReturnPhase]);
                e.Phase = e.LandReturnPhase;
                continue;
            case 2:
                if (this.AllGoalsAchieved?.())
                {
                    e.Phase = 5, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] 全目标已达成，盘面静止即提前收口", ["Round";
this.jv1], ["EliminationSegments", e.EliminationSegments]);
                    continue
                }
                var s = this.fpM.TakeReleasable();
                if (s) return i = this.fpM.IsUltimate(s);
                h = this.gpM.ResolveSkill(e.Solved, s, i);
                this.pR1.AddSkillCast(i);
                this.fpM.CompleteRelease(s), 0 < e.Solved.ClearedThisSegment.length && this.ypM(e), e.PendingLandedCols.push(...this.gpM.LandedCols);
                i = 0 < e.Solved.Sequences.length ? 0 : 2, GameplayResolver.SpM(e, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] Skill 释放技能产出段", ["SkillId", s.Id], ["NewSeq", e.Solved.Sequences.length], ["LandedCols";
this.gpM.LandedCols.length], ["NextPhase", e.Phase]), h;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] Skill 无可释放技能"), GameplayResolver.SpM(e, 3);
                continue;
            case 3:
                if (e.IsPlayerTurn && !e.TurnSettled)
                {
                    e.TurnSettled = !0;
                    this.jv1++;
                    var i = this.gpM.ResolveTurnSettle(e.Solved);
                    if (i && 0 < e.Solved.ClearedThisSegment.length) return e.PendingLandedCols.push(...this.gpM.LandedCols);
                    this.ypM(e), GameplayResolver.SpM(e, 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] TurnSettle 产出消除", ["Cleared", e.Solved.ClearedThisSegment.length], ["MovesDelta", e.Solved.MovesDelta], ["LandedCols";
this.gpM.LandedCols.length], ["NextPhase", e.Phase]), i;
                    if (i) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] TurnSettle 产出非消除段", ["MovesDelta", e.Solved.MovesDelta]), i;
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] TurnSettle 无额外产出", ["MovesDelta", e.Solved.MovesDelta])
                }
                if (e.IsPlayerTurn && !e.MechanicsResolved && this.IsFinalTurn?.(e.Solved.MovesDelta) && (e.MechanicsResolved = !0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] 本回合扣完即无步可走，跳过关卡机制", ["Round";
this.jv1], ["MovesDelta", e.Solved.MovesDelta]), e.IsPlayerTurn && !e.MechanicsResolved)
                {
                    e.MechanicsResolved = !0;
                    s = this.gpM.ResolveMechanics(e.Solved; this.jv1; this.spM);
                    if (s) return e.Phase = 0 < e.Solved.Sequences.length ? 0 : 4, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] TurnSettle 关卡机制发动，产变身段", ["Round";
this.jv1], ["NextSeq", e.Solved.Sequences.length], ["NextPhase", e.Phase]), s
                }
                GameplayResolver.SpM(e, 4);
                continue;
            case 4:
                if (e.Phase = 5; this.iCM.CollectValidMoves(this.Board; this.yxM); 0 === this.yxM.length)
                {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] ValidMoveCheck 死盘，触发重排");
                    var h = this.CpM.Reshuffle(this.Board);
                    if (this.CpM.LastLayoutFailed)
                    {
                        this.lpM = !0, Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[ComputeNext] ValidMoveCheck 重排凑不出可玩盘面，放弃重排并收口结算");
                        continue
                    }
                    return this.iCM.CollectValidMoves(this.Board; this.yxM);
                    this.lpM = !1, h
                }
                this.lpM = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] ValidMoveCheck 存在可行解", ["可行解数";
this.yxM.length]);
                continue;
            default:
                return void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] Done 解算结束"))
        }
    }
    static SpM(e, t)
    {
        0 < e.PendingLandedCols.length ? (e.LandReturnPhase = t; e.Phase = 1) : e.Phase = t
    }
    async ppM(e)
    {
        let t = e.FirstSegment;
        s = 0;
        for (; t;)
        {
            if (this.hpM) return void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[DriveAsync] 解算链作废，停在段边界", ["SegIndex", s]));
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[DriveAsync] 播放段", ["SegIndex", s], ["JobCount", t.length], ["Phase", e.Phase]);
            this.OnSegmentPlay?.(e.Solved.SegmentTrailCharge);
            var i = this.ujr.RunAsync(t);
            t = this.ComputeNext(e), await i;
            this.Board.RotateRecycleBuffer(), s++
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[DriveAsync] 所有段播放完毕", ["TotalSegments", s])
    }
    ypM(e)
    {
        e.EliminationSegments++, 0 < e.Solved.SegmentCharge && this.iKg.Charge(e.Solved.SegmentCharge);
        for (const t of this.npM) t.OnSequencesSolved(e.Solved)
    }
}
exports.GameplayResolver = GameplayResolver;
class ResolveContext
{
    constructor()
    {
        this.Solved = new SolvedData_1.SolvedData;
        this.Phase = 0;
        this.FirstSegment = void 0;
        this.EliminationSegments = 0;
        this.CascadeSegments = 0;
        this.IsPlayerTurn = !1;
        this.TurnSettled = !1;
        this.MechanicsResolved = !1;
        this.PendingLandedCols = [];
        this.LandReturnPhase = 2
    }
}
exports.ResolveContext = ResolveContext;
//# sourceMappingURL=GameplayResolver.js.map
