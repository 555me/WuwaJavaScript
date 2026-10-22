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
        this.inM = s;
        this.rnM = i;
        this.onM = h;
        this.pR1 = r;
        this.ZiM = new SequenceDetector_1.SequenceDetector;
        this.ujr = new JobsPlayer_1.JobsPlayer;
        this.iKg = new SkillRunner_1.EnergyPool;
        this.jv1 = 0;
        this.nnM = !1;
        this.snM = !1;
        this.fyM = [];
        this.OnSegmentPlay = void 0;
        this.AllGoalsAchieved = void 0;
        this.IsFinalTurn = void 0;
        this.anM = [];
        this.hnM = new Set;
        this.lnM = new Jobs_1.SwapJob;
        this._nM = new Jobs_1.SwapFailJob;
        this.unM = [];
        this.VrM = new BoardFillStrategy_1.BoardFillStrategy(this.ZiM, o, a);
        this.cnM = new CascadeResolver_1.CascadeResolver(e; this.ZiM; this.VrM; this.iKg, a; this.pR1);
        this.dnM = new SkillRunner_1.SkillRunner(this.iKg, t);
        this.mnM = new Reshuffler_1.Reshuffler(this.ZiM, a)
    }
    get LastValidMoves()
    {
        return this.fyM
    }
    get IsAborted()
    {
        return this.nnM
    }
    get IsDeadlocked()
    {
        return this.snM
    }
    get CurrentRound()
    {
        return this.jv1
    }
    get LevelMechanics()
    {
        return this.rnM
    }
    get CurrentEnergy()
    {
        return this.iKg.Energy
    }
    get FullEnergy()
    {
        return this.dnM.FullNode
    }
    CollectSkillPoints(e, t)
    {
        this.dnM.CollectDisplays(e, t)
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
        this.ZiM.CollectValidMoves(this.Board; this.fyM)
    }
    AbortResolve()
    {
        this.nnM = !0
    }
    Reset()
    {
        this.nnM = !1;
        this.snM = !1;
        this.fyM.length = 0;
        this.jv1 = 0;
        this.iKg.Reset();
        this.dnM.Reset();
        this.VrM.Reset()
    }
    async RunExchangeAsync(e, t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RunExchangeAsync] 开始交换解算", ["A", `(${e.Row},${e.Col})`], ["B", `(${t.Row},${t.Col})`]);
        var s;
        i = this.BeginExchange(e, t);
        if (i)
        {
            if (await this.gnM(i), !this.nnM) return s = 0 < i.CascadeSegments;
            this.VrM.NotifyTurnResolved(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RunExchangeAsync] 交换解算完成", ["MovesDelta", i.Solved.MovesDelta], ["EliminationSegments", i.EliminationSegments], ["CascadeSegments", i.CascadeSegments], ["HadCascade", s]), i.Solved.MovesDelta;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RunExchangeAsync] 解算链已作废，本回合不结算", ["EliminationSegments", i.EliminationSegments])
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RunExchangeAsync] 无有效匹配，播放交换还原动画", ["A", `(${e.Row},${e.Col})`], ["B", `(${t.Row},${t.Col})`]);
        this._nM.Set(e, t);
        this.unM.length = 0;
        this.unM.push(this._nM), await this.ujr.RunAsync(this.unM)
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
                a = (o.IsPlayerTurn = !0; this.CyM(o.Solved); this.cnM.FindSwapEffectPair(t, s));
                r = Math.min(t.Row, s.Row);
                n = Math.max(t.Row, s.Row);
                this.hnM.clear();
                this.hnM.add(t.Col);
                this.hnM.add(s.Col);
                this.anM.length = 0;
                this.ZiM.DetectInto(this.Board, r, n; this.hnM; this.anM);
                let e = void 0;
                if (0 < this.anM.length) e = this.cUM(o, t, s, a);
                else
                {
                    if (!(e = this.cnM.ResolveSwap(o.Solved, t, s, s, t))) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[BeginExchange] 交换后无匹配序列，换回", ["A", `(${t.Row},${t.Col})`], ["B", `(${s.Row},${s.Col})`]), void this.Board.SwapPiece(t, s);
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[BeginExchange] 特殊子交换派发（SwapEffect）", ["A", `(${t.Row},${t.Col})`], ["B", `(${s.Row},${s.Col})`])
                }
                return this.lnM.Set(t, s);
                this.unM.length = 0;
                this.unM.push(this.lnM), e && (this.unM.push(...e), o.PendingLandedCols.push(...this.cnM.LandedCols); this.CnM(o));
                this.pyM(o, s, i);
                this.pyM(o, t, h), GameplayResolver.pnM(o, 0), 0 < this.onM && (this.iKg.Charge(this.onM), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 88, "[BeginExchange] 有效交换充能", ["ExchangeEnergy";
this.onM], ["Energy";
this.iKg.Energy]);
                o.FirstSegment = this.unM, o
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[BeginExchange] 交换门禁拒绝（不可交换格）", ["A", `(${t.Row},${t.Col})`], ["APiece", i?.Type], ["ASwappable", i?.Has(4) ?? !1], ["B", `(${s.Row},${s.Col})`], ["BPiece", h?.Type], ["BSwappable", h?.Has(4) ?? !1])
        }
    }
    cUM(e, t, s, i)
    {
        var h, o, a;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[ResolveMatchedSwap] 普通交换命中首消序列", ["SeqCount";
this.anM.length]), GameplayResolver.fnM(this.anM, t, s), e.Solved.Sequences.push(...this.anM), i ? ([i, h] = i; o = this.Board.GetPiece(t.Row, t.Col) === i ? t : s; a = this.Board.GetPiece(t.Row, t.Col) === h ? t : s, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[ResolveMatchedSwap] 普通首消与特殊子交换效果合并派发", ["SwapEffectType", i.Type], ["OtherType", h.Type]); this.cnM.ResolveMatchedSwapEffect(e.Solved, i, o, h, a, s, t)) : this.cnM.ResolveOneSegment(e.Solved, s, t)
    }
    pyM(e, t, s)
    {
        t.Row === MatchThreeGameplayDefine_1.ROWS - 1 && s.Has(32) && !e.PendingLandedCols.includes(t.Col) && e.PendingLandedCols.push(t.Col)
    }
    CyM(e)
    {
        for (const t of this.rnM) t instanceof LevelMechanic_1.RecycleSpecialPieceMechanic && !(this.jv1 < t.MountRound) && (3 === t.TargetType ? e.TrackRecycleCharger = !0 : 2 === t.TargetType && (e.TrackRecycleHourglass = !0))
    }
    static fnM(e, t, s)
    {
        for (const i of e) i.Covers(t.Row, t.Col) ? (i.CenterRow = t.Row; i.CenterCol = t.Col) : i.Covers(s.Row, s.Col) && (i.CenterRow = s.Row; i.CenterCol = s.Col)
    }
    ComputeNext(e)
    {
        for (;;) switch (e.Phase)
        {
            case 0:
                var t = this.cnM.ResolveOneSegment(e.Solved);
                if (t) return e.PendingLandedCols.push(...this.cnM.LandedCols);
                this.CnM(e), e.CascadeSegments++, GameplayResolver.pnM(e, 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] Cascade 产出消除段", ["SegScore", e.Solved.SegmentScore], ["SegCharge", e.Solved.SegmentCharge], ["Cleared", e.Solved.ClearedThisSegment.length], ["NextSeq", e.Solved.Sequences.length], ["LandedCols";
this.cnM.LandedCols.length]), t;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] Cascade 连锁耗尽", ["PendingLandedCols", e.PendingLandedCols.length]), GameplayResolver.pnM(e, 2);
                continue;
            case 1:
                t = this.cnM.ResolveLandedBottom(e.Solved, e.PendingLandedCols);
                if (e.PendingLandedCols.length = 0, t) return e.PendingLandedCols.push(...this.cnM.LandedCols);
                this.CnM(e);
                e.Solved.Sequences.length = 0;
                this.ZiM.DetectAll(this.Board, e.Solved.Sequences), GameplayResolver.pnM(e, 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] Land 落底行为产出消除", ["Cleared", e.Solved.ClearedThisSegment.length], ["NextSeq", e.Solved.Sequences.length], ["LandedCols";
this.cnM.LandedCols.length], ["NextPhase", e.Phase]), t;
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
                var s = this.dnM.TakeReleasable();
                if (s) return i = this.dnM.IsUltimate(s);
                h = this.cnM.ResolveSkill(e.Solved, s, i);
                this.pR1.AddSkillCast(i);
                this.dnM.CompleteRelease(s), 0 < e.Solved.ClearedThisSegment.length && this.CnM(e), e.PendingLandedCols.push(...this.cnM.LandedCols);
                i = 0 < e.Solved.Sequences.length ? 0 : 2, GameplayResolver.pnM(e, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] Skill 释放技能产出段", ["SkillId", s.Id], ["NewSeq", e.Solved.Sequences.length], ["LandedCols";
this.cnM.LandedCols.length], ["NextPhase", e.Phase]), h;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] Skill 无可释放技能"), GameplayResolver.pnM(e, 3);
                continue;
            case 3:
                if (e.IsPlayerTurn && !e.TurnSettled)
                {
                    e.TurnSettled = !0;
                    this.jv1++;
                    var i = this.cnM.ResolveTurnSettle(e.Solved);
                    if (i && 0 < e.Solved.ClearedThisSegment.length) return e.PendingLandedCols.push(...this.cnM.LandedCols);
                    this.CnM(e), GameplayResolver.pnM(e, 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] TurnSettle 产出消除", ["Cleared", e.Solved.ClearedThisSegment.length], ["MovesDelta", e.Solved.MovesDelta], ["LandedCols";
this.cnM.LandedCols.length], ["NextPhase", e.Phase]), i;
                    if (i) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] TurnSettle 产出非消除段", ["MovesDelta", e.Solved.MovesDelta]), i;
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] TurnSettle 无额外产出", ["MovesDelta", e.Solved.MovesDelta])
                }
                if (e.IsPlayerTurn && !e.MechanicsResolved && this.IsFinalTurn?.(e.Solved.MovesDelta) && (e.MechanicsResolved = !0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] 本回合扣完即无步可走，跳过关卡机制", ["Round";
this.jv1], ["MovesDelta", e.Solved.MovesDelta]), e.IsPlayerTurn && !e.MechanicsResolved)
                {
                    e.MechanicsResolved = !0;
                    s = this.cnM.ResolveMechanics(e.Solved; this.jv1; this.rnM);
                    if (s) return e.Phase = 0 < e.Solved.Sequences.length ? 0 : 4, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] TurnSettle 关卡机制发动，产变身段", ["Round";
this.jv1], ["NextSeq", e.Solved.Sequences.length], ["NextPhase", e.Phase]), s
                }
                GameplayResolver.pnM(e, 4);
                continue;
            case 4:
                if (e.Phase = 5; this.ZiM.CollectValidMoves(this.Board; this.fyM); 0 === this.fyM.length)
                {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] ValidMoveCheck 死盘，触发重排");
                    var h = this.mnM.Reshuffle(this.Board);
                    if (this.mnM.LastLayoutFailed)
                    {
                        this.snM = !0, Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[ComputeNext] ValidMoveCheck 重排凑不出可玩盘面，放弃重排并收口结算");
                        continue
                    }
                    return this.ZiM.CollectValidMoves(this.Board; this.fyM);
                    this.snM = !1, h
                }
                this.snM = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] ValidMoveCheck 存在可行解", ["可行解数";
this.fyM.length]);
                continue;
            default:
                return void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ComputeNext] Done 解算结束"))
        }
    }
    static pnM(e, t)
    {
        0 < e.PendingLandedCols.length ? (e.LandReturnPhase = t; e.Phase = 1) : e.Phase = t
    }
    async gnM(e)
    {
        let t = e.FirstSegment;
        s = 0;
        for (; t;)
        {
            if (this.nnM) return void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[DriveAsync] 解算链作废，停在段边界", ["SegIndex", s]));
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[DriveAsync] 播放段", ["SegIndex", s], ["JobCount", t.length], ["Phase", e.Phase]);
            this.OnSegmentPlay?.(e.Solved.SegmentTrailCharge);
            var i = this.ujr.RunAsync(t);
            t = this.ComputeNext(e), await i;
            this.Board.RotateRecycleBuffer(), s++
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[DriveAsync] 所有段播放完毕", ["TotalSegments", s])
    }
    CnM(e)
    {
        e.EliminationSegments++, 0 < e.Solved.SegmentCharge && this.iKg.Charge(e.Solved.SegmentCharge);
        for (const t of this.inM) t.OnSequencesSolved(e.Solved)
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
