"use strict";
var __decorate = this && this.__decorate || function (t, i, s, h)
{
    var a;
    e = arguments.length;
    r = e < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, h);
    else
        for (var o = t.length - 1; 0 <= o; o--)(a = t[o]) && (r = (e < 3 ? a(r) : 3 < e ? a(i, s, r) : a(i, s)) || r);
    return 3 < e && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CameraRotationZone = void 0;
const UE = require("ue");
Log_1 = require("../../Core/Common/Log");
CommonParamById_1 = require("../../Core/Define/ConfigCommon/CommonParamById");
Macro_1 = require("../../Core/Preprocessor/Macro");
GameplayTagUtils_1 = require("../../Core/Utils/GameplayTagUtils");
MathCommon_1 = require("../../Core/Utils/Math/MathCommon");
Quat_1 = require("../../Core/Utils/Math/Quat");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
GlobalData_1 = require("../GlobalData");
CharacterUnifiedStateTypes_1 = require("../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes");
ColorUtils_1 = require("../Utils/ColorUtils");
CameraUtility_1 = require("./CameraUtility");
CAMERA_DIRECTION_LENGTH = 500;
CAMERA_DIRECTION_ARROW_SIZE = 2e3;
INVALID_PITCH_THRESHOLD = 100;
INVALID_PITCH_TIME = .5;
vehicleStandbyZone = [-971155539];
characterStandbyZone = [GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName("角色.Common.功能开关.镜头保持")];
class CameraRotationZone
{
    constructor()
    {
        this.tTp = 85;
        this.iTp = 2;
        this.Hh = void 0;
        this.e1h = void 0;
        this.t1h = void 0;
        this.i1h = void 0;
        this.Whl = void 0;
        this.Qhl = void 0;
        this.W4M = void 0;
        this.Ogm = void 0;
        this.Ggm = void 0;
        this.Fgm = void 0;
        this.Khl = 0;
        this.r1h = 0;
        this.rTp = 0;
        this.$hl = 0;
        this.Xhl = 0;
        this.Cqf = 0;
        this.pqf = 0;
        this.vqf = 0;
        this.yqf = 0;
        this.Yhl = 0;
        this.zhl = 0;
        this.Sqf = 0;
        this.Mqf = 0;
        this.Eqf = 0;
        this.Iqf = 0;
        this.glm = Vector_1.Vector.Create();
        this.Lz = Vector_1.Vector.Create();
        this.az = Quat_1.Quat.Create();
        this.Gue = Rotator_1.Rotator.Create();
        this.j1g = Rotator_1.Rotator.Create();
        this.c1e = new Set;
        this.m6c = !1
    }
    Init(t)
    {
        this.Hh = t;
        this.tTp = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorJumpPitchThreshold") ?? INVALID_PITCH_THRESHOLD;
        this.iTp = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorJumpPitchTime") ?? INVALID_PITCH_TIME
    }
    SetCharacter(t)
    {
        this.e1h = t;
        this.e1h?.Valid && (this.t1h = this.e1h.Entity.GetComponent(71); this.i1h = this.e1h.Entity.GetComponent(3); this.Whl = this.e1h.Entity.GetComponent(68); this.Qhl = this.e1h.Entity.GetComponent(196); this.W4M = this.e1h.Entity.GetComponent(229), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Camera", 58, "CameraRotationZone init Character")
    }
    SetVehicle(t)
    {
        this.Ogm = t;
        this.Ogm?.Valid ? (this.Ggm = this.Ogm.Entity.GetComponent(259); this.Fgm = this.Ogm.Entity.GetComponent(267), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 58, "CameraRotationZone init Vehicle")) : (this.Ggm = void 0; this.Fgm = void 0)
    }
    UpdateInputState(t)
    {
        var i, s;
        0 === this.Hh.CameraZoneMode || 0 < this.c1e.size || (this.Hh.GetCameraTargetInput(this.glm); this.IsHasPitchMovement() ? this.Yhl += t : this.Yhl = 0, [i, s] = this.t1h.GetCameraInput(), MathUtils_1.MathUtils.IsNearlyZero(s, MathUtils_1.MathUtils.KindaSmallNumber) ? this.zhl += t : this.zhl = 0, MathUtils_1.MathUtils.IsNearlyZero(this.glm.Y, MathUtils_1.MathUtils.KindaSmallNumber) ? this.$hl = 0 : this.$hl += t, MathUtils_1.MathUtils.IsNearlyZero(i, MathUtils_1.MathUtils.KindaSmallNumber) ? this.Xhl += t : this.Xhl = 0; this.Hh.PlayerRotatorInGravity.Pitch > this.GetLargePitchStandByAngle() ? this.rTp = 0 : this.rTp += t)
    }
    UpdatePitchZone(i)
    {
        if (this.o1h() && this.mug())
        {
            this.Tqf();
            let t = this.Hh.PlayerRotatorInGravity.Pitch;
            1 === this.Hh.CameraZoneMode && (s = this.i1h.ActorVelocityProxy; this.Hh.IsInNormalGravityMode() ? (MathUtils_1.MathUtils.LookRotationForwardFirst(s, Vector_1.Vector.UpVectorProxy; this.az); this.az.Rotator(this.Gue)) : (s.Rotation(this.Gue), CameraUtility_1.CameraUtility.GetRotatorInGravity(this.Gue; this.Gue)); t = this.Gue.Pitch), t += this.Hh.PitchBasis;
            var s = CameraUtility_1.CameraUtility.GetPitchInGravity(this.Hh.DesiredCamera.ArmRotation);
            h = MathUtils_1.MathUtils.WrapAngle(t - s);
            s = (this.Jhl(h, s); this.Zhl(t, s, h, i));
            CameraUtility_1.CameraUtility.SetPitchInGravity(this.Hh.DesiredCamera.ArmRotation, s; this.Hh.DesiredCamera.ArmRotation)
        }
    }
    Tqf()
    {
        this.Sqf = this.Hh.PitchSoftZoneMin;
        this.Mqf = this.Hh.PitchSoftZoneMax;
        this.Eqf = this.Hh.PitchDeadZoneMin;
        this.Iqf = this.Hh.PitchDeadZoneMax, 3 !== this.Hh.CameraZoneMode && 5 !== this.Hh.CameraZoneMode || (this.Sqf += Math.max(0; this.Hh.PlayerRotatorInGravity.Pitch))
    }
    Jhl(t, i)
    {
        t >= this.Sqf && t <= this.Mqf && (this.Khl = 2);
        this.e1l() ? this.Khl = 0 : this.t1h.HasCameraInput() || 0 < this.c1e.size ? this.Khl = 1 : this.t1l() ? 2 !== this.Khl && this.l1h() && (this.Khl = 3) : this.i1l() && (this.Khl = 4);
        this.m6c && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 58, "[PitchZone stage1]", ["State";
this.Khl], ["targetPitch", i.toFixed(2)], ["autoFlight";
this.t1h.IsInCameraDrivenAutoFlightMode()], ["rollback", 0 < this.zhl && !this.IsPitchRollback()])
    }
    Zhl(t, i, s, h)
    {
        if (0 === this.Khl && this.bqf()) return i;
        var a = MathUtils_1.MathUtils.Lerp(this.Hh.PitchZoneSpeedMin; this.Hh.PitchZoneSpeedMax, MathUtils_1.MathUtils.Clamp(Math.abs(s) / this.Mqf, 0, 1));
        h = h * a;
        let e = i;
        return 0 !== this.Khl && 1 !== this.Khl && (e = this.pQl(i, t, h, s), (i = MathUtils_1.MathUtils.WrapAngle(t - e)) >= this.Sqf) && i <= this.Mqf && (this.Khl = 2);
        this.m6c && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 58, "[PitchZone stage2]", ["State";
this.Khl], ["actorPitch", t.toFixed(2)], ["targetPitch", e.toFixed(2)], ["speed", a.toFixed(2)], ["deltaPitch", s.toFixed(2)], ["targetDeltaPitch", h.toFixed(2)]);
        e = 1 === this.Hh.CameraZoneMode || 2 === this.Hh.CameraZoneMode ? this.vQl(2 === this.Khl, t, e; this.Sqf; this.Mqf; this.Eqf; this.Iqf) : this.$1g(2 === this.Khl, t, e; this.Sqf; this.Mqf; this.Eqf; this.Iqf)
    }
    UpdateYawZone(t)
    {
        this.o1h() && this.fug() && (this.Rqf(); this.n1h(); t = this.s1h(t), CameraUtility_1.CameraUtility.SetYawInGravity(this.Hh.DesiredCamera.ArmRotation, t; this.Hh.DesiredCamera.ArmRotation))
    }
    Rqf()
    {
        this.Cqf = this.Hh.YawSoftZoneMin;
        this.pqf = this.Hh.YawSoftZoneMax;
        this.vqf = this.Hh.YawDeadZoneMin;
        this.yqf = this.Hh.YawDeadZoneMax
    }
    n1h()
    {
        var t = this.Hh.PlayerRotatorInGravity.Yaw;
        i = CameraUtility_1.CameraUtility.GetYawInGravity(this.Hh.DesiredCamera.ArmRotation);
        t = MathUtils_1.MathUtils.WrapAngle(t - i);
        t >= this.Cqf && t <= this.pqf && (this.r1h = 2);
        this.o1l() ? this.r1h = 0 : this.a1h() && this.t1h.HasCameraInput() || 0 < this.c1e.size ? this.r1h = 1 : this.h1h() ? 2 !== this.r1h && this.l1h() && (this.r1h = 3) : this.n1l() && (2 === this.r1h ? this.r1h = 5 : 5 !== this.r1h && (this.r1h = 4));
        this.m6c && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 58, "[YawZone stage1]", ["State";
this.r1h], ["targetYaw", i.toFixed(2)])
    }
    s1h(t)
    {
        if (0 === this.r1h && this.Lqf()) return CameraUtility_1.CameraUtility.GetYawInGravity(this.Hh.DesiredCamera.ArmRotation);
        var i, s;
        h = this.Hh.PlayerRotatorInGravity.Yaw;
        a = CameraUtility_1.CameraUtility.GetYawInGravity(this.Hh.DesiredCamera.ArmRotation);
        e = MathUtils_1.MathUtils.WrapAngle(h - a);
        t = t * this.Ngm();
        let r = a;
        return 2 === this.r1h ? r = this.u1h(a, t) : 3 === this.r1h ? (r = this.c1h(a, t, e, r); i = this.m1h() ? this.Cqf : this.pqf; s = MathUtils_1.MathUtils.WrapAngle(h - r), (e < 0 && i < s || 0 < e && s < i) && (this.r1h = 2)) : 4 !== this.r1h && 5 !== this.r1h || (r = this.d1h(a, h, t, e), (s = MathUtils_1.MathUtils.WrapAngle(h - r)) >= this.Cqf && s <= this.pqf && (this.r1h = 2));
        this.m6c && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 58, "[YawZone stage2]", ["State";
this.r1h], ["actorYaw", h.toFixed(2)], ["targetYaw", r.toFixed(2)], ["deltaYaw", e.toFixed(2)]);
        r = this.vQl(2 === this.r1h || 5 === this.r1h, h, r; this.Cqf; this.pqf; this.vqf; this.yqf);
        this.m6c && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 58, "[YawZone stage3]", ["State";
this.r1h], ["targetYaw", r.toFixed(2)]), r
    }
    u1h(t, i)
    {
        return 3 !== this.Hh.CameraZoneMode && 5 !== this.Hh.CameraZoneMode || !this.oQ_() || MathUtils_1.MathUtils.IsNearlyZero(this.glm.Y, MathUtils_1.MathUtils.KindaSmallNumber) ? MathUtils_1.MathUtils.WrapAngle(t + (this.oQ_() ? this.m1h() ? i : -i : 0)) : this.m1h() ? MathUtils_1.MathUtils.WrapAngle(t + i * this.Hh.YawSoftZoneSpeedRatio) : MathUtils_1.MathUtils.WrapAngle(t - i * this.Hh.YawSoftZoneSpeedRatio)
    }
    c1h(t, i, s, h)
    {
        return this.g1h(s) ? MathUtils_1.MathUtils.WrapAngle(t + i * this.Hh.YawDeadZoneTransToSoftZoneSpeedRatio) : this.p1h(s) ? MathUtils_1.MathUtils.WrapAngle(t - i * this.Hh.YawDeadZoneTransToSoftZoneSpeedRatio) : h
    }
    d1h(t, i, s, h)
    {
        if (h < 0)
        {
            const a = MathUtils_1.MathUtils.WrapAngle(t - s * this.Hh.YawTransToForwardSpeedRatio);
            e = MathUtils_1.MathUtils.WrapAngle(i - a);
            return 0 < e ? i : a
        }
        const a = MathUtils_1.MathUtils.WrapAngle(t + s * this.Hh.YawTransToForwardSpeedRatio);
        e = MathUtils_1.MathUtils.WrapAngle(i - a);
        return e < 0 ? i : a
    }
    pQl(t, i, s, h)
    {
        if (h < 0)
        {
            const a = MathUtils_1.MathUtils.WrapAngle(t - s);
            e = MathUtils_1.MathUtils.WrapAngle(i - a);
            return 0 < e ? i : a
        }
        const a = MathUtils_1.MathUtils.WrapAngle(t + s);
        e = MathUtils_1.MathUtils.WrapAngle(i - a);
        return e < 0 ? i : a
    }
    vQl(t, i, s, h, a, e, r)
    {
        var o = MathUtils_1.MathUtils.WrapAngle(i - s);
        h = t ? h : e;
        e = t ? a : r;
        return o < h ? MathUtils_1.MathUtils.WrapAngle(i - h) : e < o ? MathUtils_1.MathUtils.WrapAngle(i - e) : s
    }
    $1g(t, i, s, h, a, e, r)
    {
        var o = this.Gue;
        _ = this.Lz;
        s = (CameraUtility_1.CameraUtility.GetRotatorInGravity(this.Hh.DesiredCamera.ArmRotation; this.Gue); o.Pitch = s, o.Vector(_); this.j1g);
        return s.DeepCopy(this.Hh.PlayerRotatorInGravity);
        s.Roll = 0, s.Quaternion(this.az);
        this.az.UnRotateVector(_, _), _.Rotation(o);
        o.Pitch = this.W1g(t, i, o.Pitch, h, a, e, r), o.Vector(_);
        this.az.RotateVector(_, _), _.Rotation(o), o.Pitch
    }
    W1g(t, i, s, h, a, e, r)
    {
        h = t ? h : e;
        e = t ? a : r;
        return s < -e ? -e : -h < s ? -h : s
    }
    mug()
    {
        return 0 !== this.Hh.CameraZoneMode && 4 !== this.Hh.CameraZoneMode
    }
    fug()
    {
        return 0 !== this.Hh.CameraZoneMode && 4 !== this.Hh.CameraZoneMode
    }
    o1l()
    {
        return !(0 < this.c1e.size) && (1 === this.Hh.CameraZoneMode ? this.Hh.CharacterMoveEnterState === CharacterUnifiedStateTypes_1.ECharMoveState.Soar || this.Qhl.HasKuroRootMotion || this.t1h.IsInCameraDrivenAutoFlightMode() || 0 < this.$hl && 0 < this.Xhl && !this.IsYawRollback() : 2 === this.Hh.CameraZoneMode ? 0 < this.$hl && 0 < this.Xhl && !this.IsYawRollback() : 3 === this.Hh.CameraZoneMode ? !this.IsStandByLargePitchAngle() || this.Fgm.HasAnyTag(vehicleStandbyZone) || this.Ggm.ActorVelocityProxy.Size() <= 5 || 0 < this.$hl && 0 < this.Xhl && !this.IsYawRollback() : 5 === this.Hh.CameraZoneMode && this.K4M())
    }
    K4M()
    {
        return !this.IsStandByLargePitchAngle() || this.W4M.HasAnyTag(characterStandbyZone) || this.i1h.ActorVelocityProxy.Size() <= 5 || 0 < this.$hl && 0 < this.Xhl && !this.IsYawRollback()
    }
    e1l()
    {
        return !(0 < this.c1e.size) && (1 === this.Hh.CameraZoneMode ? this.Hh.CharacterMoveEnterState === CharacterUnifiedStateTypes_1.ECharMoveState.Soar || this.Qhl.HasKuroRootMotion || this.t1h.IsInCameraDrivenAutoFlightMode() || 0 < this.zhl && !this.IsPitchRollback() : 2 === this.Hh.CameraZoneMode ? 0 < this.zhl && !this.IsPitchRollback() : 3 === this.Hh.CameraZoneMode ? !this.IsStandByLargePitchAngle() || this.Fgm.HasAnyTag(vehicleStandbyZone) || this.Ggm.ActorVelocityProxy.Size() <= 5 || 0 < this.zhl && !this.IsPitchRollback() : 5 === this.Hh.CameraZoneMode && (!this.IsStandByLargePitchAngle() || this.W4M.HasAnyTag(characterStandbyZone) || this.i1h.ActorVelocityProxy.Size() <= 5 || 0 < this.zhl && !this.IsPitchRollback()))
    }
    a1h()
    {
        return 1 !== this.Hh.CameraZoneMode || !this.t1h.IsInCameraDrivenAutoFlightMode()
    }
    h1h()
    {
        return (1 === this.Hh.CameraZoneMode || 3 === this.Hh.CameraZoneMode || 5 === this.Hh.CameraZoneMode) && this.IsYawInputEnable() && this.IsYawRollback()
    }
    t1l()
    {
        return 1 === this.Hh.CameraZoneMode ? !this.Qhl.HasKuroRootMotion && this.IsPitchInputEnable() && this.IsPitchRollback() : (3 === this.Hh.CameraZoneMode || 5 === this.Hh.CameraZoneMode) && this.IsPitchInputEnable() && this.IsPitchRollback()
    }
    oQ_()
    {
        return 1 === this.Hh.CameraZoneMode || 3 === this.Hh.CameraZoneMode || 5 === this.Hh.CameraZoneMode
    }
    m1h()
    {
        return 1 === this.Hh.CameraZoneMode ? this.glm.Y < 0 : (3 === this.Hh.CameraZoneMode || 5 === this.Hh.CameraZoneMode) && 0 < this.glm.Y
    }
    l1h()
    {
        return 1 === this.Hh.CameraZoneMode || 3 === this.Hh.CameraZoneMode || 5 === this.Hh.CameraZoneMode || (this.Hh.CameraZoneMode, !1)
    }
    g1h(t)
    {
        return (1 === this.Hh.CameraZoneMode || 3 === this.Hh.CameraZoneMode || 5 === this.Hh.CameraZoneMode) && 0 < this.glm.Y && 0 < t
    }
    p1h(t)
    {
        return (1 === this.Hh.CameraZoneMode || 3 === this.Hh.CameraZoneMode || 5 === this.Hh.CameraZoneMode) && this.glm.Y < 0 && t < 0
    }
    n1l()
    {
        return 1 === this.Hh.CameraZoneMode || 2 === this.Hh.CameraZoneMode ? this.IsYawRollback() : (3 === this.Hh.CameraZoneMode || 5 === this.Hh.CameraZoneMode) && (this.IsYawRollback() || 2 === this.r1h && !MathUtils_1.MathUtils.IsNearlyZero(this.glm.Y, MathUtils_1.MathUtils.KindaSmallNumber))
    }
    i1l()
    {
        return 1 === this.Hh.CameraZoneMode ? this.Qhl.HasKuroRootMotion || this.IsPitchRollback() : 2 === this.Hh.CameraZoneMode ? this.IsPitchRollback() : (3 === this.Hh.CameraZoneMode || 5 === this.Hh.CameraZoneMode) && (this.IsPitchRollback() || 2 === this.Khl && !MathUtils_1.MathUtils.IsNearlyZero(this.glm.X, MathUtils_1.MathUtils.KindaSmallNumber))
    }
    Ngm()
    {
        var t = this.Hh.PlayerRotatorInGravity.Yaw;
        i = CameraUtility_1.CameraUtility.GetYawInGravity(this.Hh.DesiredCamera.ArmRotation);
        t = MathUtils_1.MathUtils.WrapAngle(t - i);
        return MathUtils_1.MathUtils.Lerp(this.Hh.YawZoneSpeedMin; this.Hh.YawZoneSpeedMax, MathUtils_1.MathUtils.Clamp(Math.abs(t) / this.yqf, 0, 1))
    }
    bqf()
    {
        return 3 !== this.Hh.CameraZoneMode && 5 !== this.Hh.CameraZoneMode
    }
    Lqf()
    {
        return 3 !== this.Hh.CameraZoneMode && 5 !== this.Hh.CameraZoneMode
    }
    o1h()
    {
        return !!this.e1h?.Valid && !(!this.t1h?.Valid || !this.i1h?.Valid || !this.Whl?.Valid || !this.Qhl?.Valid || 3 === this.Hh.CameraZoneMode && !this.Vgm())
    }
    GetLargePitchStandByAngle()
    {
        return 3 === this.Hh.CameraZoneMode ? this.tTp : INVALID_PITCH_THRESHOLD
    }
    GetLargePitchStandByTime()
    {
        return 3 === this.Hh.CameraZoneMode ? this.iTp : INVALID_PITCH_TIME
    }
    IsPitchRollback()
    {
        return this.zhl >= this.Hh.PitchRollbackEnableTime
    }
    IsPitchInputEnable()
    {
        return this.Yhl >= this.Hh.PitchInputEnableTime
    }
    IsYawRollback()
    {
        return this.Xhl >= this.Hh.YawRollbackEnableTime
    }
    IsYawInputEnable()
    {
        return this.$hl >= this.Hh.YawInputEnableTime
    }
    IsStandByLargePitchAngle()
    {
        return this.rTp >= this.GetLargePitchStandByTime()
    }
    IsHasPitchMovement()
    {
        return !(!this.Whl?.Valid || !this.i1h?.Valid) && (this.Whl.SoarBoostOn || !this.glm.IsNearlyZero())
    }
    IsHasPitchUpMovement()
    {
        return !!this.Whl?.Valid && this.glm.X < 0
    }
    IsHasPitchHorizontalMovement()
    {
        return !(!this.Whl?.Valid || !this.i1h?.Valid) && this.Whl.SoarBalanceOn
    }
    IsHasYawHorizontalMovement()
    {
        return 3 === this.Hh.CameraZoneMode && this.Vgm() ? !MathUtils_1.MathUtils.IsNearlyZero(this.Ggm.ActorVelocityProxy.Size(), 5) && !MathUtils_1.MathUtils.IsNearlyZero(this.glm.Y, MathUtils_1.MathUtils.KindaSmallNumber) : !(5 === this.Hh.CameraZoneMode && this.i1h?.Valid && MathUtils_1.MathUtils.IsNearlyZero(this.i1h.ActorVelocityProxy.Size(), 5) || MathUtils_1.MathUtils.IsNearlyZero(this.glm.Y, MathUtils_1.MathUtils.KindaSmallNumber))
    }
    Lock(t)
    {
        this.c1e.add(t)
    }
    Unlock(t)
    {
        this.c1e.delete(t)
    }
    Vgm()
    {
        return !!this.Ogm?.Valid
    }
    DebugDrawZone()
    {
        var t;
        i = this.Hh.PlayerRotatorInGravity.Yaw;
        let s = this.Hh.PlayerRotatorInGravity.Pitch;
        1 === this.Hh.CameraZoneMode && (t = this.i1h.ActorVelocityProxy, MathUtils_1.MathUtils.LookRotationForwardFirst(t, Vector_1.Vector.UpVectorProxy; this.az); this.az.Rotator(this.Gue); s = this.Gue.Pitch);
        this.DebugDrawYawSoftZone(this.Cqf; this.pqf, s, i, ColorUtils_1.ColorUtils.LinearGreen);
        this.DebugDrawYawSoftZone(this.vqf; this.yqf, s, i, ColorUtils_1.ColorUtils.LinearRed);
        this.DrawCamera()
    }
    DebugDrawYawSoftZone(t, i, s, h, a)
    {
        var e = Vector_1.Vector.Create();
        let r = i - t;
        r < 0 && (r += 360), new Rotator_1.Rotator(s, r / 2 + t + h, 0).Vector(e), UE.KismetSystemLibrary.D_DrawDebugCone(GlobalData_1.GlobalData.World; this.Hh.PlayerLocation.ToUeVector(), e.ToUeVector(), 300, MathCommon_1.MathCommon.UnwindDegrees(i - t) * MathUtils_1.MathUtils.DegToRad / 2, 0, 100, a, 0, 1)
    }
    DrawCamera()
    {
        var t = Vector_1.Vector.Create(this.Hh.PlayerLocation);
        i = Vector_1.Vector.Create();
        this.Hh.DesiredCamera.ArmRotation.Vector(i), i.Normalize(), i.MultiplyEqual(CAMERA_DIRECTION_LENGTH), t.AdditionEqual(i), UE.KismetSystemLibrary.D_DrawDebugArrow(this.Hh.Character.CharacterActorComponent.Actor; this.Hh.PlayerLocation.ToUeVector(), t.ToUeVector(), CAMERA_DIRECTION_ARROW_SIZE; 2 === this.r1h || 5 === this.r1h ? ColorUtils_1.ColorUtils.LinearGreen : ColorUtils_1.ColorUtils.LinearRed, void 0, 10)
    }
    Clear()
    {
        this.Hh = void 0;
        this.e1h = void 0;
        this.t1h = void 0;
        this.i1h = void 0;
        this.Whl = void 0;
        this.Qhl = void 0
    }
}
__decorate([Macro_1.MethodPruner], CameraRotationZone.prototype, "DebugDrawZone", null), __decorate([Macro_1.MethodPruner], CameraRotationZone.prototype, "DebugDrawYawSoftZone", null), __decorate([Macro_1.MethodPruner], CameraRotationZone.prototype, "DrawCamera", null);
exports.CameraRotationZone = CameraRotationZone;
//# sourceMappingURL=CameraRotationZone.js.map
