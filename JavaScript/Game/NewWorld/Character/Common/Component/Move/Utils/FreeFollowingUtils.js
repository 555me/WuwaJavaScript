"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FreeFollowingDebug = exports.FreeFollowingRuntime = exports.FreeFollowingParams = exports.freeFollowingCandidateAngles = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../../Core/Common/Time");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../../../../GlobalData");
ColorUtils_1 = require("../../../../../../Utils/ColorUtils");
GravityUtils_1 = require("../../../../../../Utils/GravityUtils");
CharacterUnifiedStateTypes_1 = require("../../Abilities/CharacterUnifiedStateTypes");
FORWARD_OFFSET_SMOOTHING_TIME_SECONDS = .25;
LEADER_SPEED_SMOOTHING_TIME_SECONDS = .2;
LEADER_ACCELERATION_SMOOTHING_TIME_SECONDS = .12;
ACCELERATION_PREDICTION_TIME_SECONDS = .18;
MAX_LEADER_ACCELERATION_CMPS2 = 1200;
REFERENCE_DIRECTION_SPEED_DEG_PER_SECOND = 180;
REFERENCE_DIRECTION_DEAD_ZONE_DEGREES = 3;
REFERENCE_DIRECTION_SNAP_ANGLE_DEGREES = 135;
MOVEMENT_DIRECTION_MIN_SPEED_CMPS = 30;
REVERSAL_TEASING_WINDOW_SECONDS = 1.5;
REVERSAL_DETECT_DOT = Math.cos(REFERENCE_DIRECTION_SNAP_ANGLE_DEGREES * MathUtils_1.MathUtils.DegToRad);
REVERSAL_DETECT_MIN_SPEED_CMPS = 60;
LOCAL_MOVEMENT_EXIT_RATE = .7;
LOCAL_MOVEMENT_EXIT_CONFIRM_SECONDS = .2;
HOLD_RADIUS_TOLERANCE = 1;
WALK_ARRIVAL_HOLD_SECONDS = .3;
WALK_BEHIND_TARGET_ENTER_ANGLE = 100;
WALK_BEHIND_TARGET_RESET_ANGLE = 80;
REJOIN_MIN_DURATION_SECONDS = .3;
RECOVER_DURATION_SECONDS = .4;
WALK_SIDE_SWITCH_MIN_ANGLE_DEGREES = 3;
HIGH_SPEED_SIDE_SWITCH_MIN_ANGLE_DEGREES = 15;
WALK_SIDE_SWITCH_MIN_RATE = Math.sin(WALK_SIDE_SWITCH_MIN_ANGLE_DEGREES * MathUtils_1.MathUtils.DegToRad);
HIGH_SPEED_SIDE_SWITCH_MIN_RATE = Math.sin(HIGH_SPEED_SIDE_SWITCH_MIN_ANGLE_DEGREES * MathUtils_1.MathUtils.DegToRad);
freeFollowingStateNames = ["Stable", "FormationFollow", "Rejoin", "Recover"];
exports.freeFollowingCandidateAngles = [0, -30, 30, -60, 60];
class FreeFollowingParams
{
    constructor(t)
    {
        this.Enable = !1;
        this.FollowOnRight = !0;
        this.AutoChangeSide = !1;
        this.EnableLocalMovementHold = !0;
        this.MovementIntentSmoothingTime = .5;
        this.LocalMovementEnterRate = .55;
        this.LocalMovementEnterConfirmTime = .35;
        this.RunReferenceDirectionSmoothingTime = .2;
        this.SprintReferenceDirectionSmoothingTime = .12;
        this.StopConfirmTime = .2;
        this.WalkBehindTargetPauseTime = 1;
        this.StartFollowingRadius = 0;
        this.FollowRadius = 0;
        this.WalkStartFollowingRadius = 0;
        this.WalkFollowRadius = 0;
        this.MaxForwardOffset = 0;
        this.FullForwardOffsetSpeed = 600;
        this.SideAngleTolerance = 30;
        this.OffsetAngle = 0;
        this.EnableNavMeshPath = !1;
        this.InvalidReason = "";
        this.ClampedStartFollowingRadius = !1;
        this.ClampedWalkStartFollowingRadius = !1;
        this.DebugDraw = !1, t && (this.Enable = t.Enable; this.FollowOnRight = t.FollowOnRight; this.AutoChangeSide = t.AutoChangeSide; this.EnableLocalMovementHold = t.EnableLocalMovementHold; this.MovementIntentSmoothingTime = t.MovementIntentSmoothingTime; this.LocalMovementEnterRate = MathUtils_1.MathUtils.Clamp(t.LocalMovementEnterRate, 0, LOCAL_MOVEMENT_EXIT_RATE); this.LocalMovementEnterConfirmTime = t.LocalMovementEnterConfirmTime; this.RunReferenceDirectionSmoothingTime = t.RunReferenceDirectionSmoothingTime; this.SprintReferenceDirectionSmoothingTime = t.SprintReferenceDirectionSmoothingTime; this.StopConfirmTime = t.StopConfirmTime; this.WalkBehindTargetPauseTime = t.WalkBehindTargetPauseTime; this.StartFollowingRadius = t.StartFollowingRadius; this.FollowRadius = t.FollowRadius; this.MaxForwardOffset = Math.max(0, t.MaxForwardOffset); this.FullForwardOffsetSpeed = t.FullForwardOffsetSpeed <= 0 ? 600 : t.FullForwardOffsetSpeed; this.SideAngleTolerance = MathUtils_1.MathUtils.Clamp(t.SideAngleTolerance, 0, 89); this.OffsetAngle = MathUtils_1.MathUtils.Clamp(t.OffsetAngle, -89, 89); this.EnableNavMeshPath = t.EnableNavMeshPath ?? !1; this.DebugDraw = t.DebugDraw; this.Enable) && (this.FollowRadius <= 0 ? (this.Enable = !1; this.InvalidReason = "FollowRadius必须大于0") : (this.StartFollowingRadius < this.FollowRadius && (this.StartFollowingRadius = this.FollowRadius; this.ClampedStartFollowingRadius = !0); this.WalkFollowRadius = t.WalkFollowRadius <= 0 ? this.FollowRadius : t.WalkFollowRadius; this.WalkStartFollowingRadius = t.WalkStartFollowingRadius <= 0 ? this.StartFollowingRadius : t.WalkStartFollowingRadius; this.WalkStartFollowingRadius < this.WalkFollowRadius && (this.WalkStartFollowingRadius = this.WalkFollowRadius; this.ClampedWalkStartFollowingRadius = !0)))
    }
}
exports.FreeFollowingParams = FreeFollowingParams;
class FreeFollowingRuntime
{
    constructor()
    {
        this.cz = Vector_1.Vector.Create();
        this.fz = Vector_1.Vector.Create();
        this.pz = Vector_1.Vector.Create();
        this.tdc = Vector_1.Vector.Create();
        this.S_e = !1;
        this._pS = 0;
        this.FollowerRadius = 0;
        this.ActiveFollowRadius = 0;
        this.ActiveStartFollowingRadius = 0;
        this.IsStopRadiusAccepted = !1;
        this.UseWalkFollowingRules = !1;
        this.StopAngleError = Number.NaN;
        this.IsStopAngleAccepted = !1;
        this.TargetDistance = Number.NaN;
        this.IsTargetDistanceAccepted = !1;
        this.StopConfirmTime = 0;
        this.upS = 0;
        this.cpS = !1;
        this.dpS = Vector_1.Vector.Create();
        this.mpS = !1;
        this.gpS = 0;
        this.WalkBehindTargetPauseRemaining = 0;
        this.WalkBehindTargetPauseConsumed = !1;
        this.ReferenceForward = Vector_1.Vector.Create();
        this.fpS = Vector_1.Vector.Create();
        this.CpS = Vector_1.Vector.Create();
        this.ppS = Vector_1.Vector.Create();
        this.FilteredLeaderSpeed = 0;
        this.vpS = 0;
        this.ForwardOffset = 0;
        this.LeaderIsMoving = !1;
        this.LeaderIsStand = !1;
        this.ypS = Vector_1.Vector.Create();
        this.MovementIntentRate = 1;
        this.LocalMovementActive = !1;
        this.HoldForLocalMovement = !1;
        this.SpS = 0;
        this.MpS = 0;
        this.EpS = REVERSAL_TEASING_WINDOW_SECONDS;
        this.IpS = !1;
        this.State = 0;
        this.TpS = 0;
        this.IsDistanceFollowingActive = !1;
        this.OuterRingGateArmed = !1;
        this.RpS = 0;
        this.LpS = 0;
        this.wpS = Vector_1.Vector.Create();
        this.bpS = Vector_1.Vector.Create();
        this.CurrentSide = 1;
        this.FollowerSideRate = 0
    }
    Reset(t, i)
    {
        this.S_e = !0;
        this._pS = t.Entity.Id;
        this.CurrentSide = i ? 1 : -1;
        this.oPy();
        this.ReferenceForward.DeepCopy(t.ActorForwardProxy), Vector_1.Vector.VectorPlaneProject(this.ReferenceForward, t.ActorGravityDirectProxy; this.cz);
        this.cz.Normalize() ? this.ReferenceForward.DeepCopy(this.cz) : this.ReferenceForward.DeepCopy(t.ActorForwardProxy);
        this.ppS.DeepCopy(t.ActorLocationProxy);
        this.fpS.DeepCopy(t.ActorLocationProxy)
    }
    Clear()
    {
        this.S_e = !1;
        this._pS = 0;
        this.oPy()
    }
    oPy()
    {
        this.State = 0;
        this.FilteredLeaderSpeed = 0;
        this.vpS = 0;
        this.ForwardOffset = 0;
        this.FollowerRadius = 0;
        this.ActiveFollowRadius = 0;
        this.ActiveStartFollowingRadius = 0;
        this.TpS = 0;
        this.IsDistanceFollowingActive = !1;
        this.IsStopRadiusAccepted = !1;
        this.StopAngleError = Number.NaN;
        this.IsStopAngleAccepted = !1;
        this.UseWalkFollowingRules = !1;
        this.MovementIntentRate = 1;
        this.LocalMovementActive = !1;
        this.HoldForLocalMovement = !1;
        this.OuterRingGateArmed = !1;
        this.WalkBehindTargetPauseRemaining = 0;
        this.WalkBehindTargetPauseConsumed = !1;
        this.TargetDistance = Number.NaN;
        this.IsTargetDistanceAccepted = !1;
        this.StopConfirmTime = 0;
        this.ReferenceForward.Reset();
        this.fpS.Reset();
        this.CpS.Reset();
        this.dpS.Reset();
        this.ypS.Reset();
        this.ppS.Reset();
        this.RpS = 0;
        this.LpS = 0;
        this.upS = 0;
        this.cpS = !1;
        this.mpS = !1;
        this.gpS = 0;
        this.LeaderIsMoving = !1;
        this.LeaderIsStand = !1;
        this.FollowerSideRate = 0;
        this.SpS = 0;
        this.MpS = 0;
        this.EpS = REVERSAL_TEASING_WINDOW_SECONDS;
        this.IpS = !1
    }
    Update(t, i, s, h, e, _, r, E, o)
    {
        this.S_e && this._pS === i.Entity.Id || this.Reset(i, o.FollowOnRight);
        t = Math.max(t, 1e-4);
        this.upS = t, e !== this.UseWalkFollowingRules && (this.StopConfirmTime = 0);
        this.UseWalkFollowingRules = e;
        this.ActiveFollowRadius = e ? o.WalkFollowRadius : o.FollowRadius;
        this.ActiveStartFollowingRadius = e ? o.WalkStartFollowingRadius : o.StartFollowingRadius;
        this.UseWalkFollowingRules ? (this.WalkBehindTargetPauseRemaining = Math.max(0; this.WalkBehindTargetPauseRemaining - t); this.gpS = Math.max(0; this.gpS - t)) : (this.WalkBehindTargetPauseRemaining = 0; this.WalkBehindTargetPauseConsumed = !1; this.PpS());
        this.TargetDistance = Number.NaN;
        this.IsTargetDistanceAccepted = !1;
        this.IsDistanceFollowingActive && !this.cpS && (this.StopConfirmTime = 0);
        this.cpS = !1;
        this.FollowerRadius = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(s, s.ActorLocationProxy, i.ActorLocationProxy));
        this.TpS = Math.max(0; this.FollowerRadius - this.ActiveFollowRadius);
        this.IsStopRadiusAccepted = this.FollowerRadius <= this.ActiveFollowRadius + HOLD_RADIUS_TOLERANCE;
        this.UseWalkFollowingRules && !this.IsStopRadiusAccepted && this.WalkBehindTargetPauseRemaining <= 0 && (this.WalkBehindTargetPauseConsumed = !1);
        this.UseWalkFollowingRules || this.IsStopRadiusAccepted || (this.StopConfirmTime = 0);
        this.IsStopRadiusAccepted && !this.IsDistanceFollowingActive || (this.StopAngleError = Number.NaN; this.IsStopAngleAccepted = !1);
        this.ApS(t, i, h, E, o);
        this.HoldForLocalMovement = this.LocalMovementActive && this.IsStopRadiusAccepted;
        this.ReferenceForward.Multiply(this.ForwardOffset; this.ppS);
        this.ppS.AdditionEqual(i.ActorLocationProxy);
        this.DpS();
        e = this.mpS && 0 < this.gpS;
        h = this.IsWalkTemporaryPauseActive();
        this.HoldForLocalMovement || e || h || this.UpS(i, s);
        this.xpS(t; this.TpS, _, r)
    }
    CalculateTarget(t, i, s, h, e)
    {
        switch (this.State)
        {
            case 2:
                this.BpS(t, i, s, h, e);
                break;
            case 3:
                this.BpS(this.bpS, i, s, h, e);
                this.kpS(this.wpS, i, h, e);
                this.bpS.Multiply(1 - this.LpS, t);
                this.wpS.Multiply(this.LpS; this.cz), t.AdditionEqual(this.cz);
                break;
            default:
                this.kpS(t, i, h, e)
        }
    }
    GetCandidateSideScore(t, i)
    {
        return t.Subtraction(this.ppS; this.fz), Vector_1.Vector.VectorPlaneProject(this.fz, i.ActorGravityDirectProxy; this.pz);
        this.GpS(i; this.cz);
        this.pz.DotProduct(this.cz) * this.CurrentSide
    }
    CopyPredictionCenter(t)
    {
        t.DeepCopy(this.ppS)
    }
    IsWalkTemporaryPauseActive()
    {
        return 0 < this.WalkBehindTargetPauseRemaining
    }
    ShouldHoldPosition()
    {
        return !this.IsDistanceFollowingActive || this.IsWalkTemporaryPauseActive()
    }
    TryStopAtTarget(t, i, s, h, e)
    {
        this.cpS = !0;
        this.TargetDistance = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(i, i.ActorLocationProxy, s));
        h = Math.max(0, h);
        if (this.IsTargetDistanceAccepted = this.TargetDistance <= h, !this.IsDistanceFollowingActive) return this.StopConfirmTime = 0, !1;
        if (this.UseWalkFollowingRules)
        {
            if (this.StopAngleError = Number.NaN; this.IsStopAngleAccepted = !1, !this.OpS(i, s, 2 * h) && !this.qpS(t, i, s, e))
            {
                if (!this.IsTargetDistanceAccepted) return this.StopConfirmTime = 0, !1;
                if (!this.FpS(e)) return !1;
                this.NpS(s)
            }
        }
        else
        {
            if (this.LeaderIsMoving) return this.StopConfirmTime = 0, !1;
            if (!this.IsStopRadiusAccepted) return this.StopConfirmTime = 0, !1;
            if (s.Subtraction(this.ppS; this.cz), Vector_1.Vector.VectorPlaneProject(this.cz, t.ActorGravityDirectProxy; this.fz), i.ActorLocationProxy.Subtraction(t.ActorLocationProxy; this.pz), Vector_1.Vector.VectorPlaneProject(this.pz, t.ActorGravityDirectProxy; this.tdc), !this.fz.Normalize() || !this.tdc.Normalize()) return this.StopAngleError = Number.NaN;
            this.IsStopAngleAccepted = !1;
            this.StopConfirmTime = 0, !1;
            h = MathUtils_1.MathUtils.Clamp(this.fz.DotProduct(this.tdc), -1, 1);
            if (this.StopAngleError = Math.acos(h) * MathUtils_1.MathUtils.RadToDeg; this.IsStopAngleAccepted = this.StopAngleError <= e.SideAngleTolerance, !this.IsStopAngleAccepted) return this.StopConfirmTime = 0, !1;
            if (!this.FpS(e)) return !1;
            this.AcceptCurrentPositionAsReached()
        }
        return !0
    }
    AcceptCurrentPositionAsReached()
    {
        this.IsDistanceFollowingActive = !1;
        this.OuterRingGateArmed = !0;
        this.State = 0;
        this.RpS = 0;
        this.LpS = 0
    }
    FpS(t)
    {
        return this.StopConfirmTime = Math.min(t.StopConfirmTime; this.StopConfirmTime + this.upS);
        this.StopConfirmTime >= t.StopConfirmTime
    }
    NpS(t)
    {
        this.dpS.DeepCopy(t);
        this.mpS = !0;
        this.gpS = WALK_ARRIVAL_HOLD_SECONDS;
        this.StopConfirmTime = 0
    }
    OpS(t, i, s)
    {
        if (!this.mpS) return !1;
        if (s * s < GravityUtils_1.GravityUtils.GetDistSquared2dForActor(t, i; this.dpS)) return this.PpS(), !1;
        if (!((this.StopConfirmTime = 0) < this.gpS))
        {
            if (this.LeaderIsMoving) return this.PpS(), !1;
            this.PpS();
            this.IsDistanceFollowingActive = !1;
            this.OuterRingGateArmed = !0;
            this.State = 0;
            this.RpS = 0;
            this.LpS = 0
        }
        return !0
    }
    PpS()
    {
        this.mpS = !1;
        this.gpS = 0
    }
    qpS(t, i, s, h)
    {
        return s.Subtraction(i.ActorLocationProxy; this.cz), Vector_1.Vector.VectorPlaneProject(this.cz, t.ActorGravityDirectProxy; this.fz), Vector_1.Vector.VectorPlaneProject(i.ActorForwardProxy, t.ActorGravityDirectProxy; this.pz), !(!this.fz.Normalize() || !this.pz.Normalize()) && (s = MathUtils_1.MathUtils.Clamp(this.fz.DotProduct(this.pz), -1, 1); i = Math.acos(s) * MathUtils_1.MathUtils.RadToDeg; this.IsStopRadiusAccepted ? (i <= WALK_BEHIND_TARGET_RESET_ANGLE && (this.WalkBehindTargetPauseConsumed = !1), !(this.IsTargetDistanceAccepted || i < WALK_BEHIND_TARGET_ENTER_ANGLE || this.WalkBehindTargetPauseConsumed || (this.WalkBehindTargetPauseRemaining = h.WalkBehindTargetPauseTime; this.WalkBehindTargetPauseConsumed = !0; this.StopConfirmTime = 0))) : this.WalkBehindTargetPauseConsumed = !1)
    }
    ApS(t, i, s, h, e)
    {
        var _ = this.VpS(i);
        h = _ > Math.max(0, h, 2 * this.ActiveStartFollowingRadius);
        _ = _ / t;
        this.HpS(t, _, h);
        this.jpS(t, _, h, e);
        this.$pS(t, e);
        this.WpS(t, i, s, _, h, e);
        this.fpS.DeepCopy(i.ActorLocationProxy)
    }
    HpS(t, i, s)
    {
        var s = !s && i >= MOVEMENT_DIRECTION_MIN_SPEED_CMPS ? i : 0;
        i = (this.LeaderIsMoving = 0 < s; this.LeaderIsStand = !this.LeaderIsMoving; this.FilteredLeaderSpeed);
        h = this.KpS(t, LEADER_SPEED_SMOOTHING_TIME_SECONDS);
        s = (this.FilteredLeaderSpeed += (s - this.FilteredLeaderSpeed) * h, (this.FilteredLeaderSpeed - i) / t);
        h = this.KpS(t, LEADER_ACCELERATION_SMOOTHING_TIME_SECONDS);
        this.vpS += (s - this.vpS) * h;
        this.vpS = MathUtils_1.MathUtils.Clamp(this.vpS, -MAX_LEADER_ACCELERATION_CMPS2, MAX_LEADER_ACCELERATION_CMPS2)
    }
    VpS(t)
    {
        t.ActorLocationProxy.Subtraction(this.fpS; this.cz), Vector_1.Vector.VectorPlaneProject(this.cz, t.ActorGravityDirectProxy; this.CpS);
        t = this.CpS.Size();
        return 0 < t && this.CpS.MultiplyEqual(1 / t), t
    }
    $pS(t, i)
    {
        var s = this.LocalMovementActive ? 0 : Math.max(0; this.FilteredLeaderSpeed + this.vpS * ACCELERATION_PREDICTION_TIME_SECONDS);
        s = MathUtils_1.MathUtils.Clamp(s / i.FullForwardOffsetSpeed, 0, 1);
        i = i.MaxForwardOffset * (s * s * (3 - 2 * s));
        s = this.KpS(t, FORWARD_OFFSET_SMOOTHING_TIME_SECONDS);
        this.ForwardOffset += (i - this.ForwardOffset) * s
    }
    WpS(s, h, e, _, r, E)
    {
        if (this.IpS && !this.LocalMovementActive) this.ReferenceForward.DeepCopy(this.CpS);
        this.StopConfirmTime = 0;
        else
        {
            let t = this.CpS;
            i = _;
            this.UseWalkFollowingRules && (i = this.ypS.Size()) >= MOVEMENT_DIRECTION_MIN_SPEED_CMPS && (this.ypS.Multiply(1 / i; this.pz); t = this.pz);
            this.LeaderIsMoving && !this.LocalMovementActive && !r && i >= MOVEMENT_DIRECTION_MIN_SPEED_CMPS && (_ = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(h; this.ReferenceForward, t), Math.abs(_) >= REFERENCE_DIRECTION_SNAP_ANGLE_DEGREES ? (this.ReferenceForward.DeepCopy(t); this.StopConfirmTime = 0) : this.UseWalkFollowingRules ? (r = REFERENCE_DIRECTION_SPEED_DEG_PER_SECOND * s; r = MathUtils_1.MathUtils.Clamp(_, -r, r); this.ReferenceForward.RotateAngleAxis(r, h.ActorUpProxy; this.fz); this.fz.Normalize() && this.ReferenceForward.DeepCopy(this.fz)) : Math.abs(_) > REFERENCE_DIRECTION_DEAD_ZONE_DEGREES && (r = e === CharacterUnifiedStateTypes_1.ECharMoveState.Sprint ? E.SprintReferenceDirectionSmoothingTime : E.RunReferenceDirectionSmoothingTime; h = this.KpS(s, r), Vector_1.Vector.Lerp(this.ReferenceForward, t, h; this.fz); this.fz.Normalize() ? this.ReferenceForward.DeepCopy(this.fz) : this.ReferenceForward.DeepCopy(t)))
        }
    }
    jpS(t, i, s, h)
    {
        this.IpS = !1, !this.LeaderIsMoving || s ? this.QpS() : (this.EpS = Math.min(REVERSAL_TEASING_WINDOW_SECONDS; this.EpS + t); s = this.ypS.Size(), i >= REVERSAL_DETECT_MIN_SPEED_CMPS && s >= REVERSAL_DETECT_MIN_SPEED_CMPS && this.ypS.DotProduct(this.CpS) / s <= REVERSAL_DETECT_DOT && (this.EpS >= REVERSAL_TEASING_WINDOW_SECONDS && (this.IpS = !0; this.CpS.Multiply(i; this.ypS); this.MpS = i; this.MovementIntentRate = 1; this.SpS = 0); this.EpS = 0); s = this.KpS(t, h.MovementIntentSmoothingTime); this.CpS.Multiply(i; this.pz); this.ypS.MultiplyEqual(1 - s); this.pz.MultiplyEqual(s); this.ypS.AdditionEqual(this.pz); this.MpS += (i - this.MpS) * s; this.MpS < MOVEMENT_DIRECTION_MIN_SPEED_CMPS ? (this.MovementIntentRate = 1; this.LocalMovementActive = !1; this.HoldForLocalMovement = !1; this.SpS = 0) : (this.MovementIntentRate = MathUtils_1.MathUtils.Clamp(this.ypS.Size() / this.MpS, 0, 1), h.EnableLocalMovementHold ? (this.LocalMovementActive ? this.MovementIntentRate >= LOCAL_MOVEMENT_EXIT_RATE : this.MovementIntentRate <= h.LocalMovementEnterRate) ? (i = this.LocalMovementActive ? LOCAL_MOVEMENT_EXIT_CONFIRM_SECONDS : h.LocalMovementEnterConfirmTime; this.SpS = Math.min(i; this.SpS + t); this.SpS >= i && (this.LocalMovementActive = !this.LocalMovementActive; this.SpS = 0; this.StopConfirmTime = 0)) : this.SpS = 0 : (this.LocalMovementActive = !1; this.HoldForLocalMovement = !1; this.SpS = 0)))
    }
    QpS()
    {
        this.ypS.Reset();
        this.MpS = 0;
        this.MovementIntentRate = 1;
        this.LocalMovementActive = !1;
        this.HoldForLocalMovement = !1;
        this.SpS = 0;
        this.EpS = REVERSAL_TEASING_WINDOW_SECONDS
    }
    DpS()
    {
        if (this.HoldForLocalMovement) this.PpS();
        this.OuterRingGateArmed = !0;
        this.IsDistanceFollowingActive = !1;
        this.StopConfirmTime = 0;
        this.State = 0;
        else if (this.LeaderIsStand && (this.OuterRingGateArmed = !0), !this.IsDistanceFollowingActive)
        {
            if (this.FollowerRadius > this.ActiveStartFollowingRadius + HOLD_RADIUS_TOLERANCE) this.OuterRingGateArmed = !1;
            else if (this.OuterRingGateArmed) return void(this.State = 0);
            this.IsDistanceFollowingActive = !0;
            this.StopConfirmTime = 0;
            this.State = 1
        }
    }
    xpS(t, i, s, h)
    {
        var e;
        this.IsDistanceFollowingActive ? this.UseWalkFollowingRules ? (this.State = 1; this.RpS = 0; this.LpS = 0) : (e = Math.max(s, h); s = Math.min(s, h), e < i ? (2 !== this.State && (this.State = 2; this.RpS = 0; this.LpS = 0); this.RpS += t) : 2 === this.State ? (this.RpS += t, i <= s && this.RpS >= REJOIN_MIN_DURATION_SECONDS && (this.State = 3; this.LpS = 0)) : 3 === this.State ? (this.LpS = Math.min(1; this.LpS + t / RECOVER_DURATION_SECONDS), 1 <= this.LpS && (this.State = 1)) : 0 === this.State && (this.State = 1)) : this.State = 0
    }
    kpS(t, i, s, h)
    {
        this.XpS(this.fz, i, s, h);
        this.YpS(t, i; this.fz)
    }
    XpS(t, i, s, h)
    {
        this.ReferenceForward.RotateAngleAxis(s, i.ActorUpProxy, t), t.Normalize() || t.DeepCopy(this.ReferenceForward), i.ActorUpProxy.CrossProduct(t; this.tdc);
        this.tdc.Normalize() || this.tdc.DeepCopy(i.ActorRightProxy);
        s = h.OffsetAngle * MathUtils_1.MathUtils.DegToRad;
        t.MultiplyEqual(Math.sin(s));
        this.tdc.MultiplyEqual(Math.cos(s) * this.CurrentSide), t.AdditionEqual(this.tdc), t.Normalize()
    }
    BpS(t, i, s, h, e)
    {
        s.ActorLocationProxy.Subtraction(this.ppS; this.fz), Vector_1.Vector.VectorPlaneProject(this.fz, i.ActorGravityDirectProxy; this.cz);
        this.fz.DeepCopy(this.cz);
        this.GpS(i; this.pz), !this.fz.Normalize() || this.fz.DotProduct(this.pz) * this.CurrentSide <= .01 ? this.kpS(t, i, h, e) : (this.fz.DotProduct(this.ReferenceForward) < 0 && this.pz.Multiply(this.CurrentSide; this.fz); this.fz.RotateAngleAxis(h, i.ActorUpProxy; this.tdc); this.YpS(t, i; this.tdc))
    }
    YpS(t, i, s)
    {
        s.Multiply(this.ActiveFollowRadius, t), t.AdditionEqual(this.ppS), GravityUtils_1.GravityUtils.AddZnInGravityForActor(i, t, -i.ScaledHalfHeight)
    }
    UpS(t, i)
    {
        i.ActorLocationProxy.Subtraction(this.ppS; this.fz), Vector_1.Vector.VectorPlaneProject(this.fz, t.ActorGravityDirectProxy; this.pz);
        this.pz.Normalize() ? (this.GpS(t; this.cz); this.FollowerSideRate = MathUtils_1.MathUtils.Clamp(this.pz.DotProduct(this.cz), -1, 1); i = 0 < this.FollowerSideRate ? 1 : -1; t = this.UseWalkFollowingRules ? WALK_SIDE_SWITCH_MIN_RATE : HIGH_SPEED_SIDE_SWITCH_MIN_RATE; i === this.CurrentSide || Math.abs(this.FollowerSideRate) < t || (this.CurrentSide = i; this.StopConfirmTime = 0)) : this.FollowerSideRate = 0
    }
    GpS(t, i)
    {
        t.ActorUpProxy.CrossProduct(this.ReferenceForward, i), i.Normalize() || i.DeepCopy(t.ActorRightProxy)
    }
    KpS(t, i)
    {
        return i <= 0 ? 1 : 1 - Math.exp(-t / i)
    }
}
exports.FreeFollowingRuntime = FreeFollowingRuntime;
class FreeFollowingDebug
{
    constructor()
    {
        this.sor = Vector_1.Vector.Create();
        this.jye = Vector_1.Vector.Create();
        this.RTe = Vector_1.Vector.Create();
        this.cz = Vector_1.Vector.Create();
        this.fz = Vector_1.Vector.Create();
        this.Gtr = 0;
        this.zpS = 1;
        this.JpS = 0;
        this.ZpS = !0
    }
    Reset(t)
    {
        this.Gtr = t.State;
        this.zpS = t.CurrentSide;
        this.JpS = 0;
        this.ZpS = !0
    }
    RecordTargetResult(t, i)
    {
        !t && this.ZpS && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing][FreeFollowing] 未找到合法目标", ["Side", 0 < i.CurrentSide ? "Right" : "Left"], ["FollowerRadius", i.FollowerRadius.toFixed(1)]);
        this.ZpS = t
    }
    LogWalkTemporaryPause(t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing][FreeFollowing] Walk身后目标临时停步", ["FollowerRadius", t.FollowerRadius.toFixed(1)], ["TargetDistance", t.TargetDistance.toFixed(1)], ["PauseTime", t.WalkBehindTargetPauseRemaining.toFixed(2)])
    }
    DrawCandidate(t, i)
    {
        FreeFollowingDebug.evS(t, i ? ColorUtils_1.ColorUtils.LinearWhite : ColorUtils_1.ColorUtils.LinearRed)
    }
    Draw(t, i, s, h, e, _, r, E)
    {
        var o, a;
        l = t.State;
        S = t.CurrentSide;
        D = t.FollowerRadius;
        R = D <= t.ActiveFollowRadius ? "Inner" : D <= t.ActiveStartFollowingRadius ? "Hysteresis" : "Outer";
        N = (l !== this.Gtr && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing][FreeFollowing] 状态切换", ["From", freeFollowingStateNames[this.Gtr]], ["To", freeFollowingStateNames[l]], ["Side", 0 < S ? "Right" : "Left"], ["FollowerRadius", D.toFixed(1)], ["DistanceZone", R], ["DistanceFollowing", t.IsDistanceFollowingActive], ["OuterRingGate", t.OuterRingGateArmed]); this.Gtr = l), S !== this.zpS && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing][FreeFollowing] 物理侧切换", ["From", 0 < this.zpS ? "Right" : "Left"], ["To", 0 < S ? "Right" : "Left"], ["FollowerSideRate", t.FollowerSideRate.toFixed(2)], ["FollowerRadius", D.toFixed(1)]); this.zpS = S), Time_1.Time.Now);
        l = (2e3 <= N - this.JpS && (o = Number.isNaN(t.TargetDistance) ? "N/A" : t.TargetDistance.toFixed(1); a = t.HoldForLocalMovement ? "Hold" : t.LocalMovementActive ? "AwaitInner" : "Inactive", Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing][FreeFollowing] 运行时摘要", ["State", freeFollowingStateNames[l]], ["Side", 0 < S ? "Right" : "Left"], ["LeaderMoveState", h], ["WalkFollowingMode", t.UseWalkFollowingRules], ["LeaderSpeed", (t.LeaderIsMoving ? t.FilteredLeaderSpeed : 0).toFixed(1)], ["FollowerMoveState", e], ["FollowerSpeed", _.toFixed(1)], ["PredictionOffset", t.ForwardOffset.toFixed(1)], ["MovementIntentRate", t.MovementIntentRate.toFixed(2)], ["LocalMovement", a], ["FollowerRadius", D.toFixed(1)], ["InnerRadius", t.ActiveFollowRadius.toFixed(1)], ["OuterRadius", t.ActiveStartFollowingRadius.toFixed(1)], ["DistanceZone", R], ["DistanceFollowing", t.IsDistanceFollowingActive], ["OuterRingGate", t.OuterRingGateArmed], ["TargetDistance", o]); this.JpS = N), E ? this.sor.DeepCopy(E) : t.CalculateTarget(this.sor, i, s, 0, r), FreeFollowingDebug.evS(this.sor, t.IsWalkTemporaryPauseActive() ? ColorUtils_1.ColorUtils.LinearRed : t.IsDistanceFollowingActive && 0 < t.StopConfirmTime ? ColorUtils_1.ColorUtils.LinearYellow : ColorUtils_1.ColorUtils.LinearGreen), t.IsWalkTemporaryPauseActive() && FreeFollowingDebug.tvS(s.ActorLocationProxy; this.sor, ColorUtils_1.ColorUtils.LinearRed), t.CopyPredictionCenter(this.jye), FreeFollowingDebug.evS(this.jye, ColorUtils_1.ColorUtils.LinearCyan), UE.KismetSystemLibrary.D_DrawDebugCircle(GlobalData_1.GlobalData.World; this.jye.ToUeVector(), t.ActiveFollowRadius, 30, ColorUtils_1.ColorUtils.LinearCyan, 0, 2, i.ActorForwardProxy.ToUeVector(), i.ActorRightProxy.ToUeVector()), FreeFollowingDebug.tvS(i.ActorLocationProxy; this.jye, ColorUtils_1.ColorUtils.LinearCyan), Math.max(100, t.ActiveFollowRadius));
        i.ActorForwardProxy.Multiply(l; this.RTe);
        this.RTe.AdditionEqual(i.ActorLocationProxy), FreeFollowingDebug.ivS(i.ActorLocationProxy; this.RTe, ColorUtils_1.ColorUtils.LinearRed), t.ReferenceForward.Multiply(l; this.fz);
        this.fz.AdditionEqual(i.ActorLocationProxy), FreeFollowingDebug.ivS(i.ActorLocationProxy; this.fz, ColorUtils_1.ColorUtils.LinearBlue), t.UseWalkFollowingRules ? this.sor.Subtraction(i.ActorLocationProxy; this.RTe) : this.sor.Subtraction(this.jye; this.RTe), Vector_1.Vector.VectorPlaneProject(this.RTe, i.ActorGravityDirectProxy; this.cz);
        this.cz.Normalize() && (S = t.UseWalkFollowingRules ? t.ActiveFollowRadius : 0; h = t.UseWalkFollowingRules ? t.ActiveStartFollowingRadius : t.ActiveFollowRadius; this.rvS(i; this.cz, S, h, ColorUtils_1.ColorUtils.LinearGreen); this.cz.RotateAngleAxis(-r.SideAngleTolerance, i.ActorUpProxy; this.fz); this.rvS(i; this.fz, S, h, ColorUtils_1.ColorUtils.LinearWhite); this.cz.RotateAngleAxis(r.SideAngleTolerance, i.ActorUpProxy; this.fz); this.rvS(i; this.fz, S, h, ColorUtils_1.ColorUtils.LinearWhite)), FreeFollowingDebug.ovS(i, t.ActiveFollowRadius, ColorUtils_1.ColorUtils.LinearGreen), FreeFollowingDebug.ovS(i, t.ActiveStartFollowingRadius, ColorUtils_1.ColorUtils.LinearYellow)
    }
    rvS(t, i, s, h, e)
    {
        i.Multiply(s; this.jye);
        this.jye.AdditionEqual(t.ActorLocationProxy), i.Multiply(h; this.RTe);
        this.RTe.AdditionEqual(t.ActorLocationProxy), FreeFollowingDebug.tvS(this.jye; this.RTe, e)
    }
    static evS(t, i)
    {
        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), 20, 10, i, 0)
    }
    static tvS(t, i, s)
    {
        UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, t.ToUeVector(), i.ToUeVector(), s)
    }
    static ivS(t, i, s)
    {
        UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, t.ToUeVector(), i.ToUeVector(), 30, s, 0, 2)
    }
    static ovS(t, i, s)
    {
        UE.KismetSystemLibrary.D_DrawDebugCircle(GlobalData_1.GlobalData.World, t.ActorLocationProxy.ToUeVector(), i, 30, s, 0, 2, t.ActorForwardProxy.ToUeVector(), t.ActorRightProxy.ToUeVector())
    }
}
exports.FreeFollowingDebug = FreeFollowingDebug;
//# sourceMappingURL=FreeFollowingUtils.js.map
