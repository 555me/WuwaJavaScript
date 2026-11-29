"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CascadeResolver = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
BombComponent_1 = require("../Core/Components/BombComponent");
ChainComponent_1 = require("../Core/Components/ChainComponent");
CrossClearComponent_1 = require("../Core/Components/CrossClearComponent");
HealthComponent_1 = require("../Core/Components/HealthComponent");
PieceComponent_1 = require("../Core/Components/PieceComponent");
Jobs_1 = require("../Jobs/Jobs");
MatchThreeConfig_1 = require("../MatchThreeConfig");
MatchThreeGameplayDefine_1 = require("../MatchThreeGameplayDefine");
class ClearRequest
{
    constructor(e, t, i; h = void 0; s = void 0; a = void 0; r = 0; o = !1; n = !1; l = void 0; c = !1)
    {
        this.Pos = e;
        this.DelayMs = t;
        this.Reason = i;
        this.Source = h;
        this.TrailOrigin = s;
        this.LandAnchor = a;
        this.DirectedTrail = r;
        this.OpensDirectedTrails = o;
        this.IsChainFollowUp = n;
        this.DetonationSource = l;
        this.IsRejudgeOnly = c
    }
}
class ChainDirectHitData
{
    constructor(e, t, i, h, s, a, r)
    {
        this.Pos = e;
        this.DelayMs = t;
        this.Reason = i;
        this.TrailOrigin = h;
        this.LandAnchor = s;
        this.DirectedTrail = a;
        this.DetonationSource = r
    }
}
class CascadeResolver
{
    constructor(e, t, i, h, s, a)
    {
        this.Board = e;
        this.iCM = t;
        this.$CM = i;
        this.Rng = s;
        this.pR1 = a;
        this.DirtyCols = new Set;
        this.PieceClears = [];
        this.PieceHits = [];
        this.PieceTransforms = [];
        this.PieceAttaches = [];
        this.PieceRecolors = [];
        this.PieceMoves = [];
        this.MechanicTips = [];
        this.SkillTips = [];
        this.ScorePops = [];
        this.SkillTrails = [];
        this.MechanicTrails = [];
        this.RecycleTrailSettles = [];
        this.LandedCols = [];
        this.EnergyTrailCharged = 0;
        this.LastSegmentScore = 0;
        this.LastSegmentCharge = 0;
        this.LastSegmentTrailCharge = 0;
        this.CurrentDetonator = void 0;
        this.CurrentRequestIsChainFollowUp = !1;
        this.CurrentClearRule = void 0;
        this.CurrentClearDelayMs = 0;
        this.CurrentLandAnchor = void 0;
        this.CurrentSolved = void 0;
        this.WCM = [new Jobs_1.SegmentJobs, new Jobs_1.SegmentJobs];
        this.KCM = 0;
        this.ClearQueue = [];
        this.UYM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.BYM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.xYM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.kYM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(0);
        this.QCM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.XCM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.YCM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.j9M = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.$9M = [];
        this.W9M = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.zCM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(-1);
        this.JCM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(void 0);
        this.ZCM = void 0;
        this.e0M = [-1, 1, 0, 0];
        this.t0M = [0, 0, -1, 1];
        this.i0M = new Map;
        this.r0M = void 0;
        this.o0M = void 0;
        this.n0M = !1;
        this.K9M = void 0;
        this.Q9M = void 0;
        this.X9M = !1;
        this.a0M = [];
        this.nx = new CascadeResolverContext(this);
        this.h0M = new MechanicContext(this)
    }
    l0M(e; t = void 0; i = void 0; h = !1)
    {
        this.ClearQueue.length = 0;
        this.UYM.fill(!1);
        this.BYM.fill(!1);
        this.xYM.fill(!1);
        this.kYM.fill(0);
        this.QCM.fill(!1);
        this.XCM.fill(!1);
        this.YCM.fill(!1);
        this.j9M.fill(!1);
        this.zCM.fill(-1);
        this.JCM.fill(void 0);
        this.PieceClears.length = 0;
        this.PieceHits.length = 0;
        this.PieceTransforms.length = 0;
        this.PieceAttaches.length = 0;
        this.PieceRecolors.length = 0;
        this.PieceMoves.length = 0;
        this.MechanicTips.length = 0;
        this.SkillTips.length = 0;
        this.ScorePops.length = 0;
        this.SkillTrails.length = 0;
        this.MechanicTrails.length = 0;
        this.RecycleTrailSettles.length = 0;
        this.DirtyCols.clear();
        this.LandedCols.length = 0;
        this.r0M = void 0;
        this.o0M = void 0;
        this.n0M = !1;
        this.$9M.length = 0;
        this.K9M = t;
        this.Q9M = i;
        this.X9M = h;
        this.CurrentRequestIsChainFollowUp = !1;
        e.SpecialItemSlots.length = 0;
        this.a0M.length = 0, e.BeginSegment();
        this.CurrentSolved = e;
        this.LastSegmentScore = 0;
        this.LastSegmentCharge = 0;
        this.LastSegmentTrailCharge = 0
    }
    ResolveOneSegment(e; t = void 0; i = void 0)
    {
        if (0 !== e.Sequences.length) return this.l0M(e, t, i);
        this._0M(e), (t = this.u0M(e)) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ResolveOneSegment] 序列均未命中消除规则，丢弃", ["InputSeq", e.Sequences.length]); e.Sequences.length = 0), t
    }
    _0M(e)
    {
        for (const s of e.Sequences)
        {
            var t, i;
            h = this.c0M(s);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[EnqueueSequences] 处理序列", ["Center", `(${s.CenterRow},${s.CenterCol})`], ["Type", s.Type], ["Shape", s.Shape], ["Cells", s.CellCount], ["命中规则", !!h], ["SpawnType", h?.SpawnType ?? -1]), h && (-1 !== h.SpawnType && (i = (t = new MatchThreeGameplayDefine_1.GridPosition(s.CenterRow, s.CenterCol)).Row * MatchThreeGameplayDefine_1.COLS + t.Col; this.XCM[i] ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[EnqueueSequences] 产物中心已被占用，本序列不产物", ["Center", `(${t.Row},${t.Col})`], ["Shape", s.Shape]) : (this.XCM[i] = !0, e.SpecialItemSlots.push(0 === h.SpawnType ? new Jobs_1.SpawnSlot(t, s.Type, h.SpawnExtraComponents) : new Jobs_1.SpawnSlot(t, h.SpawnType, void 0)); this.a0M.push(s))); this.ZCM = h, s.ForEachCell((e, t) =>
            {
                this.EnqueueClearRequest(new ClearRequest(new MatchThreeGameplayDefine_1.GridPosition(e, t), 0, 0));
                e = e * MatchThreeGameplayDefine_1.COLS + t;
                this.JCM[e] ??= this.ZCM
            }))
        }
    }
    JVM(e, t)
    {
        if (1 === e && this.pR1.AddGeneratedUltimate(), t)
            for (const i of t) switch (i)
            {
                case 3:
                    this.pR1.AddGeneratedBomb();
                    break;
                case 10:
                    this.pR1.AddGeneratedCross()
            }
    }
    c0M(t)
    {
        var e = this.Board.GetPiece(t.CenterRow, t.CenterCol);
        if (e)
        {
            e = this.d0M(e);
            if (e && 0 !== e.length)
            {
                const i = 0 < t.HLen && 0 < t.VLen ? 0 : 0 < t.HLen ? 1 : 2;
                return e.find(e => e.Shape === t.Shape && (0 === e.MatchDir || e.MatchDir === i))
            }
        }
    }
    d0M(e)
    {
        var t;
        if (e.Has(128)) return this.i0M.get(e.Type) || ((t = CascadeResolver.m0M(e.Type)) ? (this.i0M.set(e.Type, t), t) : void 0)
    }
    static m0M(e)
    {
        e = MatchThreeConfig_1.MatchThreeConfig.GetPieceConfig(e);
        if (e?.Eliminates?.length)
        {
            var t = [];
            for (const h of e.Eliminates)
            {
                var i = MatchThreeConfig_1.MatchThreeConfig.GetEliminateConfig(h);
                i && t.push(new MatchThreeGameplayDefine_1.EliminateRule(i.Shape, i.MatchDir, i.SpawnType, i.SpawnExtraComponents, i.PieceEnergy, i.PieceScore))
            }
            return t
        }
    }
    ResolveTurnSettle(e)
    {}
    ResolveMechanics(e, t, i)
    {
        if (0 !== i.length)
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ResolveMechanics] 关卡机制回合驱动", ["Round", t], ["机制数", i.length]);
            this.l0M(e);
            for (const h of i) h.OnRound(t; this.h0M);
            if (0 !== this.PieceTransforms.length || 0 !== this.MechanicTips.length) return i = this.g0M();
            e.Sequences.length = 0;
            this.iCM.DetectAll(this.Board, e.Sequences), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ResolveMechanics] 机制段打包完成", ["Transforms";
this.PieceTransforms.length], ["NextSeq", e.Sequences.length]), i
        }
    }
    ResolveSkill(e, t, i)
    {
        this.l0M(e);
        this.SkillTips.push(new Jobs_1.SkillTipEvent(t.Icon, t.Name, i, t.CastEffect)), t.Release(this.h0M);
        i = this.u0M(e) ?? this.g0M();
        return (0 < this.PieceTransforms.length || 0 < this.PieceRecolors.length) && (e.Sequences.length = 0; this.iCM.DetectAll(this.Board, e.Sequences)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ResolveSkill] 技能段打包完成", ["SkillId", t.Id], ["Cleared";
this.PieceClears.length], ["Transforms";
this.PieceTransforms.length], ["Recolors";
this.PieceRecolors.length], ["NextSeq", e.Sequences.length]), i
    }
    ResolveLandedBottom(e, t)
    {
        if (0 !== t.length)
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ResolveLandedBottom] 落底行为派发", ["LandedCols", t.length]);
            this.l0M(e);
            var i = MatchThreeGameplayDefine_1.ROWS - 1;
            for (const a of t)
            {
                var h = this.Board.GetPiece(i, a);
                if (h?.Has(32))
                {
                    var s = new MatchThreeGameplayDefine_1.GridPosition(i, a);
                    for (const r of [...h.Components])(0, PieceComponent_1.IsLandBehavior)(r) && r.OnLandedBottom(this.nx, h, s)
                }
            }
            return this.u0M(e)
        }
    }
    FindSwapEffectPair(e, t)
    {
        e = this.Board.GetPiece(e.Row, e.Col);
        t = this.Board.GetPiece(t.Row, t.Col);
        if (e && t && (e.Has(256) || t.Has(256)))
        {
            var i = e.Has(256) ? e : t;
            const h = i === e ? t : e;
            if (i.Components.some(e => (0, PieceComponent_1.IsSwapEffectBehavior)(e) && e.CanSwapWith(h))) return [i, h]
        }
    }
    ResolveSwap(e, t, i, h, s)
    {
        var a = this.Board.GetPiece(t.Row, t.Col);
        r = this.Board.GetPiece(i.Row, i.Col);
        if (a && r)
        {
            var o, n, l;
            c = this.FindSwapEffectPair(t, i);
            if (c) return [c, o] = c;
            n = c === a ? t : i;
            l = o === a ? t : i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ResolveSwap] 特殊子交换派发", ["A", `(${t.Row},${t.Col})`], ["AType", a.Type], ["ASwapEffect", a.Has(256)], ["B", `(${i.Row},${i.Col})`], ["BType", r.Type], ["BSwapEffect", r.Has(256)]);
            this.Y9M(e, c, n, o, l, h, s);
            (a.Has(256) || r.Has(256)) && (i = (t = a.Has(256) ? a : r) === a ? r : a, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 88, "[ResolveSwap] 交换对象不被特效行为认可，不派发（回落普通路径）", ["Self", t.Type], ["Other", i.Type])
        }
    }
    ResolveMatchedSwapEffect(e, t, i, h, s, a, r)
    {
        var o = 1 === t.Type && 1 === h.Type;
        return this.l0M(e, a, r, o);
        this._0M(e);
        this.z9M(t, i, h, s);
        this.u0M(e)
    }
    Y9M(e, t, i, h, s, a, r)
    {
        var o = 1 === t.Type && 1 === h.Type;
        return this.l0M(e, a, r, o);
        this.z9M(t, i, h, s);
        this.u0M(e)
    }
    z9M(e, t, i, h)
    {
        for (const s of [...e.Components])(0, PieceComponent_1.IsSwapEffectBehavior)(s) && s.CanSwapWith(i) && s.OnSwapped(this.nx, e, t, i, h)
    }
    u0M(e)
    {
        let t = 0;
        for (var i = MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS * 4;;)
        {
            for (; 0 < this.ClearQueue.length;)
            {
                if (++t > i)
                {
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("MatchThree", 88, "[DrainAndPack] 消除队列排空超上限，疑似死循环，强制中断", ["已出队", t], ["上限", i], ["残留队列";
this.ClearQueue.length], ["已消除";
this.PieceClears.length]);
                    this.ClearQueue.length = 0;
                    break
                }
                var h = this.ClearQueue.shift();
                s = h.Pos.Row * MatchThreeGameplayDefine_1.COLS + h.Pos.Col;
                h.IsRejudgeOnly ? this.C0M(s, h.Reason, h.DelayMs, h.DetonationSource) : (0 < this.kYM[s] && this.kYM[s]--; s = this.CurrentRequestIsChainFollowUp; this.CurrentRequestIsChainFollowUp = h.IsChainFollowUp; this.ClearCell(e, h.Pos, !1, h.DelayMs, h.Reason, h.Source, h.TrailOrigin, h.LandAnchor, h.DirectedTrail, h.OpensDirectedTrails, h.DetonationSource); this.CurrentRequestIsChainFollowUp = s)
            }
            if (this.n0M || 0 === this.$9M.length) break;
            this.n0M = !0;
            this.v0M(e)
        }
        if (0 !== this.PieceClears.length || 0 !== this.PieceHits.length)
        {
            if (0 === this.PieceClears.length) return e.SegmentScore = this.LastSegmentScore;
            e.SegmentCharge = this.LastSegmentCharge;
            e.SegmentTrailCharge = this.LastSegmentTrailCharge;
            a = this.g0M();
            e.Sequences.length = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[DrainAndPack] 锁瞑联动仅产生受击表现", ["HitCount";
this.PieceHits.length]), a;
            e.SegmentScore = this.LastSegmentScore;
            e.SegmentCharge = this.LastSegmentCharge;
            e.SegmentTrailCharge = this.LastSegmentTrailCharge, 0 < this.LastSegmentScore && this.ScorePops.push(new Jobs_1.ScorePopEvent(this.LastSegmentScore));
            this.f0M(e);
            var a = this.$CM.RefillDirtyColumns(this.Board; this.DirtyCols; this.PieceMoves; this.LandedCols);
            r = ((0 < e.SegmentRecycleChargerClearCount || 0 < e.SegmentRecycleHourglassClearCount) && this.RecycleTrailSettles.push(new Jobs_1.RecycleTrailSettleEvent(e.SegmentRecycleChargerClearCount, e.SegmentRecycleHourglassClearCount, e.SegmentTurnGain)); this.g0M());
            return e.Sequences.length = 0;
            this.iCM.DetectInto(this.Board, 0, a; this.DirtyCols, e.Sequences), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[DrainAndPack] 消除段打包完成", ["Cleared";
this.PieceClears.length], ["Moves";
this.PieceMoves.length], ["Score";
this.LastSegmentScore], ["Charge";
this.LastSegmentCharge], ["LandedCols";
this.LandedCols.length], ["NextSeq", e.Sequences.length]), r
        }
    }
    g0M()
    {
        var e = this.WCM[this.KCM];
        return this.KCM ^= 1;
        e.Jobs.length = 0, Jobs_1.SegmentJobs.Pack(this.MechanicTips, e.MechanicTips, e.Jobs), Jobs_1.SegmentJobs.Pack(this.SkillTips, e.SkillTips, e.Jobs), Jobs_1.SegmentJobs.Pack(this.SkillTrails, e.SkillTrails, e.Jobs), Jobs_1.SegmentJobs.Pack(this.MechanicTrails, e.MechanicTrails, e.Jobs), Jobs_1.SegmentJobs.Pack(this.RecycleTrailSettles, e.RecycleTrailSettles, e.Jobs), Jobs_1.SegmentJobs.Pack(this.ScorePops, e.ScorePops, e.Jobs), Jobs_1.SegmentJobs.Pack(this.PieceTransforms, e.Transforms, e.Jobs), Jobs_1.SegmentJobs.Pack(this.PieceAttaches, e.Attaches, e.Jobs), Jobs_1.SegmentJobs.Pack(this.PieceRecolors, e.Recolors, e.Jobs), e.PackBoard(this.PieceClears; this.PieceHits; this.PieceMoves), e.Jobs
    }
    ClearCell(e, t, i; h = 0; s = 0; a = void 0; r = void 0; o = void 0; n = 0; l = !1; c = void 0)
    {
        var _ = t.Row * MatchThreeGameplayDefine_1.COLS + t.Col;
        if (this.QCM[_]) this.C0M(_, s, h, c);
        else
        {
            var p = this.Board.GetPiece(t.Row, t.Col);
            if (p)
                if (i || p.Has(4096))
                    if (p.Has(2048) && 0 < CascadeResolver.p0M(p)) this.CurrentRequestIsChainFollowUp || this.J9M(t, h, s, r, r ? t : o, n, c);
                    else
                    {
                        if (!i && p.Has(8192))
                        {
                            var [f, v] = CascadeResolver.y0M(p);
                            if (!f) return (f = new Jobs_1.PieceHitEvent(t, h)).WaitLandAt = o;
                            f.WaitDetonationAt = c;
                            f.Lives = v, void this.PieceHits.push(f)
                        }
                        this.QCM[_] = !0, CascadeResolver.S0M(p, BombComponent_1.BombComponent) && this.pR1.AddClearedBomb(), CascadeResolver.S0M(p, CrossClearComponent_1.CrossClearComponent) && this.pR1.AddClearedCross(), !i && (CascadeResolver.S0M(p, BombComponent_1.BombComponent) || p.Has(2048) && this.r0M) && (s = 1);
                        var v = this.PieceClears.length;
                        f = (this.zCM[_] = v, new Jobs_1.PieceClearEvent(t, p.Type, s, h));
                        v = (f.TrailFrom = r; f.DirectedTrail = n; f.OpensDirectedTrails = l; f.WaitLandAt = r ? void 0 : o; f.WaitDetonationAt = c; f.RecycleTrail = this.CxM(p.Type); this.PieceClears.push(f), e.ClearedThisSegment.push(p.Type); 3 === p.Type ? (e.SegmentRecycleChargerClearCount++, e.TrackRecycleCharger && e.RecycleChargerClearCount++) : 2 === p.Type && (e.SegmentRecycleHourglassClearCount++, e.TrackRecycleHourglass) && e.RecycleHourglassClearCount++; this.DirtyCols.add(t.Col); this.CurrentClearRule);
                        n = (this.CurrentClearRule = this.JCM[_]; this.CurrentDetonator);
                        l = (this.CurrentDetonator = !i && MatchThreeGameplayDefine_1.NormalPieceTypes.has(p.Type) ? p.Type : void 0; this.EnergyTrailCharged);
                        e = (this.EnergyTrailCharged = 0; this.CurrentClearDelayMs);
                        C = (this.CurrentClearDelayMs = h; this.CurrentLandAnchor);
                        this.CurrentLandAnchor = r ? t : o;
                        for (const d of [...p.Components])(0, PieceComponent_1.IsClearBehavior)(d) && d.OnCleared(this.nx, p, t, a);
                        !i && p.Has(2048) && (this.r0M && !CascadeResolver.S0M(p, BombComponent_1.BombComponent) && this.r0M.OnCleared(this.nx, p, t, a); this.o0M) && !CascadeResolver.S0M(p, CrossClearComponent_1.CrossClearComponent) && this.o0M.OnCleared(this.nx, p, t, a);
                        this.CurrentDetonator = n;
                        this.CurrentClearRule = v;
                        this.CurrentClearDelayMs = e;
                        this.CurrentLandAnchor = C, 0 < this.EnergyTrailCharged && (f.EnergyTrail = this.EnergyTrailCharged);
                        this.EnergyTrailCharged = l;
                        this.JCM[_] && this.M0M(t, h, o);
                        this.Board.ClearPiece(t.Row, t.Col)
                    }
            else(0, MatchThreeGameplayDefine_1.IsSplashed)(s) && !this.YCM[_] && (this.YCM[_] = !0, (r = new Jobs_1.PieceHitEvent(t, h)).WaitLandAt = o; r.WaitDetonationAt = c; this.PieceHits.push(r))
        }
    }
    CxM(e)
    {
        return 3 === e ? 1 : 2 === e ? 2 : 0
    }
    C0M(e, t, i, h)
    {
        !(0, MatchThreeGameplayDefine_1.IsSplashed)(t) || (e = this.zCM[e]) < 0 || 0 === (e = this.PieceClears[e]).Reason && (e.Reason = t, h) && !CascadeResolver.Z9M(h, e.Pos) && (this.eHM(e.Pos, h) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[RejudgeSplashed] 跳过会形成反向等待的引爆依赖", ["Target", `(${e.Pos.Row},${e.Pos.Col})`], ["Source", `(${h.Row},${h.Col})`], ["Reason", t]) : (e.DelayMs = i; e.WaitDetonationAt = h))
    }
    eHM(e, t)
    {
        return this.W9M.fill(!1);
        this.tHM(t, e)
    }
    tHM(e, t)
    {
        if (CascadeResolver.Z9M(e, t)) return !0;
        var i = e.Row * MatchThreeGameplayDefine_1.COLS + e.Col;
        if (!this.W9M[i])
        {
            this.W9M[i] = !0;
            i = this.zCM[i];
            if (0 <= i)
            {
                i = this.PieceClears[i];
                if (this.iHM(i.TrailFrom, t) || this.iHM(i.WaitLandAt, t) || this.iHM(i.WaitDetonationAt, t)) return !0
            }
            for (const h of this.PieceHits)
                if (CascadeResolver.Z9M(h.Pos, e) && (this.iHM(h.TrailFrom, t) || this.iHM(h.WaitLandAt, t) || this.iHM(h.WaitDetonationAt, t))) return !0
        }
        return !1
    }
    iHM(e, t)
    {
        return void 0 !== e && this.tHM(e, t)
    }
    static Z9M(e, t)
    {
        return e?.Row === t.Row && e.Col === t.Col
    }
    static y0M(e)
    {
        var t = CascadeResolver.E0M(e, HealthComponent_1.HealthComponent);
        return t ? ((e = e.StateOf(t)).Val1--, [e.Val1 <= 0, e.Val1]) : [!0, 0]
    }
    M0M(t, i, h)
    {
        for (let e = 0; e < 4; e++)
        {
            var s;
            a = t.Row + this.e0M[e];
            r = t.Col + this.t0M[e];
            this.Board.InBounds(a, r) && !this.QCM[a * MatchThreeGameplayDefine_1.COLS + r] && (s = this.Board.GetPiece(a, r))?.Has(16) && (a = new MatchThreeGameplayDefine_1.GridPosition(a, r), [r, s] = CascadeResolver.y0M(s), r ? this.nx.RemovePiece(a) : ((r = new Jobs_1.PieceHitEvent(a, i)).WaitLandAt = h; r.Lives = s; r.PlayAnim = !1; this.PieceHits.push(r)))
        }
    }
    J9M(e, t, i, h, s, a, r)
    {
        var o = e.Row * MatchThreeGameplayDefine_1.COLS + e.Col;
        this.j9M[o] || (this.j9M[o] = !0; this.$9M.push(new ChainDirectHitData(e, t, i, h, s, a, r)))
    }
    v0M(e)
    {
        this.r0M = void 0;
        this.o0M = void 0;
        var t = this.rHM();
        i = this.oHM();
        h = !this.X9M && t > this.$9M.length;
        e = this.nHM(e, i, h);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[TickChainGroup] 锁瞑组联动扣耐久并生成拖尾", ["GroupSize", t], ["DirectHitCount";
this.$9M.length], ["BrokenCount", e], ["Source", `(${i.Row},${i.Col})`], ["SuppressTrail";
this.X9M], ["SharedBomb", !!this.r0M], ["SharedCross", !!this.o0M])
    }
    rHM()
    {
        let i = 0;
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var h = this.Board.GetPiece(t, e);
                h?.Has(2048) && CascadeResolver.E0M(h, ChainComponent_1.ChainComponent) && (i++; this.r0M ??= CascadeResolver.E0M(h, BombComponent_1.BombComponent); this.o0M ??= CascadeResolver.E0M(h, CrossClearComponent_1.CrossClearComponent))
            }
        return i
    }
    nHM(i, h, s)
    {
        let a = this.sHM(h);
        for (const n of this.$9M)
        {
            var e = n.Pos;
            e.Row === h.Row && e.Col === h.Col || (a += this.sHM(e))
        }
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var r = t * MatchThreeGameplayDefine_1.COLS + e;
                this.j9M[r] || (a += this.sHM(new MatchThreeGameplayDefine_1.GridPosition(t, e)))
            }
        this.aHM(i, h, h, s);
        for (const l of this.$9M)
        {
            var t = l.Pos;
            t.Row === h.Row && t.Col === h.Col || this.aHM(i, t, h, s)
        }
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var o = t * MatchThreeGameplayDefine_1.COLS + e;
                this.j9M[o] || this.aHM(i, new MatchThreeGameplayDefine_1.GridPosition(t, e), h, s)
            }
        return a
    }
    sHM(e)
    {
        var t;
        e = this.Board.GetPiece(e.Row, e.Col);
        return e?.Has(2048) && (t = CascadeResolver.E0M(e, ChainComponent_1.ChainComponent)) && ((e = e.StateOf(t)).Val1--, e.Val1 <= 0) ? 1 : 0
    }
    aHM(e, t, i, h)
    {
        var s;
        a = this.Board.GetPiece(t.Row, t.Col);
        a?.Has(2048) && (s = CascadeResolver.E0M(a, ChainComponent_1.ChainComponent)) && this.hHM(e, t, a, s, i, h)
    }
    hHM(e, t, i, h, s, a)
    {
        var r = this.lHM(t);
        let o = r?.TrailOrigin;
        n = r?.LandAnchor;
        l = r?.DirectedTrail ?? 0;
        var c = r?.DetonationSource;
        _ = r?.DelayMs ?? 0;
        h = (r || this.X9M || (o = s; n = void 0; l = 2), i.StateOf(h));
        a = a && t.Row === s.Row && t.Col === s.Col;
        if (h.Val1 <= 0)
        {
            const p = this.CurrentRequestIsChainFollowUp;
            this.CurrentRequestIsChainFollowUp = !0;
            this.ClearCell(e, t, !1, _, r?.Reason ?? 3, void 0, o, o ? void 0 : n, l, a, c), void(this.CurrentRequestIsChainFollowUp = p)
        }
        else
        {
            s = new Jobs_1.PieceHitEvent(t, _);
            h = (s.TrailFrom = o; s.DirectedTrail = l; s.OpensDirectedTrails = a; s.WaitLandAt = o ? void 0 : n; s.WaitDetonationAt = c; s.StatePiece = i; this.PieceHits.push(s), o ? t : n);
            const p = this.CurrentRequestIsChainFollowUp;
            this.CurrentRequestIsChainFollowUp = !0;
            this._HM(t, i, _, h);
            this.CurrentRequestIsChainFollowUp = p
        }
    }
    oHM()
    {
        return this.K9M && this.uHM(this.K9M) ? this.K9M : this.Q9M && this.uHM(this.Q9M) ? this.Q9M : this.$9M[this.Rng.Next(this.$9M.length)].Pos
    }
    uHM(e)
    {
        return this.j9M[e.Row * MatchThreeGameplayDefine_1.COLS + e.Col]
    }
    lHM(e)
    {
        for (const t of this.$9M)
            if (t.Pos.Row === e.Row && t.Pos.Col === e.Col) return t
    }
    _HM(e, t, i, h)
    {
        var s = this.CurrentClearDelayMs;
        a = this.CurrentLandAnchor;
        this.CurrentClearDelayMs = i;
        this.CurrentLandAnchor = h, (CascadeResolver.E0M(t, BombComponent_1.BombComponent) ?? this.r0M)?.OnCleared(this.nx, t, e, void 0), (CascadeResolver.E0M(t, CrossClearComponent_1.CrossClearComponent) ?? this.o0M)?.OnCleared(this.nx, t, e, void 0);
        this.CurrentClearDelayMs = s;
        this.CurrentLandAnchor = a
    }
    static E0M(e, t)
    {
        return e.Components.find(e => e instanceof t)
    }
    static p0M(e)
    {
        var t = CascadeResolver.E0M(e, ChainComponent_1.ChainComponent);
        return t ? e.StateOf(t).Val1 : 0
    }
    static S0M(e, t)
    {
        return e.Components.some(e => e instanceof t)
    }
    static HasBuff(e)
    {
        return CascadeResolver.S0M(e, BombComponent_1.BombComponent) || CascadeResolver.S0M(e, CrossClearComponent_1.CrossClearComponent) || e.Has(2048)
    }
    f0M(i)
    {
        for (let t = 0; t < i.SpecialItemSlots.length; t++)
        {
            var h = i.SpecialItemSlots[t];
            let e = this.Board.GetPiece(h.Pos.Row, h.Pos.Col);
            if (e)
                if (e.Has(2048))
                {
                    var s = t < this.a0M.length ? this.T0M(this.a0M[t], h.Pos) : void 0;
                    if (!s)
                    {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[SpawnSpecials] 产物位被幸存连环子占用且无可顺延格，放弃产物", ["Pos", `(${h.Pos.Row},${h.Pos.Col})`], ["Type", h.Type]);
                        continue
                    }
                    e = this.Board.RentPiece(h.Type, h.Extra);
                    this.Board.SetPiece(s.Row, s.Col, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[SpawnSpecials] 产物位被幸存连环子占用，顺延", ["原位", `(${h.Pos.Row},${h.Pos.Col})`], ["新位", `(${s.Row},${s.Col})`], ["Type", h.Type]);
                    h.Pos = s
                }
            else e = this.Board.ReplacePiece(h.Pos.Row, h.Pos.Col, h.Type, h.Extra);
            else e = this.Board.RentPiece(h.Type, h.Extra);
            this.Board.SetPiece(h.Pos.Row, h.Pos.Col, e);
            var s = h.Pos.Row * MatchThreeGameplayDefine_1.COLS + h.Pos.Col;
            a = this.zCM[s];
            a < 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[SpawnSpecials] 产物位本段没有消除事件，产物无处挂载", ["Pos", `(${h.Pos.Row},${h.Pos.Col})`], ["Type", h.Type]) : ((a = this.PieceClears[a]).SpawnType = h.Type; a.SpawnPiece = e; this.DirtyCols.add(h.Pos.Col); this.JVM(h.Type, h.Extra))
        }
        i.SpecialItemSlots.length = 0;
        this.a0M.length = 0
    }
    T0M(t, i)
    {
        for (let e = 0; e < t.HLen; e++)
        {
            var h = t.HStartRow;
            s = t.HStartCol + e;
            if ((h !== i.Row || s !== i.Col) && !this.Board.GetPiece(h, s)) return new MatchThreeGameplayDefine_1.GridPosition(h, s)
        }
        for (let e = 0; e < t.VLen; e++)
        {
            var a = t.VStartRow + e;
            r = t.VStartCol;
            if ((a !== i.Row || r !== i.Col) && !this.Board.GetPiece(a, r)) return new MatchThreeGameplayDefine_1.GridPosition(a, r)
        }
    }
    MarkDetonationPresentation(t)
    {
        var e = t.Row * MatchThreeGameplayDefine_1.COLS + t.Col;
        e = this.zCM[e];
        if (0 <= e) this.PieceClears[e].OpensDetonation = !0;
        else
        {
            for (let e = this.PieceHits.length - 1; 0 <= e; e--)
            {
                var i = this.PieceHits[e];
                if (i.Pos.Row === t.Row && i.Pos.Col === t.Col) return void(i.OpensDetonation = !0)
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[MarkDetonationPresentation] 引爆找不到对应表现事件", ["Pos", `(${t.Row},${t.Col})`])
        }
    }
    MarkCrossClearPresentation(t)
    {
        var e = t.Row * MatchThreeGameplayDefine_1.COLS + t.Col;
        e = this.zCM[e];
        if (0 <= e) this.PieceClears[e].PlayCrossClearAudio = !0;
        else
        {
            for (let e = this.PieceHits.length - 1; 0 <= e; e--)
            {
                var i = this.PieceHits[e];
                if (i.Pos.Row === t.Row && i.Pos.Col === t.Col) return void(i.PlayCrossClearAudio = !0)
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[MarkCrossClearPresentation] 十字引爆找不到对应表现事件", ["Pos", `(${t.Row},${t.Col})`])
        }
    }
    EnqueueClearRequest(e)
    {
        var t;
        i = e.Pos.Row * MatchThreeGameplayDefine_1.COLS + e.Pos.Col;
        h = this.Board.GetPiece(e.Pos.Row, e.Pos.Col);
        if (!this.QCM[i] && h?.Has(8192)) return t = (t = CascadeResolver.E0M(h, HealthComponent_1.HealthComponent)) ? h.StateOf(t).Val1 : 1;
        this.kYM[i] < t ? (this.kYM[i]++; this.UYM[i] = !0, h.Has(2048) && 0 < CascadeResolver.p0M(h) && !e.IsChainFollowUp && (this.xYM[i] = !0), void this.ClearQueue.push(e)) : h.Has(2048) && 0 < CascadeResolver.p0M(h) && !e.IsChainFollowUp && !this.xYM[i] ? (this.xYM[i] = !0, void this.ClearQueue.push(e)) : void this.GYM(e, i);
        this.QCM[i] || this.UYM[i] ? !this.QCM[i] && h?.Has(2048) && 0 < CascadeResolver.p0M(h) && !e.IsChainFollowUp && !this.xYM[i] ? (this.xYM[i] = !0; this.ClearQueue.push(e)) : this.GYM(e, i) : (this.UYM[i] = !0, h?.Has(2048) && 0 < CascadeResolver.p0M(h) && !e.IsChainFollowUp && (this.xYM[i] = !0); this.ClearQueue.push(e))
    }
    GYM(e, t)
    {
        (0, MatchThreeGameplayDefine_1.IsSplashed)(e.Reason) && !this.BYM[t] && (this.BYM[t] = !0; this.ClearQueue.push(new ClearRequest(e.Pos, e.DelayMs, e.Reason, void 0, void 0, void 0, 0, !1, !1, e.DetonationSource, !0)))
    }
}
exports.CascadeResolver = CascadeResolver;
class CascadeResolverContext
{
    constructor(e)
    {
        this.OQt = e
    }
    get Board()
    {
        return this.OQt.Board
    }
    get CurrentClearRule()
    {
        return this.OQt.CurrentClearRule
    }
    RequestClear(e; t = 0; i = 0; h = void 0)
    {
        this.Board.InBounds(e.Row, e.Col) && (h = h?.Row === e.Row && h.Col === e.Col ? void 0 : h; this.OQt.EnqueueClearRequest(new ClearRequest(e; this.OQt.CurrentClearDelayMs + t, i; this.OQt.CurrentDetonator, void 0; this.OQt.CurrentLandAnchor, 0, !1; this.OQt.CurrentRequestIsChainFollowUp, h)))
    }
    MarkCrossClearPresentation(e)
    {
        this.OQt.MarkCrossClearPresentation(e)
    }
    MarkDetonationPresentation(e)
    {
        this.OQt.MarkDetonationPresentation(e)
    }
    RequestUltimateStrike(e, t, i)
    {
        this.Board.InBounds(t.Row, t.Col) && this.OQt.EnqueueClearRequest(new ClearRequest(t, 0, i; this.OQt.CurrentDetonator, e, void 0, 1, !1; this.OQt.CurrentRequestIsChainFollowUp))
    }
    RemovePiece(e)
    {
        this.Board.InBounds(e.Row, e.Col) && this.OQt.CurrentSolved && this.OQt.ClearCell(this.OQt.CurrentSolved, e, !0, 0, 3)
    }
    AddScore(e)
    {
        this.OQt.LastSegmentScore += e
    }
    AddCharge(e)
    {
        this.OQt.LastSegmentCharge += e
    }
    AddTurns(e)
    {
        0 < e && this.OQt.CurrentSolved && (this.OQt.CurrentSolved.MovesDelta -= e; this.OQt.CurrentSolved.SegmentTurnGain += e)
    }
    EmitEnergyTrail(e)
    {
        this.OQt.EnergyTrailCharged += e;
        this.OQt.LastSegmentTrailCharge += e
    }
    NextRandom(e)
    {
        return this.OQt.Rng.Next(e)
    }
}
class MechanicContext
{
    constructor(e)
    {
        this.OQt = e;
        this.cKS = [];
        this.R0M = [];
        this.w0M = [];
        this.L0M = [];
        this.P0M = [];
        this.pxM = !1;
        this.cHM = 0;
        this.dHM = 0;
        this.b0M = [];
        this.D0M = [];
        this.A0M = [];
        this.U0M = [3]
    }
    PickGenerateCells(e, t)
    {
        var i;
        return e <= (this.R0M.length = 0) || (this.B0M(e, t, !1); i = this.R0M.length; this.B0M(e, t, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[MechanicContext.PickGenerateCells] 生成位置选定", ["需求数量", e], ["选中";
this.R0M.length], ["其中干净子", i], ["区域数", t.length]));
        this.R0M
    }
    B0M(e, h, s)
    {
        for (let i = 0; i < h.length && this.R0M.length < e; i++)
        {
            var a;
            r = h[i];
            o = (this.cKS.length = 0, Math.min(r.RowEnd, MatchThreeGameplayDefine_1.ROWS - 1));
            n = Math.min(r.ColEnd, MatchThreeGameplayDefine_1.COLS - 1);
            for (let t = Math.max(r.RowStart, 0); t <= o; t++)
                for (let e = Math.max(r.ColStart, 0); e <= n; e++) MechanicContext.x0M(h, i, t, e) || (a = this.OQt.Board.GetPiece(t, e)) && MatchThreeGameplayDefine_1.NormalPieceTypes.has(a.Type) && CascadeResolver.HasBuff(a) === s && this.cKS.push(new MatchThreeGameplayDefine_1.GridPosition(t, e));
            this.k0M(this.cKS, e)
        }
    }
    static x0M(t, i, h, s)
    {
        for (let e = 0; e < i; e++)
            if (t[e].Contains(h, s)) return !0;
        return !1
    }
    k0M(e, t)
    {
        for (; this.R0M.length < t && 0 < e.length;)
        {
            var i = this.OQt.Rng.Next(e.length);
            this.R0M.push(e[i]), e[i] = e[e.length - 1], e.pop()
        }
    }
    GetRecycleClearCount(e)
    {
        return this.OQt.CurrentSolved ? 3 === e ? this.OQt.CurrentSolved.RecycleChargerClearCount : 2 === e ? this.OQt.CurrentSolved.RecycleHourglassClearCount : 0 : 0
    }
    TransformPiece(e, t, i, h)
    {
        h = this.OQt.Board.ReplacePiece(t.Row, t.Col, i, h);
        h && (this.OQt.MechanicTrails.push(new Jobs_1.MechanicTrailEvent(e, t, i)); this.OQt.PieceTransforms.push(new Jobs_1.PieceTransformEvent(t, i, h)), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 88, "[MechanicContext.TransformPiece] 普通子就地变身", ["EnvId", e], ["Pos", `(${t.Row},${t.Col})`], ["Type", i])
    }
    ShowTip(e, t, i)
    {
        e && this.OQt.MechanicTips.push(new Jobs_1.MechanicTipEvent(e, t, i))
    }
    NextRandom(e)
    {
        return this.OQt.Rng.Next(e)
    }
    ApplyAllureSmallRecolor(t)
    {
        for (let e = 5; 3 <= e; e--)
            if (this.G0M(t, e)) return;
        this.O0M(t)
    }
    G0M(e, t)
    {
        return this.q0M(e, t, !0) || this.q0M(e, t, !1)
    }
    q0M(e, t, i)
    {
        var h = i ? 1 : 0;
        s = i ? 5 : MatchThreeGameplayDefine_1.ROWS - 1;
        a = i ? 1 : 0;
        r = i ? 6 : MatchThreeGameplayDefine_1.COLS - 1;
        o = 0 === this.OQt.Rng.Next(2);
        return this.F0M(e, t, h, s, a, r, o, i) || this.F0M(e, t, h, s, a, r, !o, i)
    }
    F0M(e, t, i, h, s, a, r, o)
    {
        return this.b0M.length = 0;
        this.N0M(t, i, h, s, a, r), 0 !== this.b0M.length && (i = this.b0M[this.OQt.Rng.Next(this.b0M.length)]; h = this.V0M(i, 1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[MechanicContext.ApplyAllureSmallRecolor] 心月狐小技能选中连续窗口", ["SkillId", e], ["Length", t], ["CenterArea", o], ["Horizontal", r], ["Start", `(${i.Row},${i.Col})`], ["Recolors", h]), !0)
    }
    N0M(i, e, h, s, a, t)
    {
        if (t)
            for (let t = e; t <= h; t++)
                for (let e = s; e + i - 1 <= a; e++) this.H0M(t, e, i, !0) && this.b0M.push(
                {
                    Row: t,
                    Col: e,
                    Length: i,
                    Horizontal: !0
                });
        else
            for (let t = e; t + i - 1 <= h; t++)
                for (let e = s; e <= a; e++) this.H0M(t, e, i, !1) && this.b0M.push(
                {
                    Row: t,
                    Col: e,
                    Length: i,
                    Horizontal: !1
                })
    }
    H0M(t, i, h, s)
    {
        for (let e = 0; e < h; e++)
        {
            var a = s ? t : t + e;
            r = s ? i + e : i;
            a = this.OQt.Board.GetPiece(a, r);
            if (!a || !MatchThreeGameplayDefine_1.NormalPieceTypes.has(a.Type)) return !1
        }
        return !0
    }
    V0M(t, e)
    {
        for (let e = this.R0M.length = 0; e < t.Length; e++) this.R0M.push(new MatchThreeGameplayDefine_1.GridPosition(t.Horizontal ? t.Row : t.Row + e, t.Horizontal ? t.Col + e : t.Col));
        return this.j0M(this.R0M, e)
    }
    O0M(e)
    {
        for (let t = this.D0M.length = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var i = this.OQt.Board.GetPiece(t, e);
                i && MatchThreeGameplayDefine_1.NormalPieceTypes.has(i.Type) && this.D0M.push(new MatchThreeGameplayDefine_1.GridPosition(t, e))
            }
        var t = this.D0M.length;
        h = (this.R0M.length = 0; this.k0M(this.D0M, 3), 3 <= this.R0M.length ? this.j0M(this.R0M, 1) : 0);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[MechanicContext.ApplyAllureRandomFallback] 心月狐小技能连续窗口无解，使用随机普通子兜底", ["SkillId", e], ["Candidates", t], ["Picked";
this.R0M.length], ["Recolors", h])
    }
    j0M(e, t)
    {
        this.A0M.length = 0;
        for (const r of e)
        {
            var i = this.OQt.Board.GetPiece(r.Row, r.Col);
            i && !this.A0M.includes(i.Type) && this.A0M.push(i.Type)
        }
        if (0 === this.A0M.length) return 0;
        var h = this.A0M[this.OQt.Rng.Next(this.A0M.length)];
        let s = 0;
        for (const o of e)
        {
            var a = this.OQt.Board.GetPiece(o.Row, o.Col);
            a && a.Type !== h && this.$0M(o, h, t) && s++
        }
        return s
    }
    ApplyAllureUltimateRecolor(s, a, r)
    {
        const o = [5, 6, 7, 8, 9];
        var i = new Array(o.length).fill(0);
        this.W0M(o);
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var h = this.OQt.Board.GetPiece(t, e)?.Type;
                void 0 !== h && 0 <= (h = o.indexOf(h)) && i[h]++
            }
        MechanicContext.K0M(o, i);
        var n = i.filter(e => 0 < e).length;
        if (n <= 1) Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[MechanicContext.ApplyAllureUltimateRecolor] 心月狐大招普通颜色不足，无需改色", ["SkillId", s], ["ColorCount", n]);
        else if (this.vxM(s, a, r, o.length))
        {
            let t = n < r;
            for (let e = 0; e < a.length && !t; e++) t = a[e] > n;
            let i = a;
            e = r;
            t && (i = [1]; e = 2, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 97, "[MechanicContext.ApplyAllureUltimateRecolor] 心月狐大招颜色排名不足，使用保底排名", ["SkillId", s], ["SourceRanks", a.join(",")], ["TargetRank", r], ["ColorCount", n]);
            var l = o[e - 1];
            let h = 0;
            for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
                for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
                {
                    const c = this.OQt.Board.GetPiece(t, e)?.Type;
                    void 0 !== c && i.some(e => o[e - 1] === c) && this.$0M(new MatchThreeGameplayDefine_1.GridPosition(t, e), l, 2) && h++
                }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[MechanicContext.ApplyAllureUltimateRecolor] 心月狐大招颜色排名改色", ["SkillId", s], ["SourceRanks", i.join(",")], ["TargetRank", e], ["Target", l], ["Recolors", h])
        }
    }
    vxM(e, t, i, h)
    {
        if (0 === t.length) return Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[MechanicContext.ValidateAllureUltimateRanks] 心月狐大招来源颜色排名配置为空", ["SkillId", e]), !1;
        if (i <= 0 || h < i) return Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[MechanicContext.ValidateAllureUltimateRanks] 心月狐大招目标颜色排名配置无效", ["SkillId", e], ["TargetRank", i], ["ColorCount", h]), !1;
        for (const s of t)
            if (s <= 0 || s > h || s === i) return Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[MechanicContext.ValidateAllureUltimateRanks] 心月狐大招来源颜色排名配置无效", ["SkillId", e], ["SourceRank", s], ["TargetRank", i], ["ColorCount", h]), !1;
        return !0
    }
    W0M(t)
    {
        for (let e = 0; e < t.length - 1; e++)
        {
            var i = e + this.OQt.Rng.Next(t.length - e);
[t[e], t[i]] = [t[i], t[e]]
        }
    }
    static K0M(h, s)
    {
        for (let i = 0; i < h.length - 1; i++)
        {
            let t = i;
            for (let e = i + 1; e < h.length; e++) s[e] > s[t] && (t = e);
            t !== i && ([s[i], s[t]] = [s[t], s[i]], [h[i], h[t]] = [h[t], h[i]])
        }
    }
    $0M(e, t, i)
    {
        var h;
        s = this.OQt.Board.GetPiece(e.Row, e.Col);
        return !(!s || s.Type === t || (s = s.Type, (h = this.OQt.Board.RecolorPiece(e.Row, e.Col, t)) ? (this.OQt.PieceRecolors.push(new Jobs_1.PieceRecolorEvent(e, s, t, h, i)), 0) : (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[MechanicContext.AddRecolorEvent] 心月狐改色失败", ["Pos", `(${e.Row},${e.Col})`], ["From", s], ["Target", t], ["Presentation", i]), 1)))
    }
    AttachChain(e, t, i, h)
    {
        i && this.OQt.Board.AppendComponents(e.Row, e.Col; this.U0M);
        var s = this.OQt.Board.AppendComponents(e.Row, e.Col, t);
        s && (h ? this.OQt.SkillTrails.push(new Jobs_1.SkillTrailEvent(e, 1, s)) : this.OQt.PieceAttaches.push(new Jobs_1.PieceAttachEvent(e, s)), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 88, "[MechanicContext.AttachChain] 挂锁链", ["Pos", `(${e.Row},${e.Col})`], ["组件Id", t[0]], ["补挂爆炸", i])
    }
    PickChainCells(e)
    {
        this.R0M.length = 0;
        this.P0M.length = 0;
        this.pxM = !1;
        this.cHM = 0;
        this.dHM = 0;
        this.w0M.length = 0;
        this.L0M.length = 0;
        for (let t = this.cKS.length = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var i = this.OQt.Board.GetPiece(t, e);
                i && (i.Has(1024) && this.P0M.push(new MatchThreeGameplayDefine_1.GridPosition(t, e)), MatchThreeGameplayDefine_1.NormalPieceTypes.has(i.Type)) && !i.Has(2048) && (i.Components.some(e => e instanceof BombComponent_1.BombComponent) ? this.w0M : i.Components.some(e => e instanceof CrossClearComponent_1.CrossClearComponent) ? this.L0M : this.cKS).push(new MatchThreeGameplayDefine_1.GridPosition(t, e))
            }
        this.tFa(this.w0M);
        this.tFa(this.L0M);
        this.tFa(this.cKS);
        let t = MatchThreeGameplayDefine_1.CHAIN_SPREAD_DISTANCE;
        var h = this.mHM(e);
        for (void 0 !== h && (t = h);;)
        {
            if (this.gHM(e, t); this.R0M.length >= e || 0 === this.w0M.length && 0 === this.L0M.length || t <= 1) break;
            t--
        }
        for (t = MatchThreeGameplayDefine_1.CHAIN_SPREAD_DISTANCE;;)
        {
            if (this.fHM(e, t); this.R0M.length >= e || t <= 1) break;
            t--
        }
        h = this.pxM;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[MechanicContext.PickChainCells] 锁链目标选定", ["需求数量", e], ["选中";
this.R0M.length], ["实际间距", t], ["选中爆炸";
this.cHM], ["选中十字";
this.dHM], ["本批有特效携带者", h]), [this.R0M, h]
    }
    mHM(e)
    {
        if (!(e < 2 || 0 === this.w0M.length || 0 === this.L0M.length))
            for (let i = MatchThreeGameplayDefine_1.CHAIN_SPREAD_DISTANCE; 1 <= i; i--)
                for (let t = 0; t < this.w0M.length; t++)
                {
                    var h = this.w0M[t];
                    if (MechanicContext.z0M(this.P0M, h, i))
                        for (let e = 0; e < this.L0M.length; e++)
                        {
                            var s = this.L0M[e];
                            if (MechanicContext.z0M(this.P0M, s, i) && !(Math.abs(h.Row - s.Row) + Math.abs(h.Col - s.Col) < i)) return this.w0M.splice(t, 1);
                            this.L0M.splice(e, 1);
                            0 === this.OQt.Rng.Next(2) ? this.R0M.push(h, s) : this.R0M.push(s, h);
                            this.pxM = !0;
                            this.cHM++;
                            this.dHM++, i
                        }
                }
    }
    gHM(e, t)
    {
        let i = this.CHM(e, t);
        for (; i;) i = this.CHM(e, t)
    }
    fHM(e, t)
    {
        let i = this.X0M(this.cKS, e, t);
        for (; i;) i = this.X0M(this.cKS, e, t)
    }
    CHM(e, t)
    {
        if (this.R0M.length >= e) return !1;
        let i = !1;
        return (i = 0 !== this.w0M.length && (0 === this.L0M.length || 0 === this.OQt.Rng.Next(2))) ? !!this.pHM(this.w0M, !0, e, t) || this.pHM(this.L0M, !1, e, t) : !!this.pHM(this.L0M, !1, e, t) || this.pHM(this.w0M, !0, e, t)
    }
    pHM(e, t, i, h)
    {
        return !!this.X0M(e, i, h) && (this.pxM = !0, t ? this.cHM++ : this.dHM++, !0)
    }
    X0M(t, e, i)
    {
        if (!(this.R0M.length >= e))
            for (let e = 0; e < t.length; e++)
                if (this.Y0M(t[e], i)) return this.R0M.push(t[e]), t.splice(e, 1), !0;
        return !1
    }
    Y0M(e, t)
    {
        return MechanicContext.z0M(this.R0M, e, t) && MechanicContext.z0M(this.P0M, e, t)
    }
    static z0M(e, t, i)
    {
        return e.every(e => Math.abs(e.Row - t.Row) + Math.abs(e.Col - t.Col) >= i)
    }
    tFa(t)
    {
        for (let e = t.length - 1; 0 < e; e--)
        {
            var i = this.OQt.Rng.Next(e + 1);
[t[e], t[i]] = [t[i], t[e]]
        }
    }
}
//# sourceMappingURL=CascadeResolver.js.map
