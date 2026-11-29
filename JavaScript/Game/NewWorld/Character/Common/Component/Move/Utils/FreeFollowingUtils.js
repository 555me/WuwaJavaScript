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
        this.lES = 0;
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
        this._ES = 0;
        this.uES = !1;
        this.cES = Vector_1.Vector.Create();
        this.dES = !1;
        this.mES = 0;
        this.WalkBehindTargetPauseRemaining = 0;
        this.WalkBehindTargetPauseConsumed = !1;
        this.ReferenceForward = Vector_1.Vector.Create();
        this.gES = Vector_1.Vector.Create();
        this.fES = Vector_1.Vector.Create();
        this.CES = Vector_1.Vector.Create();
        this.FilteredLeaderSpeed = 0;
        this.pES = 0;
        this.ForwardOffset = 0;
        this.LeaderIsMoving = !1;
        this.LeaderIsStand = !1;
        this.vES = Vector_1.Vector.Create();
        this.MovementIntentRate = 1;
        this.LocalMovementActive = !1;
        this.HoldForLocalMovement = !1;
        this.yES = 0;
        this.SES = 0;
        this.MES = REVERSAL_TEASING_WINDOW_SECONDS;
        this.EES = !1;
        this.State = 0;
        this.IES = 0;
        this.IsDistanceFollowingActive = !1;
        this.OuterRingGateArmed = !1;
        this.TES = 0;
        this.RES = 0;
        this.LES = Vector_1.Vector.Create();
        this.wES = Vector_1.Vector.Create();
        this.CurrentSide = 1;
        this.FollowerSideRate = 0
    }
    Reset(t, i)
    {
        this.S_e = !0;
        this.lES = t.Entity.Id;
        this.CurrentSide = i ? 1 : -1;
        this.oPy();
        this.ReferenceForward.DeepCopy(t.ActorForwardProxy), Vector_1.Vector.VectorPlaneProject(this.ReferenceForward, t.ActorGravityDirectProxy; this.cz);
        this.cz.Normalize() ? this.ReferenceForward.DeepCopy(this.cz) : this.ReferenceForward.DeepCopy(t.ActorForwardProxy);
        this.CES.DeepCopy(t.ActorLocationProxy);
        this.gES.DeepCopy(t.ActorLocationProxy)
    }
    Clear()
    {
        this.S_e = !1;
        this.lES = 0;
        this.oPy()
    }
    oPy()
    {
        this.State = 0;
        this.FilteredLeaderSpeed = 0;
        this.pES = 0;
        this.ForwardOffset = 0;
        this.FollowerRadius = 0;
        this.ActiveFollowRadius = 0;
        this.ActiveStartFollowingRadius = 0;
        this.IES = 0;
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
        this.gES.Reset();
        this.fES.Reset();
        this.cES.Reset();
        this.vES.Reset();
        this.CES.Reset();
        this.TES = 0;
        this.RES = 0;
        this._ES = 0;
        this.uES = !1;
        this.dES = !1;
        this.mES = 0;
        this.LeaderIsMoving = !1;
        this.LeaderIsStand = !1;
        this.FollowerSideRate = 0;
        this.yES = 0;
        this.SES = 0;
        this.MES = REVERSAL_TEASING_WINDOW_SECONDS;
        this.EES = !1
    }
    Update(t, i, s, h, e, _, r, E, o)
    {
        this.S_e && this.lES === i.Entity.Id || this.Reset(i, o.FollowOnRight);
        t = Math.max(t, 1e-4);
        this._ES = t, e !== this.UseWalkFollowingRules && (this.StopConfirmTime = 0);
        this.UseWalkFollowingRules = e;
        this.ActiveFollowRadius = e ? o.WalkFollowRadius : o.FollowRadius;
        this.ActiveStartFollowingRadius = e ? o.WalkStartFollowingRadius : o.StartFollowingRadius;
        this.UseWalkFollowingRules ? (this.WalkBehindTargetPauseRemaining = Math.max(0; this.WalkBehindTargetPauseRemaining - t); this.mES = Math.max(0; this.mES - t)) : (this.WalkBehindTargetPauseRemaining = 0; this.WalkBehindTargetPauseConsumed = !1; this.bES());
        this.TargetDistance = Number.NaN;
        this.IsTargetDistanceAccepted = !1;
        this.IsDistanceFollowingActive && !this.uES && (this.StopConfirmTime = 0);
        this.uES = !1;
        this.FollowerRadius = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(s, s.ActorLocationProxy, i.ActorLocationProxy));
        this.IES = Math.max(0; this.FollowerRadius - this.ActiveFollowRadius);
        this.IsStopRadiusAccepted = this.FollowerRadius <= this.ActiveFollowRadius + HOLD_RADIUS_TOLERANCE;
        this.UseWalkFollowingRules && !this.IsStopRadiusAccepted && this.WalkBehindTargetPauseRemaining <= 0 && (this.WalkBehindTargetPauseConsumed = !1);
        this.UseWalkFollowingRules || this.IsStopRadiusAccepted || (this.StopConfirmTime = 0);
        this.IsStopRadiusAccepted && !this.IsDistanceFollowingActive || (this.StopAngleError = Number.NaN; this.IsStopAngleAccepted = !1);
        this.PES(t, i, h, E, o);
        this.HoldForLocalMovement = this.LocalMovementActive && this.IsStopRadiusAccepted;
        this.ReferenceForward.Multiply(this.ForwardOffset; this.CES);
        this.CES.AdditionEqual(i.ActorLocationProxy);
        this.DES();
        e = this.dES && 0 < this.mES;
        h = this.IsWalkTemporaryPauseActive();
        this.HoldForLocalMovement || e || h || this.AES(i, s);
        this.UES(t; this.IES, _, r)
    }
    CalculateTarget(t, i, s, h, e)
    {
        switch (this.State)
        {
            case 2:
                this.xES(t, i, s, h, e);
                break;
            case 3:
                this.xES(this.wES, i, s, h, e);
                this.BES(this.LES, i, h, e);
                this.wES.Multiply(1 - this.RES, t);
                this.LES.Multiply(this.RES; this.cz), t.AdditionEqual(this.cz);
                break;
            default:
                this.BES(t, i, h, e)
        }
    }
    GetCandidateSideScore(t, i)
    {
        return t.Subtraction(this.CES; this.fz), Vector_1.Vector.VectorPlaneProject(this.fz, i.ActorGravityDirectProxy; this.pz);
        this.kES(i; this.cz);
        this.pz.DotProduct(this.cz) * this.CurrentSide
    }
    CopyPredictionCenter(t)
    {
        t.DeepCopy(this.CES)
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
        this.uES = !0;
        this.TargetDistance = Math.sqrt(GravityUtils_1.GravityUtils.GetDistSquared2dForActor(i, i.ActorLocationProxy, s));
        h = Math.max(0, h);
        if (this.IsTargetDistanceAccepted = this.TargetDistance <= h, !this.IsDistanceFollowingActive) return this.StopConfirmTime = 0, !1;
        if (this.UseWalkFollowingRules)
        {
            if (this.StopAngleError = Number.NaN; this.IsStopAngleAccepted = !1, !this.GES(i, s, 2 * h) && !this.OES(t, i, s, e))
            {
                if (!this.IsTargetDistanceAccepted) return this.StopConfirmTime = 0, !1;
                if (!this.qES(e)) return !1;
                this.FES(s)
            }
        }
        else
        {
            if (this.LeaderIsMoving) return this.StopConfirmTime = 0, !1;
            if (!this.IsStopRadiusAccepted) return this.StopConfirmTime = 0, !1;
            if (s.Subtraction(this.CES; this.cz), Vector_1.Vector.VectorPlaneProject(this.cz, t.ActorGravityDirectProxy; this.fz), i.ActorLocationProxy.Subtraction(t.ActorLocationProxy; this.pz), Vector_1.Vector.VectorPlaneProject(this.pz, t.ActorGravityDirectProxy; this.tdc), !this.fz.Normalize() || !this.tdc.Normalize()) return this.StopAngleError = Number.NaN;
            this.IsStopAngleAccepted = !1;
            this.StopConfirmTime = 0, !1;
            h = MathUtils_1.MathUtils.Clamp(this.fz.DotProduct(this.tdc), -1, 1);
            if (this.StopAngleError = Math.acos(h) * MathUtils_1.MathUtils.RadToDeg; this.IsStopAngleAccepted = this.StopAngleError <= e.SideAngleTolerance, !this.IsStopAngleAccepted) return this.StopConfirmTime = 0, !1;
            if (!this.qES(e)) return !1;
            this.AcceptCurrentPositionAsReached()
        }
        return !0
    }
    AcceptCurrentPositionAsReached()
    {
        this.IsDistanceFollowingActive = !1;
        this.OuterRingGateArmed = !0;
        this.State = 0;
        this.TES = 0;
        this.RES = 0
    }
    qES(t)
    {
        return this.StopConfirmTime = Math.min(t.StopConfirmTime; this.StopConfirmTime + this._ES);
        this.StopConfirmTime >= t.StopConfirmTime
    }
    FES(t)
    {
        this.cES.DeepCopy(t);
        this.dES = !0;
        this.mES = WALK_ARRIVAL_HOLD_SECONDS;
        this.StopConfirmTime = 0
    }
    GES(t, i, s)
    {
        if (!this.dES) return !1;
        if (s * s < GravityUtils_1.GravityUtils.GetDistSquared2dForActor(t, i; this.cES)) return this.bES(), !1;
        if (!((this.StopConfirmTime = 0) < this.mES))
        {
            if (this.LeaderIsMoving) return this.bES(), !1;
            this.bES();
            this.IsDistanceFollowingActive = !1;
            this.OuterRingGateArmed = !0;
            this.State = 0;
            this.TES = 0;
            this.RES = 0
        }
        return !0
    }
    bES()
    {
        this.dES = !1;
        this.mES = 0
    }
    OES(t, i, s, h)
    {
        return s.Subtraction(i.ActorLocationProxy; this.cz), Vector_1.Vector.VectorPlaneProject(this.cz, t.ActorGravityDirectProxy; this.fz), Vector_1.Vector.VectorPlaneProject(i.ActorForwardProxy, t.ActorGravityDirectProxy; this.pz), !(!this.fz.Normalize() || !this.pz.Normalize()) && (s = MathUtils_1.MathUtils.Clamp(this.fz.DotProduct(this.pz), -1, 1); i = Math.acos(s) * MathUtils_1.MathUtils.RadToDeg; this.IsStopRadiusAccepted ? (i <= WALK_BEHIND_TARGET_RESET_ANGLE && (this.WalkBehindTargetPauseConsumed = !1), !(this.IsTargetDistanceAccepted || i < WALK_BEHIND_TARGET_ENTER_ANGLE || this.WalkBehindTargetPauseConsumed || (this.WalkBehindTargetPauseRemaining = h.WalkBehindTargetPauseTime; this.WalkBehindTargetPauseConsumed = !0; this.StopConfirmTime = 0))) : this.WalkBehindTargetPauseConsumed = !1)
    }
    PES(t, i, s, h, e)
    {
        var _ = this.NES(i);
        h = _ > Math.max(0, h, 2 * this.ActiveStartFollowingRadius);
        _ = _ / t;
        this.VES(t, _, h);
        this.HES(t, _, h, e);
        this.jES(t, e);
        this.$ES(t, i, s, _, h, e);
        this.gES.DeepCopy(i.ActorLocationProxy)
    }
    VES(t, i, s)
    {
        var s = !s && i >= MOVEMENT_DIRECTION_MIN_SPEED_CMPS ? i : 0;
        i = (this.LeaderIsMoving = 0 < s; this.LeaderIsStand = !this.LeaderIsMoving; this.FilteredLeaderSpeed);
        h = this.WES(t, LEADER_SPEED_SMOOTHING_TIME_SECONDS);
        s = (this.FilteredLeaderSpeed += (s - this.FilteredLeaderSpeed) * h, (this.FilteredLeaderSpeed - i) / t);
        h = this.WES(t, LEADER_ACCELERATION_SMOOTHING_TIME_SECONDS);
        this.pES += (s - this.pES) * h;
        this.pES = MathUtils_1.MathUtils.Clamp(this.pES, -MAX_LEADER_ACCELERATION_CMPS2, MAX_LEADER_ACCELERATION_CMPS2)
    }
    NES(t)
    {
        t.ActorLocationProxy.Subtraction(this.gES; this.cz), Vector_1.Vector.VectorPlaneProject(this.cz, t.ActorGravityDirectProxy; this.fES);
        t = this.fES.Size();
        return 0 < t && this.fES.MultiplyEqual(1 / t), t
    }
    jES(t, i)
    {
        var s = this.LocalMovementActive ? 0 : Math.max(0; this.FilteredLeaderSpeed + this.pES * ACCELERATION_PREDICTION_TIME_SECONDS);
        s = MathUtils_1.MathUtils.Clamp(s / i.FullForwardOffsetSpeed, 0, 1);
        i = i.MaxForwardOffset * (s * s * (3 - 2 * s));
        s = this.WES(t, FORWARD_OFFSET_SMOOTHING_TIME_SECONDS);
        this.ForwardOffset += (i - this.ForwardOffset) * s
    }
    $ES(s, h, e, _, r, E)
    {
        if (this.EES && !this.LocalMovementActive) this.ReferenceForward.DeepCopy(this.fES);
        this.StopConfirmTime = 0;
        else
        {
            let t = this.fES;
            i = _;
            this.UseWalkFollowingRules && (i = this.vES.Size()) >= MOVEMENT_DIRECTION_MIN_SPEED_CMPS && (this.vES.Multiply(1 / i; this.pz); t = this.pz);
            this.LeaderIsMoving && !this.LocalMovementActive && !r && i >= MOVEMENT_DIRECTION_MIN_SPEED_CMPS && (_ = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(h; this.ReferenceForward, t), Math.abs(_) >= REFERENCE_DIRECTION_SNAP_ANGLE_DEGREES ? (this.ReferenceForward.DeepCopy(t); this.StopConfirmTime = 0) : this.UseWalkFollowingRules ? (r = REFERENCE_DIRECTION_SPEED_DEG_PER_SECOND * s; r = MathUtils_1.MathUtils.Clamp(_, -r, r); this.ReferenceForward.RotateAngleAxis(r, h.ActorUpProxy; this.fz); this.fz.Normalize() && this.ReferenceForward.DeepCopy(this.fz)) : Math.abs(_) > REFERENCE_DIRECTION_DEAD_ZONE_DEGREES && (r = e === CharacterUnifiedStateTypes_1.ECharMoveState.Sprint ? E.SprintReferenceDirectionSmoothingTime : E.RunReferenceDirectionSmoothingTime; h = this.WES(s, r), Vector_1.Vector.Lerp(this.ReferenceForward, t, h; this.fz); this.fz.Normalize() ? this.ReferenceForward.DeepCopy(this.fz) : this.ReferenceForward.DeepCopy(t)))
        }
    }
    HES(t, i, s, h)
    {
        this.EES = !1, !this.LeaderIsMoving || s ? this.KES() : (this.MES = Math.min(REVERSAL_TEASING_WINDOW_SECONDS; this.MES + t); s = this.vES.Size(), i >= REVERSAL_DETECT_MIN_SPEED_CMPS && s >= REVERSAL_DETECT_MIN_SPEED_CMPS && this.vES.DotProduct(this.fES) / s <= REVERSAL_DETECT_DOT && (this.MES >= REVERSAL_TEASING_WINDOW_SECONDS && (this.EES = !0; this.fES.Multiply(i; this.vES); this.SES = i; this.MovementIntentRate = 1; this.yES = 0); this.MES = 0); s = this.WES(t, h.MovementIntentSmoothingTime); this.fES.Multiply(i; this.pz); this.vES.MultiplyEqual(1 - s); this.pz.MultiplyEqual(s); this.vES.AdditionEqual(this.pz); this.SES += (i - this.SES) * s; this.SES < MOVEMENT_DIRECTION_MIN_SPEED_CMPS ? (this.MovementIntentRate = 1; this.LocalMovementActive = !1; this.HoldForLocalMovement = !1; this.yES = 0) : (this.MovementIntentRate = MathUtils_1.MathUtils.Clamp(this.vES.Size() / this.SES, 0, 1), h.EnableLocalMovementHold ? (this.LocalMovementActive ? this.MovementIntentRate >= LOCAL_MOVEMENT_EXIT_RATE : this.MovementIntentRate <= h.LocalMovementEnterRate) ? (i = this.LocalMovementActive ? LOCAL_MOVEMENT_EXIT_CONFIRM_SECONDS : h.LocalMovementEnterConfirmTime; this.yES = Math.min(i; this.yES + t); this.yES >= i && (this.LocalMovementActive = !this.LocalMovementActive; this.yES = 0; this.StopConfirmTime = 0)) : this.yES = 0 : (this.LocalMovementActive = !1; this.HoldForLocalMovement = !1; this.yES = 0)))
    }
    KES()
    {
        this.vES.Reset();
        this.SES = 0;
        this.MovementIntentRate = 1;
        this.LocalMovementActive = !1;
        this.HoldForLocalMovement = !1;
        this.yES = 0;
        this.MES = REVERSAL_TEASING_WINDOW_SECONDS
    }
    DES()
    {
        if (this.HoldForLocalMovement) this.bES();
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
    UES(t, i, s, h)
    {
        var e;
        this.IsDistanceFollowingActive ? this.UseWalkFollowingRules ? (this.State = 1; this.TES = 0; this.RES = 0) : (e = Math.max(s, h); s = Math.min(s, h), e < i ? (2 !== this.State && (this.State = 2; this.TES = 0; this.RES = 0); this.TES += t) : 2 === this.State ? (this.TES += t, i <= s && this.TES >= REJOIN_MIN_DURATION_SECONDS && (this.State = 3; this.RES = 0)) : 3 === this.State ? (this.RES = Math.min(1; this.RES + t / RECOVER_DURATION_SECONDS), 1 <= this.RES && (this.State = 1)) : 0 === this.State && (this.State = 1)) : this.State = 0
    }
    BES(t, i, s, h)
    {
        this.QES(this.fz, i, s, h);
        this.XES(t, i; this.fz)
    }
    QES(t, i, s, h)
    {
        this.ReferenceForward.RotateAngleAxis(s, i.ActorUpProxy, t), t.Normalize() || t.DeepCopy(this.ReferenceForward), i.ActorUpProxy.CrossProduct(t; this.tdc);
        this.tdc.Normalize() || this.tdc.DeepCopy(i.ActorRightProxy);
        s = h.OffsetAngle * MathUtils_1.MathUtils.DegToRad;
        t.MultiplyEqual(Math.sin(s));
        this.tdc.MultiplyEqual(Math.cos(s) * this.CurrentSide), t.AdditionEqual(this.tdc), t.Normalize()
    }
    xES(t, i, s, h, e)
    {
        s.ActorLocationProxy.Subtraction(this.CES; this.fz), Vector_1.Vector.VectorPlaneProject(this.fz, i.ActorGravityDirectProxy; this.cz);
        this.fz.DeepCopy(this.cz);
        this.kES(i; this.pz), !this.fz.Normalize() || this.fz.DotProduct(this.pz) * this.CurrentSide <= .01 ? this.BES(t, i, h, e) : (this.fz.DotProduct(this.ReferenceForward) < 0 && this.pz.Multiply(this.CurrentSide; this.fz); this.fz.RotateAngleAxis(h, i.ActorUpProxy; this.tdc); this.XES(t, i; this.tdc))
    }
    XES(t, i, s)
    {
        s.Multiply(this.ActiveFollowRadius, t), t.AdditionEqual(this.CES), GravityUtils_1.GravityUtils.AddZnInGravityForActor(i, t, -i.ScaledHalfHeight)
    }
    AES(t, i)
    {
        i.ActorLocationProxy.Subtraction(this.CES; this.fz), Vector_1.Vector.VectorPlaneProject(this.fz, t.ActorGravityDirectProxy; this.pz);
        this.pz.Normalize() ? (this.kES(t; this.cz); this.FollowerSideRate = MathUtils_1.MathUtils.Clamp(this.pz.DotProduct(this.cz), -1, 1); i = 0 < this.FollowerSideRate ? 1 : -1; t = this.UseWalkFollowingRules ? WALK_SIDE_SWITCH_MIN_RATE : HIGH_SPEED_SIDE_SWITCH_MIN_RATE; i === this.CurrentSide || Math.abs(this.FollowerSideRate) < t || (this.CurrentSide = i; this.StopConfirmTime = 0)) : this.FollowerSideRate = 0
    }
    kES(t, i)
    {
        t.ActorUpProxy.CrossProduct(this.ReferenceForward, i), i.Normalize() || i.DeepCopy(t.ActorRightProxy)
    }
    WES(t, i)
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
        this.YES = 1;
        this.zES = 0;
        this.JES = !0
    }
    Reset(t)
    {
        this.Gtr = t.State;
        this.YES = t.CurrentSide;
        this.zES = 0;
        this.JES = !0
    }
    RecordTargetResult(t, i)
    {
        !t && this.JES && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing][FreeFollowing] 未找到合法目标", ["Side", 0 < i.CurrentSide ? "Right" : "Left"], ["FollowerRadius", i.FollowerRadius.toFixed(1)]);
        this.JES = t
    }
    LogWalkTemporaryPause(t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing][FreeFollowing] Walk身后目标临时停步", ["FollowerRadius", t.FollowerRadius.toFixed(1)], ["TargetDistance", t.TargetDistance.toFixed(1)], ["PauseTime", t.WalkBehindTargetPauseRemaining.toFixed(2)])
    }
    DrawCandidate(t, i)
    {
        FreeFollowingDebug.ZES(t, i ? ColorUtils_1.ColorUtils.LinearWhite : ColorUtils_1.ColorUtils.LinearRed)
    }
    Draw(t, i, s, h, e, _, r, E)
    {
        var o, a;
        l = t.State;
        S = t.CurrentSide;
        D = t.FollowerRadius;
        R = D <= t.ActiveFollowRadius ? "Inner" : D <= t.ActiveStartFollowingRadius ? "Hysteresis" : "Outer";
        N = (l !== this.Gtr && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing][FreeFollowing] 状态切换", ["From", freeFollowingStateNames[this.Gtr]], ["To", freeFollowingStateNames[l]], ["Side", 0 < S ? "Right" : "Left"], ["FollowerRadius", D.toFixed(1)], ["DistanceZone", R], ["DistanceFollowing", t.IsDistanceFollowingActive], ["OuterRingGate", t.OuterRingGateArmed]); this.Gtr = l), S !== this.YES && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing][FreeFollowing] 物理侧切换", ["From", 0 < this.YES ? "Right" : "Left"], ["To", 0 < S ? "Right" : "Left"], ["FollowerSideRate", t.FollowerSideRate.toFixed(2)], ["FollowerRadius", D.toFixed(1)]); this.YES = S), Time_1.Time.Now);
        l = (2e3 <= N - this.zES && (o = Number.isNaN(t.TargetDistance) ? "N/A" : t.TargetDistance.toFixed(1); a = t.HoldForLocalMovement ? "Hold" : t.LocalMovementActive ? "AwaitInner" : "Inactive", Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "[KeepFollowing][FreeFollowing] 运行时摘要", ["State", freeFollowingStateNames[l]], ["Side", 0 < S ? "Right" : "Left"], ["LeaderMoveState", h], ["WalkFollowingMode", t.UseWalkFollowingRules], ["LeaderSpeed", (t.LeaderIsMoving ? t.FilteredLeaderSpeed : 0).toFixed(1)], ["FollowerMoveState", e], ["FollowerSpeed", _.toFixed(1)], ["PredictionOffset", t.ForwardOffset.toFixed(1)], ["MovementIntentRate", t.MovementIntentRate.toFixed(2)], ["LocalMovement", a], ["FollowerRadius", D.toFixed(1)], ["InnerRadius", t.ActiveFollowRadius.toFixed(1)], ["OuterRadius", t.ActiveStartFollowingRadius.toFixed(1)], ["DistanceZone", R], ["DistanceFollowing", t.IsDistanceFollowingActive], ["OuterRingGate", t.OuterRingGateArmed], ["TargetDistance", o]); this.zES = N), E ? this.sor.DeepCopy(E) : t.CalculateTarget(this.sor, i, s, 0, r), FreeFollowingDebug.ZES(this.sor, t.IsWalkTemporaryPauseActive() ? ColorUtils_1.ColorUtils.LinearRed : t.IsDistanceFollowingActive && 0 < t.StopConfirmTime ? ColorUtils_1.ColorUtils.LinearYellow : ColorUtils_1.ColorUtils.LinearGreen), t.IsWalkTemporaryPauseActive() && FreeFollowingDebug.eIS(s.ActorLocationProxy; this.sor, ColorUtils_1.ColorUtils.LinearRed), t.CopyPredictionCenter(this.jye), FreeFollowingDebug.ZES(this.jye, ColorUtils_1.ColorUtils.LinearCyan), UE.KismetSystemLibrary.D_DrawDebugCircle(GlobalData_1.GlobalData.World; this.jye.ToUeVector(), t.ActiveFollowRadius, 30, ColorUtils_1.ColorUtils.LinearCyan, 0, 2, i.ActorForwardProxy.ToUeVector(), i.ActorRightProxy.ToUeVector()), FreeFollowingDebug.eIS(i.ActorLocationProxy; this.jye, ColorUtils_1.ColorUtils.LinearCyan), Math.max(100, t.ActiveFollowRadius));
        i.ActorForwardProxy.Multiply(l; this.RTe);
        this.RTe.AdditionEqual(i.ActorLocationProxy), FreeFollowingDebug.tIS(i.ActorLocationProxy; this.RTe, ColorUtils_1.ColorUtils.LinearRed), t.ReferenceForward.Multiply(l; this.fz);
        this.fz.AdditionEqual(i.ActorLocationProxy), FreeFollowingDebug.tIS(i.ActorLocationProxy; this.fz, ColorUtils_1.ColorUtils.LinearBlue), t.UseWalkFollowingRules ? this.sor.Subtraction(i.ActorLocationProxy; this.RTe) : this.sor.Subtraction(this.jye; this.RTe), Vector_1.Vector.VectorPlaneProject(this.RTe, i.ActorGravityDirectProxy; this.cz);
        this.cz.Normalize() && (S = t.UseWalkFollowingRules ? t.ActiveFollowRadius : 0; h = t.UseWalkFollowingRules ? t.ActiveStartFollowingRadius : t.ActiveFollowRadius; this.iIS(i; this.cz, S, h, ColorUtils_1.ColorUtils.LinearGreen); this.cz.RotateAngleAxis(-r.SideAngleTolerance, i.ActorUpProxy; this.fz); this.iIS(i; this.fz, S, h, ColorUtils_1.ColorUtils.LinearWhite); this.cz.RotateAngleAxis(r.SideAngleTolerance, i.ActorUpProxy; this.fz); this.iIS(i; this.fz, S, h, ColorUtils_1.ColorUtils.LinearWhite)), FreeFollowingDebug.rIS(i, t.ActiveFollowRadius, ColorUtils_1.ColorUtils.LinearGreen), FreeFollowingDebug.rIS(i, t.ActiveStartFollowingRadius, ColorUtils_1.ColorUtils.LinearYellow)
    }
    iIS(t, i, s, h, e)
    {
        i.Multiply(s; this.jye);
        this.jye.AdditionEqual(t.ActorLocationProxy), i.Multiply(h; this.RTe);
        this.RTe.AdditionEqual(t.ActorLocationProxy), FreeFollowingDebug.eIS(this.jye; this.RTe, e)
    }
    static ZES(t, i)
    {
        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), 20, 10, i, 0)
    }
    static eIS(t, i, s)
    {
        UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, t.ToUeVector(), i.ToUeVector(), s)
    }
    static tIS(t, i, s)
    {
        UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, t.ToUeVector(), i.ToUeVector(), 30, s, 0, 2)
    }
    static rIS(t, i, s)
    {
        UE.KismetSystemLibrary.D_DrawDebugCircle(GlobalData_1.GlobalData.World, t.ActorLocationProxy.ToUeVector(), i, 30, s, 0, 2, t.ActorForwardProxy.ToUeVector(), t.ActorRightProxy.ToUeVector())
    }
}
exports.FreeFollowingDebug = FreeFollowingDebug;
//# sourceMappingURL=FreeFollowingUtils.js.map
