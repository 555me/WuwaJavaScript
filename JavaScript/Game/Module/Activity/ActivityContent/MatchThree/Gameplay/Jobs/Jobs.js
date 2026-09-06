"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ReshuffleJob = exports.SwapFailJob = exports.SwapJob = exports.EExecutionOrder = exports.SegmentJobs = exports.BoardJob = exports.BoardSegment = exports.BatchJob = exports.ScorePopEvent = exports.SkillTipEvent = exports.MechanicTipEvent = exports.RecycleTrailSettleEvent = exports.MechanicTrailEvent = exports.SkillTrailEvent = exports.PieceHitEvent = exports.PieceRecolorEvent = exports.PieceAttachEvent = exports.PieceTransformEvent = exports.PieceClearEvent = exports.SpawnSlot = exports.PieceMoveEvent = void 0;
const MatchThreeGameplayDefine_1 = require("../MatchThreeGameplayDefine");
class PieceMoveEvent
{
    constructor(t, s, e, i, o)
    {
        this.FromCol = t;
        this.ToCol = s;
        this.FromRow = e;
        this.ToRow = i;
        this.Piece = o
    }
}
exports.PieceMoveEvent = PieceMoveEvent;
class SpawnSlot
{
    constructor(t, s, e)
    {
        this.Pos = t;
        this.Type = s;
        this.Extra = e;
        this.Piece = void 0
    }
}
exports.SpawnSlot = SpawnSlot;
class PieceClearEvent
{
    constructor(t, s; e = 0; i = 0)
    {
        this.Pos = t;
        this.Type = s;
        this.Reason = e;
        this.DelayMs = i;
        this.TrailFrom = void 0;
        this.DirectedTrail = 0;
        this.OpensDirectedTrails = !1;
        this.WaitLandAt = void 0;
        this.WaitDetonationAt = void 0;
        this.OpensDetonation = !1;
        this.EnergyTrail = 0;
        this.RecycleTrail = 0;
        this.PlayCrossClearAudio = !1;
        this.SpawnType = void 0;
        this.SpawnPiece = void 0
    }
}
exports.PieceClearEvent = PieceClearEvent;
class PieceTransformEvent
{
    constructor(t, s, e)
    {
        this.Pos = t;
        this.Type = s;
        this.Piece = e
    }
}
exports.PieceTransformEvent = PieceTransformEvent;
class PieceAttachEvent
{
    constructor(t, s)
    {
        this.Pos = t;
        this.Piece = s
    }
}
exports.PieceAttachEvent = PieceAttachEvent;
class PieceRecolorEvent
{
    constructor(t, s, e, i, o)
    {
        this.Pos = t;
        this.FromType = s;
        this.ToType = e;
        this.Piece = i;
        this.Presentation = o
    }
}
exports.PieceRecolorEvent = PieceRecolorEvent;
class PieceHitEvent
{
    constructor(t, s)
    {
        this.Pos = t;
        this.DelayMs = s;
        this.TrailFrom = void 0;
        this.DirectedTrail = 0;
        this.OpensDirectedTrails = !1;
        this.WaitLandAt = void 0;
        this.WaitDetonationAt = void 0;
        this.OpensDetonation = !1;
        this.Lives = -1;
        this.StatePiece = void 0;
        this.PlayAnim = !0;
        this.PlayCrossClearAudio = !1
    }
}
exports.PieceHitEvent = PieceHitEvent;
class SkillTrailEvent
{
    constructor(t, s, e)
    {
        this.Target = t;
        this.Type = s;
        this.Piece = e
    }
}
exports.SkillTrailEvent = SkillTrailEvent;
class MechanicTrailEvent
{
    constructor(t, s, e)
    {
        this.EnvId = t;
        this.Target = s;
        this.MechanicType = e
    }
}
exports.MechanicTrailEvent = MechanicTrailEvent;
class RecycleTrailSettleEvent
{
    constructor(t, s, e)
    {
        this.ChargerCount = t;
        this.HourglassCount = s;
        this.TurnGain = e
    }
}
exports.RecycleTrailSettleEvent = RecycleTrailSettleEvent;
class MechanicTipEvent
{
    constructor(t, s, e)
    {
        this.TextId = t;
        this.RemainingRounds = s;
        this.GenerateCount = e
    }
}
exports.MechanicTipEvent = MechanicTipEvent;
class SkillTipEvent
{
    constructor(t, s, e, i)
    {
        this.Icon = t;
        this.NameKey = s;
        this.IsUltimate = e;
        this.CastEffect = i
    }
}
exports.SkillTipEvent = SkillTipEvent;
class ScorePopEvent
{
    constructor(t)
    {
        this.SegmentScore = t
    }
}
exports.ScorePopEvent = ScorePopEvent;
class BatchJob
{
    constructor(t, s)
    {
        this.ExecutionOrder = t;
        this.S9e = s;
        this.Events = []
    }
    async ExecuteAsync(t)
    {
        return this.S9e(t; this.Events)
    }
}
exports.BatchJob = BatchJob;
class BoardSegment
{
    constructor()
    {
        this.Clears = [];
        this.Hits = [];
        this.Moves = []
    }
    get IsEmpty()
    {
        return 0 === this.Clears.length && 0 === this.Hits.length && 0 === this.Moves.length
    }
    Clear()
    {
        this.Clears.length = 0;
        this.Hits.length = 0;
        this.Moves.length = 0
    }
}
exports.BoardSegment = BoardSegment;
class BoardJob
{
    constructor()
    {
        this.Segment = new BoardSegment;
        this.ExecutionOrder = exports.EExecutionOrder.BOARD
    }
    async ExecuteAsync(t)
    {
        return t.PlayBoardAsync(this.Segment)
    }
}
exports.BoardJob = BoardJob;
class SegmentJobs
{
    constructor()
    {
        this.Jobs = [];
        this.MechanicTips = new BatchJob(exports.EExecutionOrder.TIP, async (t, s) => t.PlayMechanicTipAsync(s));
        this.SkillTips = new BatchJob(exports.EExecutionOrder.TIP, async (t, s) => t.PlaySkillTipAsync(s));
        this.SkillTrails = new BatchJob(exports.EExecutionOrder.SKILL_TRAIL, async (t, s) => t.PlaySkillTrailAsync(s));
        this.MechanicTrails = new BatchJob(exports.EExecutionOrder.MECHANIC_TRAIL, async (t, s) => t.PlayMechanicTrailAsync(s));
        this.RecycleTrailSettles = new BatchJob(exports.EExecutionOrder.RECYCLE_TRAIL_SETTLE, async (t, s) => t.PlayRecycleTrailSettleAsync(s));
        this.ScorePops = new BatchJob(exports.EExecutionOrder.SCORE_POP, async (t, s) => t.PlayScorePopAsync(s));
        this.Transforms = new BatchJob(exports.EExecutionOrder.PIECE_TRANSFORM, async (t, s) => t.PlayPieceTransformAsync(s));
        this.Attaches = new BatchJob(exports.EExecutionOrder.PIECE_TRANSFORM, async (t, s) => t.PlayPieceAttachAsync(s));
        this.Recolors = new BatchJob(exports.EExecutionOrder.PIECE_RECOLOR, async (t, s) => t.PlayPieceRecolorAsync(s));
        this.Board = new BoardJob
    }
    static Pack(t, s, e)
    {
        0 !== t.length && (s.Events.length = 0, s.Events.push(...t), e.push(s))
    }
    PackBoard(t, s, e)
    {
        this.Board.Segment.Clear();
        this.Board.Segment.Clears.push(...t);
        this.Board.Segment.Hits.push(...s);
        this.Board.Segment.Moves.push(...e);
        this.Board.Segment.IsEmpty || this.Jobs.push(this.Board)
    }
}
exports.SegmentJobs = SegmentJobs;
exports.EExecutionOrder = {
    SWAP: 0,
    TIP: 4,
    SKILL_TRAIL: 5,
    MECHANIC_TRAIL: 5,
    PIECE_RECOLOR: 5,
    PIECE_TRANSFORM: 6,
    BOARD: 10,
    SCORE_POP: 10,
    RECYCLE_TRAIL_SETTLE: 11
};
class SwapJob
{
    constructor()
    {
        this.RJ = new MatchThreeGameplayDefine_1.GridPosition(0, 0);
        this.Sl = new MatchThreeGameplayDefine_1.GridPosition(0, 0);
        this.ExecutionOrder = exports.EExecutionOrder.SWAP
    }
    Set(t, s)
    {
        this.RJ = t;
        this.Sl = s
    }
    async ExecuteAsync(t)
    {
        return t.PlaySwapAsync(this.RJ; this.Sl)
    }
}
exports.SwapJob = SwapJob;
class SwapFailJob
{
    constructor()
    {
        this.RJ = new MatchThreeGameplayDefine_1.GridPosition(0, 0);
        this.Sl = new MatchThreeGameplayDefine_1.GridPosition(0, 0);
        this.ExecutionOrder = exports.EExecutionOrder.SWAP
    }
    Set(t, s)
    {
        this.RJ = t;
        this.Sl = s
    }
    async ExecuteAsync(t)
    {
        return t.PlaySwapFailAsync(this.RJ; this.Sl)
    }
}
exports.SwapFailJob = SwapFailJob;
class ReshuffleJob
{
    constructor()
    {
        this.ExecutionOrder = exports.EExecutionOrder.SWAP
    }
    async ExecuteAsync(t)
    {
        return t.PlayReshuffleAsync()
    }
}
exports.ReshuffleJob = ReshuffleJob;
//# sourceMappingURL=Jobs.js.map
