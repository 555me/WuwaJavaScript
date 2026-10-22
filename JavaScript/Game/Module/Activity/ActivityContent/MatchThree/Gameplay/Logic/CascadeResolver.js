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
        this.ZiM = t;
        this.VrM = i;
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
        this.HrM = [new Jobs_1.SegmentJobs, new Jobs_1.SegmentJobs];
        this.jrM = 0;
        this.ClearQueue = [];
        this.dqM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.mqM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.gqM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.fqM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(0);
        this.$rM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.WrM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.KrM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.GAM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.OAM = [];
        this.qAM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.QrM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(-1);
        this.XrM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(void 0);
        this.YrM = void 0;
        this.zrM = [-1, 1, 0, 0];
        this.JrM = [0, 0, -1, 1];
        this.ZrM = new Map;
        this.eoM = void 0;
        this.toM = void 0;
        this.ioM = !1;
        this.FAM = void 0;
        this.NAM = void 0;
        this.VAM = !1;
        this.ooM = [];
        this.nx = new CascadeResolverContext(this);
        this.noM = new MechanicContext(this)
    }
    soM(e; t = void 0; i = void 0; h = !1)
    {
        this.ClearQueue.length = 0;
        this.dqM.fill(!1);
        this.mqM.fill(!1);
        this.gqM.fill(!1);
        this.fqM.fill(0);
        this.$rM.fill(!1);
        this.WrM.fill(!1);
        this.KrM.fill(!1);
        this.GAM.fill(!1);
        this.QrM.fill(-1);
        this.XrM.fill(void 0);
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
        this.eoM = void 0;
        this.toM = void 0;
        this.ioM = !1;
        this.OAM.length = 0;
        this.FAM = t;
        this.NAM = i;
        this.VAM = h;
        this.CurrentRequestIsChainFollowUp = !1;
        e.SpecialItemSlots.length = 0;
        this.ooM.length = 0, e.BeginSegment();
        this.CurrentSolved = e;
        this.LastSegmentScore = 0;
        this.LastSegmentCharge = 0;
        this.LastSegmentTrailCharge = 0
    }
    ResolveOneSegment(e; t = void 0; i = void 0)
    {
        if (0 !== e.Sequences.length) return this.soM(e, t, i);
        this.aoM(e), (t = this.hoM(e)) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ResolveOneSegment] 序列均未命中消除规则，丢弃", ["InputSeq", e.Sequences.length]); e.Sequences.length = 0), t
    }
    aoM(e)
    {
        for (const s of e.Sequences)
        {
            var t, i;
            h = this.loM(s);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[EnqueueSequences] 处理序列", ["Center", `(${s.CenterRow},${s.CenterCol})`], ["Type", s.Type], ["Shape", s.Shape], ["Cells", s.CellCount], ["命中规则", !!h], ["SpawnType", h?.SpawnType ?? -1]), h && (-1 !== h.SpawnType && (i = (t = new MatchThreeGameplayDefine_1.GridPosition(s.CenterRow, s.CenterCol)).Row * MatchThreeGameplayDefine_1.COLS + t.Col; this.WrM[i] ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[EnqueueSequences] 产物中心已被占用，本序列不产物", ["Center", `(${t.Row},${t.Col})`], ["Shape", s.Shape]) : (this.WrM[i] = !0, e.SpecialItemSlots.push(0 === h.SpawnType ? new Jobs_1.SpawnSlot(t, s.Type, h.SpawnExtraComponents) : new Jobs_1.SpawnSlot(t, h.SpawnType, void 0)); this.ooM.push(s))); this.YrM = h, s.ForEachCell((e, t) =>
            {
                this.EnqueueClearRequest(new ClearRequest(new MatchThreeGameplayDefine_1.GridPosition(e, t), 0, 0));
                e = e * MatchThreeGameplayDefine_1.COLS + t;
                this.XrM[e] ??= this.YrM
            }))
        }
    }
    SDM(e, t)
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
    loM(t)
    {
        var e = this.Board.GetPiece(t.CenterRow, t.CenterCol);
        if (e)
        {
            e = this._oM(e);
            if (e && 0 !== e.length)
            {
                const i = 0 < t.HLen && 0 < t.VLen ? 0 : 0 < t.HLen ? 1 : 2;
                return e.find(e => e.Shape === t.Shape && (0 === e.MatchDir || e.MatchDir === i))
            }
        }
    }
    _oM(e)
    {
        var t;
        if (e.Has(128)) return this.ZrM.get(e.Type) || ((t = CascadeResolver.uoM(e.Type)) ? (this.ZrM.set(e.Type, t), t) : void 0)
    }
    static uoM(e)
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
            this.soM(e);
            for (const h of i) h.OnRound(t; this.noM);
            if (0 !== this.PieceTransforms.length || 0 !== this.MechanicTips.length) return i = this.coM();
            e.Sequences.length = 0;
            this.ZiM.DetectAll(this.Board, e.Sequences), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ResolveMechanics] 机制段打包完成", ["Transforms";
this.PieceTransforms.length], ["NextSeq", e.Sequences.length]), i
        }
    }
    ResolveSkill(e, t, i)
    {
        this.soM(e);
        this.SkillTips.push(new Jobs_1.SkillTipEvent(t.Icon, t.Name, i, t.CastEffect)), t.Release(this.noM);
        i = this.hoM(e) ?? this.coM();
        return (0 < this.PieceTransforms.length || 0 < this.PieceRecolors.length) && (e.Sequences.length = 0; this.ZiM.DetectAll(this.Board, e.Sequences)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ResolveSkill] 技能段打包完成", ["SkillId", t.Id], ["Cleared";
this.PieceClears.length], ["Transforms";
this.PieceTransforms.length], ["Recolors";
this.PieceRecolors.length], ["NextSeq", e.Sequences.length]), i
    }
    ResolveLandedBottom(e, t)
    {
        if (0 !== t.length)
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[ResolveLandedBottom] 落底行为派发", ["LandedCols", t.length]);
            this.soM(e);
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
            return this.hoM(e)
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
            this.HAM(e, c, n, o, l, h, s);
            (a.Has(256) || r.Has(256)) && (i = (t = a.Has(256) ? a : r) === a ? r : a, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 88, "[ResolveSwap] 交换对象不被特效行为认可，不派发（回落普通路径）", ["Self", t.Type], ["Other", i.Type])
        }
    }
    ResolveMatchedSwapEffect(e, t, i, h, s, a, r)
    {
        var o = 1 === t.Type && 1 === h.Type;
        return this.soM(e, a, r, o);
        this.aoM(e);
        this.jAM(t, i, h, s);
        this.hoM(e)
    }
    HAM(e, t, i, h, s, a, r)
    {
        var o = 1 === t.Type && 1 === h.Type;
        return this.soM(e, a, r, o);
        this.jAM(t, i, h, s);
        this.hoM(e)
    }
    jAM(e, t, i, h)
    {
        for (const s of [...e.Components])(0, PieceComponent_1.IsSwapEffectBehavior)(s) && s.CanSwapWith(i) && s.OnSwapped(this.nx, e, t, i, h)
    }
    hoM(e)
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
                h.IsRejudgeOnly ? this.moM(s, h.Reason, h.DelayMs, h.DetonationSource) : (0 < this.fqM[s] && this.fqM[s]--; s = this.CurrentRequestIsChainFollowUp; this.CurrentRequestIsChainFollowUp = h.IsChainFollowUp; this.ClearCell(e, h.Pos, !1, h.DelayMs, h.Reason, h.Source, h.TrailOrigin, h.LandAnchor, h.DirectedTrail, h.OpensDirectedTrails, h.DetonationSource); this.CurrentRequestIsChainFollowUp = s)
            }
            if (this.ioM || 0 === this.OAM.length) break;
            this.ioM = !0;
            this.foM(e)
        }
        if (0 !== this.PieceClears.length || 0 !== this.PieceHits.length)
        {
            if (0 === this.PieceClears.length) return e.SegmentScore = this.LastSegmentScore;
            e.SegmentCharge = this.LastSegmentCharge;
            e.SegmentTrailCharge = this.LastSegmentTrailCharge;
            a = this.coM();
            e.Sequences.length = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[DrainAndPack] 锁瞑联动仅产生受击表现", ["HitCount";
this.PieceHits.length]), a;
            e.SegmentScore = this.LastSegmentScore;
            e.SegmentCharge = this.LastSegmentCharge;
            e.SegmentTrailCharge = this.LastSegmentTrailCharge, 0 < this.LastSegmentScore && this.ScorePops.push(new Jobs_1.ScorePopEvent(this.LastSegmentScore));
            this.doM(e);
            var a = this.VrM.RefillDirtyColumns(this.Board; this.DirtyCols; this.PieceMoves; this.LandedCols);
            r = ((0 < e.SegmentRecycleChargerClearCount || 0 < e.SegmentRecycleHourglassClearCount) && this.RecycleTrailSettles.push(new Jobs_1.RecycleTrailSettleEvent(e.SegmentRecycleChargerClearCount, e.SegmentRecycleHourglassClearCount, e.SegmentTurnGain)); this.coM());
            return e.Sequences.length = 0;
            this.ZiM.DetectInto(this.Board, 0, a; this.DirtyCols, e.Sequences), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[DrainAndPack] 消除段打包完成", ["Cleared";
this.PieceClears.length], ["Moves";
this.PieceMoves.length], ["Score";
this.LastSegmentScore], ["Charge";
this.LastSegmentCharge], ["LandedCols";
this.LandedCols.length], ["NextSeq", e.Sequences.length]), r
        }
    }
    coM()
    {
        var e = this.HrM[this.jrM];
        return this.jrM ^= 1;
        e.Jobs.length = 0, Jobs_1.SegmentJobs.Pack(this.MechanicTips, e.MechanicTips, e.Jobs), Jobs_1.SegmentJobs.Pack(this.SkillTips, e.SkillTips, e.Jobs), Jobs_1.SegmentJobs.Pack(this.SkillTrails, e.SkillTrails, e.Jobs), Jobs_1.SegmentJobs.Pack(this.MechanicTrails, e.MechanicTrails, e.Jobs), Jobs_1.SegmentJobs.Pack(this.RecycleTrailSettles, e.RecycleTrailSettles, e.Jobs), Jobs_1.SegmentJobs.Pack(this.ScorePops, e.ScorePops, e.Jobs), Jobs_1.SegmentJobs.Pack(this.PieceTransforms, e.Transforms, e.Jobs), Jobs_1.SegmentJobs.Pack(this.PieceAttaches, e.Attaches, e.Jobs), Jobs_1.SegmentJobs.Pack(this.PieceRecolors, e.Recolors, e.Jobs), e.PackBoard(this.PieceClears; this.PieceHits; this.PieceMoves), e.Jobs
    }
    ClearCell(e, t, i; h = 0; s = 0; a = void 0; r = void 0; o = void 0; n = 0; l = !1; c = void 0)
    {
        var _ = t.Row * MatchThreeGameplayDefine_1.COLS + t.Col;
        if (this.$rM[_]) this.moM(_, s, h, c);
        else
        {
            var p = this.Board.GetPiece(t.Row, t.Col);
            if (p)
                if (i || p.Has(4096))
                    if (p.Has(2048) && 0 < CascadeResolver.goM(p)) this.CurrentRequestIsChainFollowUp || this.$AM(t, h, s, r, r ? t : o, n, c);
                    else
                    {
                        if (!i && p.Has(8192))
                        {
                            var [f, v] = CascadeResolver.CoM(p);
                            if (!f) return (f = new Jobs_1.PieceHitEvent(t, h)).WaitLandAt = o;
                            f.WaitDetonationAt = c;
                            f.Lives = v, void this.PieceHits.push(f)
                        }
                        this.$rM[_] = !0, CascadeResolver.poM(p, BombComponent_1.BombComponent) && this.pR1.AddClearedBomb(), CascadeResolver.poM(p, CrossClearComponent_1.CrossClearComponent) && this.pR1.AddClearedCross(), !i && (CascadeResolver.poM(p, BombComponent_1.BombComponent) || p.Has(2048) && this.eoM) && (s = 1);
                        var v = this.PieceClears.length;
                        f = (this.QrM[_] = v, new Jobs_1.PieceClearEvent(t, p.Type, s, h));
                        v = (f.TrailFrom = r; f.DirectedTrail = n; f.OpensDirectedTrails = l; f.WaitLandAt = r ? void 0 : o; f.WaitDetonationAt = c; f.RecycleTrail = this.dyM(p.Type); this.PieceClears.push(f), e.ClearedThisSegment.push(p.Type); 3 === p.Type ? (e.SegmentRecycleChargerClearCount++, e.TrackRecycleCharger && e.RecycleChargerClearCount++) : 2 === p.Type && (e.SegmentRecycleHourglassClearCount++, e.TrackRecycleHourglass) && e.RecycleHourglassClearCount++; this.DirtyCols.add(t.Col); this.CurrentClearRule);
                        n = (this.CurrentClearRule = this.XrM[_]; this.CurrentDetonator);
                        l = (this.CurrentDetonator = !i && MatchThreeGameplayDefine_1.NormalPieceTypes.has(p.Type) ? p.Type : void 0; this.EnergyTrailCharged);
                        e = (this.EnergyTrailCharged = 0; this.CurrentClearDelayMs);
                        C = (this.CurrentClearDelayMs = h; this.CurrentLandAnchor);
                        this.CurrentLandAnchor = r ? t : o;
                        for (const d of [...p.Components])(0, PieceComponent_1.IsClearBehavior)(d) && d.OnCleared(this.nx, p, t, a);
                        !i && p.Has(2048) && (this.eoM && !CascadeResolver.poM(p, BombComponent_1.BombComponent) && this.eoM.OnCleared(this.nx, p, t, a); this.toM) && !CascadeResolver.poM(p, CrossClearComponent_1.CrossClearComponent) && this.toM.OnCleared(this.nx, p, t, a);
                        this.CurrentDetonator = n;
                        this.CurrentClearRule = v;
                        this.CurrentClearDelayMs = e;
                        this.CurrentLandAnchor = C, 0 < this.EnergyTrailCharged && (f.EnergyTrail = this.EnergyTrailCharged);
                        this.EnergyTrailCharged = l;
                        this.XrM[_] && this.voM(t, h, o);
                        this.Board.ClearPiece(t.Row, t.Col)
                    }
            else(0, MatchThreeGameplayDefine_1.IsSplashed)(s) && !this.KrM[_] && (this.KrM[_] = !0, (r = new Jobs_1.PieceHitEvent(t, h)).WaitLandAt = o; r.WaitDetonationAt = c; this.PieceHits.push(r))
        }
    }
    dyM(e)
    {
        return 3 === e ? 1 : 2 === e ? 2 : 0
    }
    moM(e, t, i, h)
    {
        !(0, MatchThreeGameplayDefine_1.IsSplashed)(t) || (e = this.QrM[e]) < 0 || 0 === (e = this.PieceClears[e]).Reason && (e.Reason = t, h) && !CascadeResolver.WAM(h, e.Pos) && (this.KAM(e.Pos, h) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[RejudgeSplashed] 跳过会形成反向等待的引爆依赖", ["Target", `(${e.Pos.Row},${e.Pos.Col})`], ["Source", `(${h.Row},${h.Col})`], ["Reason", t]) : (e.DelayMs = i; e.WaitDetonationAt = h))
    }
    KAM(e, t)
    {
        return this.qAM.fill(!1);
        this.QAM(t, e)
    }
    QAM(e, t)
    {
        if (CascadeResolver.WAM(e, t)) return !0;
        var i = e.Row * MatchThreeGameplayDefine_1.COLS + e.Col;
        if (!this.qAM[i])
        {
            this.qAM[i] = !0;
            i = this.QrM[i];
            if (0 <= i)
            {
                i = this.PieceClears[i];
                if (this.XAM(i.TrailFrom, t) || this.XAM(i.WaitLandAt, t) || this.XAM(i.WaitDetonationAt, t)) return !0
            }
            for (const h of this.PieceHits)
                if (CascadeResolver.WAM(h.Pos, e) && (this.XAM(h.TrailFrom, t) || this.XAM(h.WaitLandAt, t) || this.XAM(h.WaitDetonationAt, t))) return !0
        }
        return !1
    }
    XAM(e, t)
    {
        return void 0 !== e && this.QAM(e, t)
    }
    static WAM(e, t)
    {
        return e?.Row === t.Row && e.Col === t.Col
    }
    static CoM(e)
    {
        var t = CascadeResolver.yoM(e, HealthComponent_1.HealthComponent);
        return t ? ((e = e.StateOf(t)).Val1--, [e.Val1 <= 0, e.Val1]) : [!0, 0]
    }
    voM(t, i, h)
    {
        for (let e = 0; e < 4; e++)
        {
            var s;
            a = t.Row + this.zrM[e];
            r = t.Col + this.JrM[e];
            this.Board.InBounds(a, r) && !this.$rM[a * MatchThreeGameplayDefine_1.COLS + r] && (s = this.Board.GetPiece(a, r))?.Has(16) && (a = new MatchThreeGameplayDefine_1.GridPosition(a, r), [r, s] = CascadeResolver.CoM(s), r ? this.nx.RemovePiece(a) : ((r = new Jobs_1.PieceHitEvent(a, i)).WaitLandAt = h; r.Lives = s; r.PlayAnim = !1; this.PieceHits.push(r)))
        }
    }
    $AM(e, t, i, h, s, a, r)
    {
        var o = e.Row * MatchThreeGameplayDefine_1.COLS + e.Col;
        this.GAM[o] || (this.GAM[o] = !0; this.OAM.push(new ChainDirectHitData(e, t, i, h, s, a, r)))
    }
    foM(e)
    {
        this.eoM = void 0;
        this.toM = void 0;
        var t = this.YAM();
        i = this.zAM();
        h = !this.VAM && t > this.OAM.length;
        e = this.JAM(e, i, h);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[TickChainGroup] 锁瞑组联动扣耐久并生成拖尾", ["GroupSize", t], ["DirectHitCount";
this.OAM.length], ["BrokenCount", e], ["Source", `(${i.Row},${i.Col})`], ["SuppressTrail";
this.VAM], ["SharedBomb", !!this.eoM], ["SharedCross", !!this.toM])
    }
    YAM()
    {
        let i = 0;
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var h = this.Board.GetPiece(t, e);
                h?.Has(2048) && CascadeResolver.yoM(h, ChainComponent_1.ChainComponent) && (i++; this.eoM ??= CascadeResolver.yoM(h, BombComponent_1.BombComponent); this.toM ??= CascadeResolver.yoM(h, CrossClearComponent_1.CrossClearComponent))
            }
        return i
    }
    JAM(i, h, s)
    {
        let a = this.ZAM(h);
        for (const n of this.OAM)
        {
            var e = n.Pos;
            e.Row === h.Row && e.Col === h.Col || (a += this.ZAM(e))
        }
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var r = t * MatchThreeGameplayDefine_1.COLS + e;
                this.GAM[r] || (a += this.ZAM(new MatchThreeGameplayDefine_1.GridPosition(t, e)))
            }
        this.eUM(i, h, h, s);
        for (const l of this.OAM)
        {
            var t = l.Pos;
            t.Row === h.Row && t.Col === h.Col || this.eUM(i, t, h, s)
        }
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var o = t * MatchThreeGameplayDefine_1.COLS + e;
                this.GAM[o] || this.eUM(i, new MatchThreeGameplayDefine_1.GridPosition(t, e), h, s)
            }
        return a
    }
    ZAM(e)
    {
        var t;
        e = this.Board.GetPiece(e.Row, e.Col);
        return e?.Has(2048) && (t = CascadeResolver.yoM(e, ChainComponent_1.ChainComponent)) && ((e = e.StateOf(t)).Val1--, e.Val1 <= 0) ? 1 : 0
    }
    eUM(e, t, i, h)
    {
        var s;
        a = this.Board.GetPiece(t.Row, t.Col);
        a?.Has(2048) && (s = CascadeResolver.yoM(a, ChainComponent_1.ChainComponent)) && this.tUM(e, t, a, s, i, h)
    }
    tUM(e, t, i, h, s, a)
    {
        var r = this.iUM(t);
        let o = r?.TrailOrigin;
        n = r?.LandAnchor;
        l = r?.DirectedTrail ?? 0;
        var c = r?.DetonationSource;
        _ = r?.DelayMs ?? 0;
        h = (r || this.VAM || (o = s; n = void 0; l = 2), i.StateOf(h));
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
            this.rUM(t, i, _, h);
            this.CurrentRequestIsChainFollowUp = p
        }
    }
    zAM()
    {
        return this.FAM && this.oUM(this.FAM) ? this.FAM : this.NAM && this.oUM(this.NAM) ? this.NAM : this.OAM[this.Rng.Next(this.OAM.length)].Pos
    }
    oUM(e)
    {
        return this.GAM[e.Row * MatchThreeGameplayDefine_1.COLS + e.Col]
    }
    iUM(e)
    {
        for (const t of this.OAM)
            if (t.Pos.Row === e.Row && t.Pos.Col === e.Col) return t
    }
    rUM(e, t, i, h)
    {
        var s = this.CurrentClearDelayMs;
        a = this.CurrentLandAnchor;
        this.CurrentClearDelayMs = i;
        this.CurrentLandAnchor = h, (CascadeResolver.yoM(t, BombComponent_1.BombComponent) ?? this.eoM)?.OnCleared(this.nx, t, e, void 0), (CascadeResolver.yoM(t, CrossClearComponent_1.CrossClearComponent) ?? this.toM)?.OnCleared(this.nx, t, e, void 0);
        this.CurrentClearDelayMs = s;
        this.CurrentLandAnchor = a
    }
    static yoM(e, t)
    {
        return e.Components.find(e => e instanceof t)
    }
    static goM(e)
    {
        var t = CascadeResolver.yoM(e, ChainComponent_1.ChainComponent);
        return t ? e.StateOf(t).Val1 : 0
    }
    static poM(e, t)
    {
        return e.Components.some(e => e instanceof t)
    }
    static HasBuff(e)
    {
        return CascadeResolver.poM(e, BombComponent_1.BombComponent) || CascadeResolver.poM(e, CrossClearComponent_1.CrossClearComponent) || e.Has(2048)
    }
    doM(i)
    {
        for (let t = 0; t < i.SpecialItemSlots.length; t++)
        {
            var h = i.SpecialItemSlots[t];
            let e = this.Board.GetPiece(h.Pos.Row, h.Pos.Col);
            if (e)
                if (e.Has(2048))
                {
                    var s = t < this.ooM.length ? this.MoM(this.ooM[t], h.Pos) : void 0;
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
            a = this.QrM[s];
            a < 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[SpawnSpecials] 产物位本段没有消除事件，产物无处挂载", ["Pos", `(${h.Pos.Row},${h.Pos.Col})`], ["Type", h.Type]) : ((a = this.PieceClears[a]).SpawnType = h.Type; a.SpawnPiece = e; this.DirtyCols.add(h.Pos.Col); this.SDM(h.Type, h.Extra))
        }
        i.SpecialItemSlots.length = 0;
        this.ooM.length = 0
    }
    MoM(t, i)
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
        e = this.QrM[e];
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
        e = this.QrM[e];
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
        if (!this.$rM[i] && h?.Has(8192)) return t = (t = CascadeResolver.yoM(h, HealthComponent_1.HealthComponent)) ? h.StateOf(t).Val1 : 1;
        this.fqM[i] < t ? (this.fqM[i]++; this.dqM[i] = !0, h.Has(2048) && 0 < CascadeResolver.goM(h) && !e.IsChainFollowUp && (this.gqM[i] = !0), void this.ClearQueue.push(e)) : h.Has(2048) && 0 < CascadeResolver.goM(h) && !e.IsChainFollowUp && !this.gqM[i] ? (this.gqM[i] = !0, void this.ClearQueue.push(e)) : void this.CqM(e, i);
        this.$rM[i] || this.dqM[i] ? !this.$rM[i] && h?.Has(2048) && 0 < CascadeResolver.goM(h) && !e.IsChainFollowUp && !this.gqM[i] ? (this.gqM[i] = !0; this.ClearQueue.push(e)) : this.CqM(e, i) : (this.dqM[i] = !0, h?.Has(2048) && 0 < CascadeResolver.goM(h) && !e.IsChainFollowUp && (this.gqM[i] = !0); this.ClearQueue.push(e))
    }
    CqM(e, t)
    {
        (0, MatchThreeGameplayDefine_1.IsSplashed)(e.Reason) && !this.mqM[t] && (this.mqM[t] = !0; this.ClearQueue.push(new ClearRequest(e.Pos, e.DelayMs, e.Reason, void 0, void 0, void 0, 0, !1, !1, e.DetonationSource, !0)))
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
        this.iAS = [];
        this.EoM = [];
        this.IoM = [];
        this.ToM = [];
        this.RoM = [];
        this.myM = !1;
        this.nUM = 0;
        this.sUM = 0;
        this.woM = [];
        this.LoM = [];
        this.PoM = [];
        this.boM = [3]
    }
    PickGenerateCells(e, t)
    {
        var i;
        return e <= (this.EoM.length = 0) || (this.DoM(e, t, !1); i = this.EoM.length; this.DoM(e, t, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[MechanicContext.PickGenerateCells] 生成位置选定", ["需求数量", e], ["选中";
this.EoM.length], ["其中干净子", i], ["区域数", t.length]));
        this.EoM
    }
    DoM(e, h, s)
    {
        for (let i = 0; i < h.length && this.EoM.length < e; i++)
        {
            var a;
            r = h[i];
            o = (this.iAS.length = 0, Math.min(r.RowEnd, MatchThreeGameplayDefine_1.ROWS - 1));
            n = Math.min(r.ColEnd, MatchThreeGameplayDefine_1.COLS - 1);
            for (let t = Math.max(r.RowStart, 0); t <= o; t++)
                for (let e = Math.max(r.ColStart, 0); e <= n; e++) MechanicContext.AoM(h, i, t, e) || (a = this.OQt.Board.GetPiece(t, e)) && MatchThreeGameplayDefine_1.NormalPieceTypes.has(a.Type) && CascadeResolver.HasBuff(a) === s && this.iAS.push(new MatchThreeGameplayDefine_1.GridPosition(t, e));
            this.UoM(this.iAS, e)
        }
    }
    static AoM(t, i, h, s)
    {
        for (let e = 0; e < i; e++)
            if (t[e].Contains(h, s)) return !0;
        return !1
    }
    UoM(e, t)
    {
        for (; this.EoM.length < t && 0 < e.length;)
        {
            var i = this.OQt.Rng.Next(e.length);
            this.EoM.push(e[i]), e[i] = e[e.length - 1], e.pop()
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
            if (this.BoM(t, e)) return;
        this.xoM(t)
    }
    BoM(e, t)
    {
        return this.koM(e, t, !0) || this.koM(e, t, !1)
    }
    koM(e, t, i)
    {
        var h = i ? 1 : 0;
        s = i ? 5 : MatchThreeGameplayDefine_1.ROWS - 1;
        a = i ? 1 : 0;
        r = i ? 6 : MatchThreeGameplayDefine_1.COLS - 1;
        o = 0 === this.OQt.Rng.Next(2);
        return this.GoM(e, t, h, s, a, r, o, i) || this.GoM(e, t, h, s, a, r, !o, i)
    }
    GoM(e, t, i, h, s, a, r, o)
    {
        return this.woM.length = 0;
        this.OoM(t, i, h, s, a, r), 0 !== this.woM.length && (i = this.woM[this.OQt.Rng.Next(this.woM.length)]; h = this.qoM(i, 1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[MechanicContext.ApplyAllureSmallRecolor] 心月狐小技能选中连续窗口", ["SkillId", e], ["Length", t], ["CenterArea", o], ["Horizontal", r], ["Start", `(${i.Row},${i.Col})`], ["Recolors", h]), !0)
    }
    OoM(i, e, h, s, a, t)
    {
        if (t)
            for (let t = e; t <= h; t++)
                for (let e = s; e + i - 1 <= a; e++) this.FoM(t, e, i, !0) && this.woM.push(
                {
                    Row: t,
                    Col: e,
                    Length: i,
                    Horizontal: !0
                });
        else
            for (let t = e; t + i - 1 <= h; t++)
                for (let e = s; e <= a; e++) this.FoM(t, e, i, !1) && this.woM.push(
                {
                    Row: t,
                    Col: e,
                    Length: i,
                    Horizontal: !1
                })
    }
    FoM(t, i, h, s)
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
    qoM(t, e)
    {
        for (let e = this.EoM.length = 0; e < t.Length; e++) this.EoM.push(new MatchThreeGameplayDefine_1.GridPosition(t.Horizontal ? t.Row : t.Row + e, t.Horizontal ? t.Col + e : t.Col));
        return this.NoM(this.EoM, e)
    }
    xoM(e)
    {
        for (let t = this.LoM.length = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var i = this.OQt.Board.GetPiece(t, e);
                i && MatchThreeGameplayDefine_1.NormalPieceTypes.has(i.Type) && this.LoM.push(new MatchThreeGameplayDefine_1.GridPosition(t, e))
            }
        var t = this.LoM.length;
        h = (this.EoM.length = 0; this.UoM(this.LoM, 3), 3 <= this.EoM.length ? this.NoM(this.EoM, 1) : 0);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[MechanicContext.ApplyAllureRandomFallback] 心月狐小技能连续窗口无解，使用随机普通子兜底", ["SkillId", e], ["Candidates", t], ["Picked";
this.EoM.length], ["Recolors", h])
    }
    NoM(e, t)
    {
        this.PoM.length = 0;
        for (const r of e)
        {
            var i = this.OQt.Board.GetPiece(r.Row, r.Col);
            i && !this.PoM.includes(i.Type) && this.PoM.push(i.Type)
        }
        if (0 === this.PoM.length) return 0;
        var h = this.PoM[this.OQt.Rng.Next(this.PoM.length)];
        let s = 0;
        for (const o of e)
        {
            var a = this.OQt.Board.GetPiece(o.Row, o.Col);
            a && a.Type !== h && this.VoM(o, h, t) && s++
        }
        return s
    }
    ApplyAllureUltimateRecolor(s, a, r)
    {
        const o = [5, 6, 7, 8, 9];
        var i = new Array(o.length).fill(0);
        this.HoM(o);
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var h = this.OQt.Board.GetPiece(t, e)?.Type;
                void 0 !== h && 0 <= (h = o.indexOf(h)) && i[h]++
            }
        MechanicContext.joM(o, i);
        var n = i.filter(e => 0 < e).length;
        if (n <= 1) Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[MechanicContext.ApplyAllureUltimateRecolor] 心月狐大招普通颜色不足，无需改色", ["SkillId", s], ["ColorCount", n]);
        else if (this.gyM(s, a, r, o.length))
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
                    void 0 !== c && i.some(e => o[e - 1] === c) && this.VoM(new MatchThreeGameplayDefine_1.GridPosition(t, e), l, 2) && h++
                }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[MechanicContext.ApplyAllureUltimateRecolor] 心月狐大招颜色排名改色", ["SkillId", s], ["SourceRanks", i.join(",")], ["TargetRank", e], ["Target", l], ["Recolors", h])
        }
    }
    gyM(e, t, i, h)
    {
        if (0 === t.length) return Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[MechanicContext.ValidateAllureUltimateRanks] 心月狐大招来源颜色排名配置为空", ["SkillId", e]), !1;
        if (i <= 0 || h < i) return Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[MechanicContext.ValidateAllureUltimateRanks] 心月狐大招目标颜色排名配置无效", ["SkillId", e], ["TargetRank", i], ["ColorCount", h]), !1;
        for (const s of t)
            if (s <= 0 || s > h || s === i) return Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[MechanicContext.ValidateAllureUltimateRanks] 心月狐大招来源颜色排名配置无效", ["SkillId", e], ["SourceRank", s], ["TargetRank", i], ["ColorCount", h]), !1;
        return !0
    }
    HoM(t)
    {
        for (let e = 0; e < t.length - 1; e++)
        {
            var i = e + this.OQt.Rng.Next(t.length - e);
[t[e], t[i]] = [t[i], t[e]]
        }
    }
    static joM(h, s)
    {
        for (let i = 0; i < h.length - 1; i++)
        {
            let t = i;
            for (let e = i + 1; e < h.length; e++) s[e] > s[t] && (t = e);
            t !== i && ([s[i], s[t]] = [s[t], s[i]], [h[i], h[t]] = [h[t], h[i]])
        }
    }
    VoM(e, t, i)
    {
        var h;
        s = this.OQt.Board.GetPiece(e.Row, e.Col);
        return !(!s || s.Type === t || (s = s.Type, (h = this.OQt.Board.RecolorPiece(e.Row, e.Col, t)) ? (this.OQt.PieceRecolors.push(new Jobs_1.PieceRecolorEvent(e, s, t, h, i)), 0) : (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[MechanicContext.AddRecolorEvent] 心月狐改色失败", ["Pos", `(${e.Row},${e.Col})`], ["From", s], ["Target", t], ["Presentation", i]), 1)))
    }
    AttachChain(e, t, i, h)
    {
        i && this.OQt.Board.AppendComponents(e.Row, e.Col; this.boM);
        var s = this.OQt.Board.AppendComponents(e.Row, e.Col, t);
        s && (h ? this.OQt.SkillTrails.push(new Jobs_1.SkillTrailEvent(e, 1, s)) : this.OQt.PieceAttaches.push(new Jobs_1.PieceAttachEvent(e, s)), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 88, "[MechanicContext.AttachChain] 挂锁链", ["Pos", `(${e.Row},${e.Col})`], ["组件Id", t[0]], ["补挂爆炸", i])
    }
    PickChainCells(e)
    {
        this.EoM.length = 0;
        this.RoM.length = 0;
        this.myM = !1;
        this.nUM = 0;
        this.sUM = 0;
        this.IoM.length = 0;
        this.ToM.length = 0;
        for (let t = this.iAS.length = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var i = this.OQt.Board.GetPiece(t, e);
                i && (i.Has(1024) && this.RoM.push(new MatchThreeGameplayDefine_1.GridPosition(t, e)), MatchThreeGameplayDefine_1.NormalPieceTypes.has(i.Type)) && !i.Has(2048) && (i.Components.some(e => e instanceof BombComponent_1.BombComponent) ? this.IoM : i.Components.some(e => e instanceof CrossClearComponent_1.CrossClearComponent) ? this.ToM : this.iAS).push(new MatchThreeGameplayDefine_1.GridPosition(t, e))
            }
        this.tFa(this.IoM);
        this.tFa(this.ToM);
        this.tFa(this.iAS);
        let t = MatchThreeGameplayDefine_1.CHAIN_SPREAD_DISTANCE;
        var h = this.aUM(e);
        for (void 0 !== h && (t = h);;)
        {
            if (this.hUM(e, t); this.EoM.length >= e || 0 === this.IoM.length && 0 === this.ToM.length || t <= 1) break;
            t--
        }
        for (t = MatchThreeGameplayDefine_1.CHAIN_SPREAD_DISTANCE;;)
        {
            if (this.lUM(e, t); this.EoM.length >= e || t <= 1) break;
            t--
        }
        h = this.myM;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[MechanicContext.PickChainCells] 锁链目标选定", ["需求数量", e], ["选中";
this.EoM.length], ["实际间距", t], ["选中爆炸";
this.nUM], ["选中十字";
this.sUM], ["本批有特效携带者", h]), [this.EoM, h]
    }
    aUM(e)
    {
        if (!(e < 2 || 0 === this.IoM.length || 0 === this.ToM.length))
            for (let i = MatchThreeGameplayDefine_1.CHAIN_SPREAD_DISTANCE; 1 <= i; i--)
                for (let t = 0; t < this.IoM.length; t++)
                {
                    var h = this.IoM[t];
                    if (MechanicContext.QoM(this.RoM, h, i))
                        for (let e = 0; e < this.ToM.length; e++)
                        {
                            var s = this.ToM[e];
                            if (MechanicContext.QoM(this.RoM, s, i) && !(Math.abs(h.Row - s.Row) + Math.abs(h.Col - s.Col) < i)) return this.IoM.splice(t, 1);
                            this.ToM.splice(e, 1);
                            0 === this.OQt.Rng.Next(2) ? this.EoM.push(h, s) : this.EoM.push(s, h);
                            this.myM = !0;
                            this.nUM++;
                            this.sUM++, i
                        }
                }
    }
    hUM(e, t)
    {
        let i = this._UM(e, t);
        for (; i;) i = this._UM(e, t)
    }
    lUM(e, t)
    {
        let i = this.WoM(this.iAS, e, t);
        for (; i;) i = this.WoM(this.iAS, e, t)
    }
    _UM(e, t)
    {
        if (this.EoM.length >= e) return !1;
        let i = !1;
        return (i = 0 !== this.IoM.length && (0 === this.ToM.length || 0 === this.OQt.Rng.Next(2))) ? !!this.uUM(this.IoM, !0, e, t) || this.uUM(this.ToM, !1, e, t) : !!this.uUM(this.ToM, !1, e, t) || this.uUM(this.IoM, !0, e, t)
    }
    uUM(e, t, i, h)
    {
        return !!this.WoM(e, i, h) && (this.myM = !0, t ? this.nUM++ : this.sUM++, !0)
    }
    WoM(t, e, i)
    {
        if (!(this.EoM.length >= e))
            for (let e = 0; e < t.length; e++)
                if (this.KoM(t[e], i)) return this.EoM.push(t[e]), t.splice(e, 1), !0;
        return !1
    }
    KoM(e, t)
    {
        return MechanicContext.QoM(this.EoM, e, t) && MechanicContext.QoM(this.RoM, e, t)
    }
    static QoM(e, t, i)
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
