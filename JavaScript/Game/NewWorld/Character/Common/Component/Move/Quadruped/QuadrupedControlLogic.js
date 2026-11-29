"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuadrupedControlLogic = void 0;
const UE = require("ue");
Time_1 = require("../../../../../../../Core/Common/Time");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
CharacterUnifiedStateTypes_1 = require("../../Abilities/CharacterUnifiedStateTypes");
MAX_DELTA_SECONDS = .08;
INPUT_ANGLE_INTERP_SPEED = 8;
INPUT_ANGLE_DEAD_ZONE = .01;
SPEED_RECOVER_INTERP_SPEED = 5;
TURN_START_ANGLE_THRESHOLD = .6;
LEAN_TURN_INTERP_SPEED = 6;
LEAN_RECOVER_INTERP_SPEED = 10;
LEAN_INTERP_TOLERANCE = .01;
PATH_LINE_MIN_INPUT_COS = .707;
class QuadrupedControlLogic
{
    constructor(t, i, s, h)
    {
        this.Hte = t;
        this.Gce = i;
        this.mBe = s;
        this.DmE = Vector_1.Vector.Create();
        this.AmE = Vector_1.Vector.Create();
        this.UmE = Vector_1.Vector.Create();
        this.BmE = [];
        this.xmE = [];
        this.nYa = !1;
        this.kmE = !1;
        this.GmE = !1;
        this.OmE = 0;
        this.pSr = 1;
        this.IDa = -1;
        this.qmE = !1;
        this.FmE = !1;
        this.NmE = 0;
        this.VmE = 0;
        this.HmE = 0;
        this.jmE = 0;
        this.$mE = 0;
        this.WmE = 0;
        this.Lo = h;
        this.Lie = t.Entity.GetComponent(229);
        this.oRe = t.Entity.GetComponent(196);
        this.zie = t.Entity.GetComponent(125);
        this.Configure(h)
    }
    get HasMoveIntent()
    {
        return this.qmE
    }
    get CanTurnAround()
    {
        return this.FmE
    }
    get FrontTurnAngle()
    {
        return this.NmE
    }
    get DesiredTurnAngleDeg()
    {
        return this.VmE
    }
    get SmoothedTurnAngle()
    {
        return this.HmE
    }
    get RawTurnAngleNormalized()
    {
        return this.jmE
    }
    get TurnStartAngle()
    {
        return this.$mE
    }
    get LeanAlpha()
    {
        return this.WmE
    }
    get ControlsInputRanges()
    {
        return this.nYa
    }
    get InputRanges()
    {
        return this.GmE ? void 0 : this.mBe.IsWalkMode ? this.BmE : this.xmE
    }
    static IsValidConfig(t)
    {
        return QuadrupedControlLogic.TCt(t.WalkInputHalfAngle, 0, 180) && QuadrupedControlLogic.TCt(t.RunInputHalfAngle, 0, 180) && QuadrupedControlLogic.TCt(t.BackwardInputThreshold, 90, 179) && t.RunInputHalfAngle <= t.BackwardInputThreshold && QuadrupedControlLogic.TCt(t.BackwardInputHalfAngle, 0, 180 - t.BackwardInputThreshold) && QuadrupedControlLogic.TCt(t.FrontAngleScale, 0, 1) && Number.isFinite(t.FrontTurnSpeed) && 0 < t.FrontTurnSpeed && Number.isFinite(t.FrontReturnSpeed) && 0 < t.FrontReturnSpeed && Number.isFinite(t.FrontNormalizeAngle) && 0 < t.FrontNormalizeAngle && Number.isFinite(t.MinTurnSpeed) && 0 <= t.MinTurnSpeed && QuadrupedControlLogic.TCt(t.SlowdownStartAngle, 0, 179) && QuadrupedControlLogic.TCt(t.MinSpeedRatio, .01, 1)
    }
    static TCt(t, i, s)
    {
        return Number.isFinite(t) && i <= t && t <= s
    }
    Configure(t)
    {
        this.Lo = t;
        this.BmE[0] = {
            PassRange: [0, 360],
            ClampRange: 180 === t.WalkInputHalfAngle ? [0, 360] : [360 - t.WalkInputHalfAngle, t.WalkInputHalfAngle]
        };
        this.xmE[0] = {
            PassRange: [360 - t.BackwardInputThreshold, t.BackwardInputThreshold],
            ClampRange: [360 - t.RunInputHalfAngle, t.RunInputHalfAngle]
        };
        this.xmE[1] = {
            PassRange: [t.BackwardInputThreshold, 360 - t.BackwardInputThreshold],
            ClampRange: [180 - t.BackwardInputHalfAngle, 180 + t.BackwardInputHalfAngle]
        }
    }
    BeginUpdate()
    {
        var t = !!this.Lie?.HasTag(500869503);
        (this.GmE = t) && (this.FmE = !1; this.HmE = 0; this.jmE = 0; this.$mE = 0);
        this.kmE = !1;
        this.DmE.Reset();
        this.nYa = this.Hte.IsAutonomousProxy && this.mBe.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && this.Gce.CanResponseInput() && !this.Gce.MoveController.IsMoving() && !this.Hte.UseControllerRotation;
        this.nYa && this.Gce.CanUpdateMovingRotation() || (this.nYa = !1; this.KmE(); this.Gce.SetQuadrupedSpeedRatio(1))
    }
    CaptureInput(t, i)
    {
        this.nYa && 0 === i && (this.DmE.DeepCopy(t); this.kmE = !0)
    }
    EndUpdate(t)
    {
        var i, s, h, e;
        this.IDa !== Time_1.Time.Frame && (this.IDa = Time_1.Time.Frame; this.WmE = UE.KuroInteractionDistanceLib.SmoothInterpTo(this.WmE; this.GmE ? 0 : 1, Math.max(.001 * t, 0); this.GmE ? LEAN_TURN_INTERP_SPEED : LEAN_RECOVER_INTERP_SPEED, LEAN_INTERP_TOLERANCE); this.nYa) && (t = MathUtils_1.MathUtils.Clamp(.001 * t, 0, MAX_DELTA_SECONDS); i = this.Gce.GravityUp ?? Vector_1.Vector.UpVectorProxy; this.AmE.DeepCopy(this.DmE); e = this.AmE.DotProduct(i); this.AmE.Set(this.AmE.X - i.X * e; this.AmE.Y - i.Y * e; this.AmE.Z - i.Z * e); this.qmE = this.kmE && this.AmE.Normalize(); s = !0 === (this.zie?.CurrentSplineMoveParams)?.OnlyForward; this.qmE && s && (h = this.zie.SplineDirection, "PathLine" === this.zie.CurrentSplineMoveType ? h.IsNearlyZero() || this.AmE.DotProduct(h) < PATH_LINE_MIN_INPUT_COS ? this.qmE = !1 : this.AmE.DeepCopy(h) : this.AmE.DeepCopy(this.Hte.InputDirectProxy)); e = this.AmE.DotProduct(i); this.AmE.Set(this.AmE.X - i.X * e; this.AmE.Y - i.Y * e; this.AmE.Z - i.Z * e); this.qmE = this.qmE && this.AmE.Normalize(); this.UmE.DeepCopy(this.Hte.ActorForwardProxy); e = this.UmE.DotProduct(i); this.UmE.Set(this.UmE.X - i.X * e; this.UmE.Y - i.Y * e; this.UmE.Z - i.Z * e); this.qmE = this.qmE && this.UmE.Normalize(); this.VmE = this.qmE ? MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(this.UmE; this.AmE, i) : 0; this.FmE = this.qmE && !s && !this.GmE; this.jmE = this.FmE ? this.VmE / 180 : 0; h = this.jmE; this.FmE ? this.HmE = Math.abs(h) > Math.abs(this.HmE) ? h : MathUtils_1.MathUtils.InterpTo(this.HmE, h, t, INPUT_ANGLE_INTERP_SPEED) : this.HmE = 0, Math.abs(this.HmE) < INPUT_ANGLE_DEAD_ZONE && (this.HmE = 0); e = this.mBe.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Walk || this.mBe.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.WalkStop; this.$mE = this.FmE && (e || Math.abs(this.HmE) >= TURN_START_ANGLE_THRESHOLD) ? this.HmE : 0; i = this.qmE && !this.GmE && this.Gce.Speed >= this.Lo.MinTurnSpeed ? this.VmE * this.Lo.FrontAngleScale : 0; s = Math.abs(i) <= Math.abs(this.OmE) ? this.Lo.FrontReturnSpeed : this.Lo.FrontTurnSpeed; this.OmE = MathUtils_1.MathUtils.InterpConstantTo(this.OmE, i, t, s); this.NmE = MathUtils_1.MathUtils.Clamp(this.OmE / this.Lo.FrontNormalizeAngle, -.5, .5), !this.qmE || this.GmE || !0 === this.oRe?.HasKuroRootMotion ? this.pSr = 1 : (h = MathUtils_1.MathUtils.Clamp((Math.abs(this.VmE) - this.Lo.SlowdownStartAngle) / (180 - this.Lo.SlowdownStartAngle), 0, 1); e = 1 - (1 - this.Lo.MinSpeedRatio) * h; this.pSr = e < this.pSr ? e : MathUtils_1.MathUtils.InterpTo(this.pSr, e, t, SPEED_RECOVER_INTERP_SPEED)); this.Gce.SetQuadrupedSpeedRatio(this.pSr))
    }
    KmE()
    {
        this.qmE = !1;
        this.FmE = !1;
        this.NmE = 0;
        this.VmE = 0;
        this.HmE = 0;
        this.jmE = 0;
        this.$mE = 0;
        this.OmE = 0;
        this.pSr = 1
    }
    ResetRuntimeState()
    {
        this.nYa = !1;
        this.GmE = !1;
        this.kmE = !1;
        this.DmE.Reset();
        this.AmE.Reset();
        this.UmE.Reset();
        this.IDa = -1;
        this.WmE = 0;
        this.KmE();
        this.Gce.SetQuadrupedSpeedRatio(1)
    }
}
exports.QuadrupedControlLogic = QuadrupedControlLogic;
//# sourceMappingURL=QuadrupedControlLogic.js.map
