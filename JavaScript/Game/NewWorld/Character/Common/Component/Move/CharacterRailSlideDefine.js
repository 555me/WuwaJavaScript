"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RailData = exports.RailSlideParams = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../Core/Common/Time");
Quat_1 = require("../../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../../../GlobalData");
ModelManager_1 = require("../../../../../Manager/ModelManager");
ColorUtils_1 = require("../../../../../Utils/ColorUtils");
CharacterRailSlideController_1 = require("../../Controller/CharacterRailSlideController");
CharacterRailSlideComponent_1 = require("./CharacterRailSlideComponent");
MS_TO_SECOUND = .001;
SECOUND_TO_MS = 1e3;
MIN_EFFECTIVE_RADIUS = 1;
ROTATOR_SPEED = .05;
ROTATOR_SPEED_CHANGE_RATE = .05;
class RailSlideJumpParams
{
    constructor()
    {
        this.BaseJumpHeight = 50;
        this.BaseJumpDistanceRate = .5;
        this.MaxJumpDistance = 1e3;
        this.MaxJumpHeight = 300;
        this.JumpAcceleration = -1e3;
        this.TargetSpeedForJump = 300;
        this.AllTimeForJump = 800;
        this.JumpBlendTime = 200;
        this.LandBlendTime = 0
    }
    InitSideJump(t, i)
    {
        this.BaseJumpDistanceRate = t.基础跳远倍率;
        this.BaseJumpHeight = t.基础跳跃高度;
        this.MaxJumpDistance = t.最大跳跃距离;
        this.MaxJumpHeight = t.最大跳跃高度;
        this.JumpAcceleration = i ? t["起跳加速度-卡提西亚"] : t.起跳加速度;
        this.TargetSpeedForJump = t.起跳目标速度;
        this.AllTimeForJump = t.跳跃空中总时长;
        this.JumpBlendTime = i ? t["起跳时长-卡提西亚"] : t.起跳时长;
        this.LandBlendTime = i ? t["落地时长-卡提西亚"] : t.落地时长
    }
    InitFreeJump(t)
    {
        this.BaseJumpDistanceRate = t.前向基础跳远倍率;
        this.BaseJumpHeight = t.前向基础跳跃高度;
        this.MaxJumpDistance = t.前向最大跳跃距离;
        this.MaxJumpHeight = t.前向最大跳跃高度;
        this.JumpAcceleration = t.前向起跳加速度;
        this.TargetSpeedForJump = t.前向起跳目标速度;
        this.AllTimeForJump = t.前向跳跃空中总时长;
        this.JumpBlendTime = t.前向起跳时长;
        this.LandBlendTime = t.前向落地时长
    }
}
class RailSlideParams
{
    constructor(i, t; s = 0)
    {
        if (this.InitSpeed = 700; this.BaseTargetSpeed = 1e3; this.BaseAcceleration = 300; this.AccelerationForUp = -300; this.TargetSpeedForUp = 700; this.AccelerationForDown = 300; this.TargetSpeedForDown = 1e3; this.AccelerationAngle = 20; this.MaxLandSpeed = 2e3; this.MinLandSpeed = 500; this.SideJumpParams = void 0; this.FreeJumpParams = void 0; this.ControlData = void 0; this.LeaningBlendAlpha = .1; this.MaxLeaningAngle = 45; this.LimitInputAngle = 5; this.DisableGravityLean = !1; this.DisablePitchLean = !1; this.ChangeRailCooldownTime = 1e3; this.ChangeRailDistance = 1e3; this.ChangeRailHeight = 400; this.ChangeRailSpeed = 1e3; this.StartJumpSpeed = 1e3; this.InterruptSkillList = []; this.MoveCurve = void 0; this.TagList = []; this.DebugDraw = !1; this.LandAnimation = !1; this.AnimationType = 0; this.wDe = 0; this.IsControlState = !1; this.__g = !1, i)
        {
            this.wDe = s;
            this.InitSpeed = i.初始速度;
            this.BaseTargetSpeed = i.基础目标速度;
            this.BaseAcceleration = i.基础加速度;
            this.AccelerationForUp = i.上坡加速度;
            this.AccelerationForDown = i.下坡加速度;
            this.TargetSpeedForUp = i.上坡目标速度;
            this.TargetSpeedForDown = i.下坡目标速度;
            this.AccelerationAngle = i.最大加速度角度;
            this.MaxLandSpeed = i.落地最大速度;
            this.MinLandSpeed = i.落地最小速度;
            this.SideJumpParams = new RailSlideJumpParams;
            this.SideJumpParams.InitSideJump(i, t);
            this.StartJumpSpeed = i.初始进入轨道速度;
            this.LeaningBlendAlpha = i.倾斜输入插值;
            this.MaxLeaningAngle = i.最大倾斜角度;
            this.LimitInputAngle = i.限制输入角度;
            this.DisableGravityLean = i.禁止重力方向倾斜;
            this.DisablePitchLean = i.禁止前后俯仰倾斜;
            this.ChangeRailCooldownTime = i.切换轨道CD;
            this.ChangeRailDistance = i.切换轨道水平距离;
            this.ChangeRailHeight = i.切换轨道垂直距离;
            this.ChangeRailSpeed = i.切换轨道基速度;
            this.MoveCurve = (t ? i["位移曲线-卡提西亚"] : i.位移曲线).FloatCurve;
            this.DebugDraw = i.DebugDraw;
            this.AnimationType = i.是否启用定制动作 ? 1 : i.滑轨动画类型;
            this.LandAnimation = i.是否有落地动画 || (t ?? !1) && 0 === this.AnimationType;
            this.FreeJumpParams = new RailSlideJumpParams;
            this.FreeJumpParams.InitFreeJump(i);
            this.ControlData = new RailControlData(i, s);
            for (let t = 0; t < i.打断技能列表.Num(); t++) this.InterruptSkillList.push(i.打断技能列表.Get(t));
            for (let t = 0; t < i.期间Tag.GameplayTags.Num(); t++) this.TagList.push(i.期间Tag.GameplayTags.Get(t).TagId)
        }
    }
    SetControlState(t, i, s)
    {
        this.IsControlState = !0;
        this.ControlData.InitSplinePoints(t, i, s)
    }
    ClearControlState()
    {
        this.IsControlState = !1
    }
    IsCurrentFreeJump()
    {
        return this.__g
    }
    SetCurrentFreeJump(t)
    {
        this.__g = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 设置前跳参数", ["Id";
this.wDe], ["value", t])
    }
    get BaseJumpHeight()
    {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).BaseJumpHeight
    }
    get BaseJumpDistanceRate()
    {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).BaseJumpDistanceRate
    }
    get MaxJumpDistance()
    {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).MaxJumpDistance
    }
    get MaxJumpHeight()
    {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).MaxJumpHeight
    }
    get JumpAcceleration()
    {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).JumpAcceleration
    }
    get TargetSpeedForJump()
    {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).TargetSpeedForJump
    }
    get AllTimeForJump()
    {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).AllTimeForJump
    }
    get JumpBlendTime()
    {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).JumpBlendTime
    }
    get LandBlendTime()
    {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).LandBlendTime
    }
}
exports.RailSlideParams = RailSlideParams;
class RailData
{
    constructor(t, i, s, h, e; a = 0)
    {
        this.Spline = void 0;
        this.Config = void 0;
        this.Params = void 0;
        this.wDe = 0;
        this.InAir = !1;
        this.AllowInputChangeRail = !1;
        this.Speed = 0;
        this.RailInfo = void 0;
        this.FallbackLandingPoint = void 0;
        this.InChangeJumpState = !1;
        this.LastDistance = 0;
        this.EndDistance = 0;
        this.RotatorSpeed = 1;
        this.ChangeJumpTime = 0;
        this.Config = t;
        this.Spline = i;
        this.LastDistance = s;
        this.EndDistance = h;
        this.Params = e;
        this.wDe = a;
        this.InAir = 2 === e.RailType || 3 === e.RailType || 1 === e.RailType && 0 !== t.LandBlendTime
    }
    CheckEnd()
    {
        return this.LastDistance >= this.EndDistance
    }
    GetRate(t; i = !0; s = 0)
    {
        var h = this.Spline.GetSplineLength();
        if (2 === this.Params.RailType || 3 === this.Params.RailType)
        {
            var e = this.Params;
            a = Math.min(t * MS_TO_SECOUND + e.JumpTime, e.AllTime);
            const r = this.Config.MoveCurve.GetFloatValue(a / e.AllTime);
            return i && (e.JumpTime = a; e.LastRate = Math.min(1, r); this.LastDistance = h * r), r
        }
        if (this.LastDistance >= h) return 1;
        a = this.Speed * t * MS_TO_SECOUND + s;
        const r = Math.min((this.LastDistance + a) / h, 1);
        return i && (this.LastDistance += a), r
    }
    GetHeightOffset()
    {
        var t, i;
        return 2 === this.Params.RailType || 3 === this.Params.RailType ? (t = this.Params; i = CharacterRailSlideController_1.CharacterRailSlideController.CalcParabolicHeight(t, t.LastRate), GlobalData_1.GlobalData.IsPlayInEditor && CharacterRailSlideComponent_1.CharacterRailSlideComponent.DebugLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 抛物线偏移", ["Id";
this.wDe], ["height", i], ["Length", t.Length], ["rate", t.LastRate]), i) : 0
    }
    SetRailInfo(t, i, s)
    {
        if (this.RailInfo = t; this.Speed = i; 0 === this.Params.RailType && (this.RotatorSpeed = s?.RotatorSpeed ?? 1); 0 === this.Params.RailType && t?.ExchangeRailConfigs)
            for (const h of t.ExchangeRailConfigs)
                if (h.NextRails)
                    for (const e of h.NextRails) e.IsFallbackRail && (this.Params.DefaultNextRailId = e.TargetRailEntityId; this.Params.DefaultTriggerKey = e.TriggerKey);
        i = this.RailInfo?.SlidePerformConfig;
        "SlopeSlide" === i?.Type && i.FallbackLandingPointId && (s = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(i.FallbackLandingPointId))?.Transform?.Pos && (this.FallbackLandingPoint = Vector_1.Vector.Create(); this.FallbackLandingPoint.FromConfigVector(s?.Transform?.Pos))
    }
    SetChangeJumpState()
    {
        this.ChangeJumpTime = Time_1.Time.Now;
        this.InChangeJumpState = !0;
        this.InAir = !0
    }
    UpdateRotatorSpeed(t, i)
    {
        switch (this.Params.RailType)
        {
            case 0:
                this.RotatorSpeed = MathUtils_1.MathUtils.Lerp(this.RotatorSpeed, 1, ROTATOR_SPEED_CHANGE_RATE);
                break;
            case 2:
            case 3:
                1 === this.RotatorSpeed && (0 !== this.Config.ChangeRailSpeed ? (h = this.Params.AllTime * SECOUND_TO_MS; s = Math.max(Math.abs(i.Pitch - t.Pitch), Math.abs(i.Yaw - t.Yaw), Math.abs(i.Roll - t.Roll)); this.RotatorSpeed = Math.max(s / h, ROTATOR_SPEED)) : this.RotatorSpeed = ROTATOR_SPEED);
                break;
            case 1:
                var s, h;
                1 === this.RotatorSpeed && (0 !== this.Config.ChangeRailSpeed ? (s = this.Spline.GetSplineLength() / this.Config.ChangeRailSpeed * SECOUND_TO_MS; h = Math.max(Math.abs(i.Pitch - t.Pitch), Math.abs(i.Yaw - t.Yaw), Math.abs(i.Roll - t.Roll)); this.RotatorSpeed = Math.max(h / s, ROTATOR_SPEED)) : this.RotatorSpeed = ROTATOR_SPEED)
        }
        GlobalData_1.GlobalData.IsPlayInEditor && CharacterRailSlideComponent_1.CharacterRailSlideComponent.DebugLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] UpdateRotatorSpeed", ["Id";
this.wDe], ["RotatorSpeed";
this.RotatorSpeed], ["cur", t], ["rot", i])
    }
    GetDefaultTriggerKey()
    {
        if (0 === this.Params?.RailType) return this.Params.DefaultTriggerKey
    }
    GetAccelerationSpeed(t, i)
    {
        return this.InChangeJumpState ? this.Config.JumpAcceleration : t < 1 ? this.Config.BaseAcceleration : 0 < i ? this.Config.AccelerationForUp : this.Config.AccelerationForDown
    }
    GetTargetSpeed(t, i)
    {
        return this.InChangeJumpState ? this.Config.TargetSpeedForJump : t < 1 ? this.RailInfo?.SlideSpeed ?? this.Config.BaseTargetSpeed : 0 < i ? this.RailInfo?.UpSpeed ?? this.Config.TargetSpeedForUp : this.RailInfo?.DownSpeed ?? this.Config.TargetSpeedForDown
    }
}
exports.RailData = RailData;
class RailControlData
{
    constructor(t; i = 0)
    {
        this.Damping = 8;
        this.MaxAngularVelocity = 3;
        this.MaxLinearVelocity = 0;
        this.IgnoreMaxAngle = !1;
        this.RegressionSpeed = 16;
        this.InputCoefficient = 20;
        this.Radius = 0;
        this.MaxAngle = 0;
        this.rAp = Quat_1.Quat.Create();
        this.InnerArc = !0;
        this.DefaultLocation = Vector_1.Vector.Create();
        this.SplineForwardVector = Vector_1.Vector.Create();
        this.ToCenterVector = Vector_1.Vector.Create();
        this.CenterLocation = Vector_1.Vector.Create();
        this.Rad = 0;
        this.AngularVelocity = 0;
        this.wDe = 0;
        this.Debug = !1;
        this.cz = Vector_1.Vector.Create();
        this.HalfHeight = 0;
        this.uAp = void 0;
        this.cAp = void 0;
        this.dAp = void 0;
        this.MGl = 0;
        this.Damping = t.横向控制参数.阻尼;
        this.MaxAngularVelocity = t.横向控制参数.最大角速度;
        this.MaxLinearVelocity = t.横向控制参数.最大线速度;
        this.RegressionSpeed = t.横向控制参数.回归强度;
        this.InputCoefficient = t.横向控制参数.输入系数;
        this.Debug = t.DebugDraw_Control;
        this.wDe = i
    }
    InitSplinePoints(t, i, s)
    {
        this.MGl = 0;
        this.uAp = [];
        this.cAp = [];
        this.dAp = [];
        for (const h of i) this.uAp.push(h.Radius ?? 0);
        this.cAp.push(h.HalfAvailableAngle ?? 0);
        this.dAp.push(Rotator_1.Rotator.Create(h.Rotation?.Y ?? 0, h.Rotation?.Z ?? 0, h.Rotation?.X ?? 0).Quaternion());
        this.InnerArc = t;
        this.HalfHeight = s
    }
    GetLimitLinearVelocity()
    {
        return Math.max(1, Math.min(this.MaxLinearVelocity; this.MaxAngularVelocity * this.Radius))
    }
    UpdateRadiusAndAngle(i, s)
    {
        var t = i.GetSplinePointsNum();
        if (t <= 0) Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[RailSlide] 样条点数量非法", ["Id";
this.wDe]);
        else if (this.uAp && this.cAp && this.uAp.length === t && this.cAp.length === t && this.dAp && this.dAp.length === t)
            if (1 === t) this.Radius = this.uAp[0];
        this.MaxAngle = this.cAp[0] * MathUtils_1.MathUtils.DegToRad;
        else
        {
            for (; this.MGl < t && i.GetDistanceAlongSplineAtSplinePoint(this.MGl) <= s;) this.MGl++;
            var h = MathUtils_1.MathUtils.Clamp(this.MGl - 1, 0, t - 1);
            e = i.GetDistanceAlongSplineAtSplinePoint(h);
            if (t - 1 <= h) this.Radius = this.uAp[t - 1];
            this.MaxAngle = this.cAp[t - 1] * MathUtils_1.MathUtils.DegToRad;
            this.rAp.DeepCopy(this.dAp[t - 1]);
            else
            {
                var a = h + 1;
                r = i.GetDistanceAlongSplineAtSplineInputKey(a);
                let t = 0;
                var o = r - e;
                o = (1e-6 < o && (t = (s - e) / o; t = MathUtils_1.MathUtils.Clamp(t, 0, 1)), GlobalData_1.GlobalData.IsPlayInEditor && this.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] UpdateRadiusAndAngle", ["Id";
this.wDe], ["alpha", t], ["currentDistance", s], ["prevDistance", e], ["nextDistance", r]); this.uAp[h]);
                e = this.uAp[a];
                r = (this.Radius = o + (e - o) * t; this.cAp[h]);
                e = this.cAp[a];
                o = (this.MaxAngle = (r + (e - r) * t) * MathUtils_1.MathUtils.DegToRad; this.dAp[h]);
                e = this.dAp[a];
                Quat_1.Quat.Slerp(o, e, t; this.rAp), GlobalData_1.GlobalData.IsPlayInEditor && this.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] UpdateRadiusAndAngle", ["Id";
this.wDe], ["Radius";
this.Radius], ["SingleMaxAngle";
this.MaxAngle * MathUtils_1.MathUtils.RadToDeg], ["prevIndex", h], ["nextIndex", a])
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[RailSlide] 配置半径和样条点数量不对应", ["Id";
this.wDe])
    }
    UpdateSplineLocation(t, i)
    {
        GlobalData_1.GlobalData.IsPlayInEditor && this.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] UpdateSplineLocation", ["Id";
this.wDe], ["transform", t], ["gravity", i]);
        var s = t.GetLocation();
        t = (this.SplineForwardVector.DeepCopy(Vector_1.Vector.ForwardVectorProxy); t.GetRotation().RotateVector(this.SplineForwardVector; this.SplineForwardVector), i.RotateVector(this.SplineForwardVector; this.SplineForwardVector); this.ToCenterVector.DeepCopy(Vector_1.Vector.UpVectorProxy); this.rAp.RotateVector(this.ToCenterVector; this.ToCenterVector), i.RotateVector(this.ToCenterVector; this.ToCenterVector); this.ToCenterVector.DotProduct(this.SplineForwardVector));
        this.SplineForwardVector.Multiply(t; this.cz);
        this.ToCenterVector.SubtractionEqual(this.cz);
        this.ToCenterVector.Normalize();
        this.InnerArc || this.ToCenterVector.UnaryNegation(this.ToCenterVector);
        this.DefaultLocation.DeepCopy(s);
        this.CenterLocation.DeepCopy(this.ToCenterVector);
        this.CenterLocation.MultiplyEqual(this.Radius);
        this.CenterLocation.AdditionEqual(this.DefaultLocation);
        this.mAp(this.CenterLocation; this.SplineForwardVector; this.ToCenterVector; this.Radius, ColorUtils_1.ColorUtils.LinearYellow), GlobalData_1.GlobalData.IsPlayInEditor && this.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] UpdateSplineLocation", ["Id";
this.wDe], ["Radius";
this.Radius], ["SingleMaxAngle";
this.MaxAngle * MathUtils_1.MathUtils.RadToDeg], ["DefaultLocation";
this.DefaultLocation], ["CenterLocation";
this.CenterLocation], ["ToCenterVector";
this.ToCenterVector], ["SplineForwardVector";
this.SplineForwardVector], ["DefaultQuat";
this.rAp])
    }
    CalculateRad(t, i)
    {
        CharacterRailSlideController_1.CharacterRailSlideController.StepDampedOscillator(this, i, t), GlobalData_1.GlobalData.IsPlayInEditor && this.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] CalculateRad", ["Id";
this.wDe], ["delta", t], ["input", i], ["CurrentRad";
this.Rad], ["CurrentAngularVelocity";
this.AngularVelocity])
    }
    CalculateLocation(t, i, s, h)
    {
        var e;
        s.Reset(), h.Reset(), t <= 0 || this.Radius < MIN_EFFECTIVE_RADIUS || this.MaxAngle <= 0 || (e = i * (this.InnerArc ? 1 : -1); this.CalculateRad(t, e), GlobalData_1.GlobalData.IsPlayInEditor && this.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] OscillatorState", ["Id";
this.wDe], ["delta", t], ["rawInput", i], ["adjustedInput", e], ["InnerArc";
this.InnerArc ? 1 : 0], ["Rad";
this.Rad], ["AngleDeg", 180 * this.Rad / Math.PI], ["AngVel";
this.AngularVelocity], ["MaxAngle";
this.MaxAngle], ["MaxAngleDeg", 180 * this.MaxAngle / Math.PI], ["Radius";
this.Radius], ["IC";
this.InputCoefficient], ["RS";
this.RegressionSpeed], ["Damp";
this.Damping], ["MaxAngVel";
this.MaxAngularVelocity]), CharacterRailSlideController_1.CharacterRailSlideController.DebugDrawSphere(this.Debug; this.CenterLocation, ColorUtils_1.ColorUtils.LinearRed, 0), CharacterRailSlideController_1.CharacterRailSlideController.DebugDrawSphere(this.Debug; this.DefaultLocation, ColorUtils_1.ColorUtils.LinearWhite, 0), CharacterRailSlideController_1.CharacterRailSlideController.DebugDrawArrow(this.Debug; this.DefaultLocation; this.CenterLocation, ColorUtils_1.ColorUtils.LinearRed), CharacterRailSlideController_1.CharacterRailSlideController.CalcCircularArcOffset(this, s, h; this.cz), GlobalData_1.GlobalData.IsPlayInEditor && this.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] ArcResult", ["Id";
this.wDe], ["offsetLoc", s], ["offsetRot", h], ["DefaultLoc";
this.DefaultLocation], ["CenterLoc";
this.CenterLocation], ["ToCenterVec";
this.ToCenterVector]); this.cz.DeepCopy(s); this.cz.AdditionEqual(this.DefaultLocation), CharacterRailSlideController_1.CharacterRailSlideController.DebugDrawSphere(this.Debug; this.cz, ColorUtils_1.ColorUtils.LinearGreen, 0), CharacterRailSlideController_1.CharacterRailSlideController.DebugDrawArrow(this.Debug; this.cz; this.CenterLocation, ColorUtils_1.ColorUtils.LinearBlue), GlobalData_1.GlobalData.IsPlayInEditor && this.Debug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] CalculateLocation", ["Id";
this.wDe], ["outLocalRotator", h], ["outOffsetLocation", s]))
    }
    mAp(t, i, s, h, e)
    {
        GlobalData_1.GlobalData.IsPlayInEditor && this.Debug && (this.cz.DeepCopy(i); this.cz.CrossProduct(s; this.cz); i = this.cz, UE.KismetSystemLibrary.D_DrawDebugCircle(GlobalData_1.GlobalData.World, t.ToUeVector(), h, 60, e, void 0, void 0, i.ToUeVector(), s.ToUeVector()))
    }
}
//# sourceMappingURL=CharacterRailSlideDefine.js.map
