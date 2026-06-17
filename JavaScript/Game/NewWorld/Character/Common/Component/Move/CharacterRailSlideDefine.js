"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RailData = exports.RailSlideParams = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    Quat_1 = require("../../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    GlobalData_1 = require("../../../../../GlobalData"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    ColorUtils_1 = require("../../../../../Utils/ColorUtils"),
    CharacterRailSlideComponent_1 = require("./CharacterRailSlideComponent"),
    MS_TO_SECOUND = .001,
    SECOUND_TO_MS = 1e3,
    ROTATOR_SPEED = .05,
    ROTATOR_SPEED_CHANGE_RATE = .05;
class RailSlideJumpParams {
    constructor() {
        this.BaseJumpHeight = 50, this.BaseJumpDistanceRate = .5, this.MaxJumpDistance = 1e3, this.MaxJumpHeight =
            300, this.JumpAcceleration = -1e3, this.TargetSpeedForJump = 300, this.AllTimeForJump = 800, this
            .JumpBlendTime = 200, this.LandBlendTime = 0
    }
    InitSideJump(t, i) {
        this.BaseJumpDistanceRate = t.基础跳远倍率, this.BaseJumpHeight = t.基础跳跃高度, this.MaxJumpDistance = t.最大跳跃距离, this
            .MaxJumpHeight = t.最大跳跃高度, this.JumpAcceleration = i ? t["起跳加速度-卡提西亚"] : t.起跳加速度, this
            .TargetSpeedForJump = t.起跳目标速度, this.AllTimeForJump = t.跳跃空中总时长, this.JumpBlendTime = i ? t[
            "起跳时长-卡提西亚"] : t.起跳时长, this.LandBlendTime = i ? t["落地时长-卡提西亚"] : t.落地时长
    }
    InitFreeJump(t) {
        this.BaseJumpDistanceRate = t.前向基础跳远倍率, this.BaseJumpHeight = t.前向基础跳跃高度, this.MaxJumpDistance = t.前向最大跳跃距离,
            this.MaxJumpHeight = t.前向最大跳跃高度, this.JumpAcceleration = t.前向起跳加速度, this.TargetSpeedForJump = t
            .前向起跳目标速度, this.AllTimeForJump = t.前向跳跃空中总时长, this.JumpBlendTime = t.前向起跳时长, this.LandBlendTime = t
            .前向落地时长
    }
}
class RailSlideParams {
    constructor(i, t) {
        if (this.InitSpeed = 700, this.BaseTargetSpeed = 1e3, this.BaseAcceleration = 300, this
            .AccelerationForUp = -300, this.TargetSpeedForUp = 700, this.AccelerationForDown = 300, this
            .TargetSpeedForDown = 1e3, this.AccelerationAngle = 20, this.MaxLandSpeed = 2e3, this.MinLandSpeed =
            500, this.SideJumpParams = void 0, this.FreeJumpParams = void 0, this.ControlData = void 0, this
            .LeaningBlendAlpha = .1, this.MaxLeaningAngle = 45, this.LimitInputAngle = 5, this
            .ChangeRailCooldownTime = 1e3, this.ChangeRailDistance = 1e3, this.ChangeRailHeight = 400, this
            .ChangeRailSpeed = 1e3, this.StartJumpSpeed = 1e3, this.InterruptSkillList = [], this.MoveCurve =
            void 0, this.TagList = [], this.DebugDraw = !1, this.LandAnimation = !1, this.SpecialAnimation = !1,
            this.IsControlState = !1, this.__g = !1, i) {
            this.InitSpeed = i.初始速度, this.BaseTargetSpeed = i.基础目标速度, this.BaseAcceleration = i.基础加速度, this
                .AccelerationForUp = i.上坡加速度, this.AccelerationForDown = i.下坡加速度, this.TargetSpeedForUp = i.上坡目标速度,
                this.TargetSpeedForDown = i.下坡目标速度, this.AccelerationAngle = i.最大加速度角度, this.MaxLandSpeed = i
                .落地最大速度, this.MinLandSpeed = i.落地最小速度, this.SideJumpParams = new RailSlideJumpParams, this
                .SideJumpParams.InitSideJump(i, t), this.StartJumpSpeed = i.初始进入轨道速度, this.LeaningBlendAlpha = i
                .倾斜输入插值, this.MaxLeaningAngle = i.最大倾斜角度, this.LimitInputAngle = i.限制输入角度, this
                .ChangeRailCooldownTime = i.切换轨道CD, this.ChangeRailDistance = i.切换轨道水平距离, this.ChangeRailHeight = i
                .切换轨道垂直距离, this.ChangeRailSpeed = i.切换轨道基速度, this.MoveCurve = (t ? i["位移曲线-卡提西亚"] : i.位移曲线)
                .FloatCurve, this.DebugDraw = i.DebugDraw, this.LandAnimation = i.是否有落地动画 || (t ?? !1), this
                .SpecialAnimation = i.是否启用定制动作, this.FreeJumpParams = new RailSlideJumpParams, this.FreeJumpParams
                .InitFreeJump(i), this.ControlData = new RailControlData(i);
            for (let t = 0; t < i.打断技能列表.Num(); t++) this.InterruptSkillList.push(i.打断技能列表.Get(t));
            for (let t = 0; t < i.期间Tag.GameplayTags.Num(); t++) this.TagList.push(i.期间Tag.GameplayTags.Get(t)
                .TagId)
        }
    }
    SetControlState(t, i, s) {
        this.IsControlState = !0, this.ControlData.InitSplinePoints(t, i, s)
    }
    IsCurrentFreeJump() {
        return this.__g
    }
    SetCurrentFreeJump(t) {
        this.__g = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 设置前跳参数", ["value", t])
    }
    get BaseJumpHeight() {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams)
            .BaseJumpHeight
    }
    get BaseJumpDistanceRate() {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams)
            .BaseJumpDistanceRate
    }
    get MaxJumpDistance() {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams)
            .MaxJumpDistance
    }
    get MaxJumpHeight() {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams)
            .MaxJumpHeight
    }
    get JumpAcceleration() {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams)
            .JumpAcceleration
    }
    get TargetSpeedForJump() {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams)
            .TargetSpeedForJump
    }
    get AllTimeForJump() {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams)
            .AllTimeForJump
    }
    get JumpBlendTime() {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams)
            .JumpBlendTime
    }
    get LandBlendTime() {
        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams)
            .LandBlendTime
    }
}
exports.RailSlideParams = RailSlideParams;
class RailData {
    constructor(t, i, s, h, e) {
        this.Spline = void 0, this.Config = void 0, this.Params = void 0, this.InAir = !1, this
            .AllowInputChangeRail = !1, this.Speed = 0, this.RailInfo = void 0, this.FallbackLandingPoint = void 0,
            this.InChangeJumpState = !1, this.LastDistance = 0, this.EndDistance = 0, this.RotatorSpeed = 1, this
            .ChangeJumpTime = 0, this.Config = t, this.Spline = i, this.LastDistance = s, this.EndDistance = h, this
            .Params = e, this.InAir = 2 === e.RailType || 3 === e.RailType || 1 === e.RailType && 0 !== t
            .LandBlendTime
    }
    CheckEnd() {
        return this.LastDistance >= this.EndDistance
    }
    GetRate(t, i = !0) {
        var s = this.Spline.GetSplineLength();
        if (2 === this.Params.RailType || 3 === this.Params.RailType) {
            var h = this.Params,
                e = Math.min(t * MS_TO_SECOUND + h.JumpTime, h.AllTime);
            const a = this.Config.MoveCurve.GetFloatValue(e / h.AllTime);
            return i && (h.JumpTime = e, h.LastRate = Math.min(1, a), this.LastDistance = s * a), a
        }
        if (this.LastDistance >= s) return 1;
        e = this.Speed * t * MS_TO_SECOUND;
        const a = Math.min((this.LastDistance + e) / s, 1);
        return i && (this.LastDistance += e), a
    }
    GetHeightOffset() {
        var t, i, s;
        return 2 === this.Params.RailType || 3 === this.Params.RailType ? (i = (t = this.Params)
            .ProjectileA, s = t.ProjectileB, s = i * (i = t.LastRate * t.Length) * i + s * i, GlobalData_1
            .GlobalData.IsPlayInEditor && CharacterRailSlideComponent_1.CharacterRailSlideComponent.DebugLog &&
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[RailSlide] 抛物线偏移", ["height", s], ["Length", t
                .Length
            ], ["rate", t.LastRate]), s) : 0
    }
    SetRailInfo(t, i, s) {
        if (this.RailInfo = t, this.Speed = i, 0 === this.Params.RailType && (this.RotatorSpeed = s?.RotatorSpeed ??
                1), 0 === this.Params.RailType && t?.ExchangeRailConfigs)
            for (const h of t.ExchangeRailConfigs)
                if (h.NextRails)
                    for (const e of h.NextRails) e.IsFallbackRail && (this.Params.DefaultNextRailId = e
                        .TargetRailEntityId, this.Params.DefaultTriggerKey = e.TriggerKey);
        i = this.RailInfo?.SlidePerformConfig;
        "SlopeSlide" === i?.Type && i.FallbackLandingPointId && (s = ModelManager_1.ModelManager.CreatureModel
                .GetCompleteEntityData(i.FallbackLandingPointId))
            ?.Transform?.Pos && (this.FallbackLandingPoint = Vector_1.Vector.Create(), this.FallbackLandingPoint
                .FromConfigVector(s?.Transform?.Pos))
    }
    SetChangeJumpState() {
        this.ChangeJumpTime = Time_1.Time.Now, this.InChangeJumpState = !0, this.InAir = !0
    }
    UpdateRotatorSpeed(t, i) {
        switch (this.Params.RailType) {
            case 0:
                this.RotatorSpeed = MathUtils_1.MathUtils.Lerp(this.RotatorSpeed, 1, ROTATOR_SPEED_CHANGE_RATE);
                break;
            case 2:
            case 3:
                1 === this.RotatorSpeed && (0 !== this.Config.ChangeRailSpeed ? (h = this.Params.AllTime *
                        SECOUND_TO_MS, s = Math.max(Math.abs(i.Pitch - t.Pitch), Math.abs(i.Yaw - t.Yaw), Math
                            .abs(i.Roll - t.Roll)), this.RotatorSpeed = Math.max(s / h, ROTATOR_SPEED)) : this
                    .RotatorSpeed = ROTATOR_SPEED);
                break;
            case 1:
                var s, h;
                1 === this.RotatorSpeed && (0 !== this.Config.ChangeRailSpeed ? (s = this.Spline.GetSplineLength() /
                    this.Config.ChangeRailSpeed * SECOUND_TO_MS, h = Math.max(Math.abs(i.Pitch - t.Pitch),
                        Math.abs(i.Yaw - t.Yaw), Math.abs(i.Roll - t.Roll)), this.RotatorSpeed = Math.max(
                        h / s, ROTATOR_SPEED)) : this.RotatorSpeed = ROTATOR_SPEED)
        }
        GlobalData_1.GlobalData.IsPlayInEditor && CharacterRailSlideComponent_1.CharacterRailSlideComponent
            .DebugLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[RailSlide] UpdateRotatorSpeed", [
                "RotatorSpeed", this.RotatorSpeed
            ], ["cur", t], ["rot", i])
    }
    GetDefaultTriggerKey() {
        if (0 === this.Params?.RailType) return this.Params.DefaultTriggerKey
    }
    GetAccelerationSpeed(t, i) {
        return this.InChangeJumpState ? this.Config.JumpAcceleration : t < 1 ? this.Config.BaseAcceleration : 0 <
            i ? this.Config.AccelerationForUp : this.Config.AccelerationForDown
    }
    GetTargetSpeed(t, i) {
        return this.InChangeJumpState ? this.Config.TargetSpeedForJump : t < 1 ? this.RailInfo?.SlideSpeed ?? this
            .Config.BaseTargetSpeed : 0 < i ? this.RailInfo?.UpSpeed ?? this.Config.TargetSpeedForUp : this.RailInfo
            ?.DownSpeed ?? this.Config.TargetSpeedForDown
    }
}
exports.RailData = RailData;
class RailControlData {
    constructor(t) {
        this.Damping = 8, this.MaxAngularVelocity = 3, this.RegressionSpeed = 16, this.InputCoefficient = 20, this
            .Znl = 0, this.iAp = 0, this.rAp = Quat_1.Quat.Create(), this.oAp = !0, this.nAp = Vector_1.Vector
            .Create(), this.sAp = Vector_1.Vector.Create(), this.aAp = Vector_1.Vector.Create(), this.qse = Vector_1
            .Vector.Create(), this.hAp = 0, this.lAp = 0, this._Ap = 0, this.cz = Vector_1.Vector.Create(), this
            .SIa = 0, this.uAp = void 0, this.cAp = void 0, this.dAp = void 0, this.MGl = 0, this.Damping = t.横向控制参数
            .阻尼, this.MaxAngularVelocity = t.横向控制参数.最大角速度, this.RegressionSpeed = t.横向控制参数.回归强度, this
            .InputCoefficient = t.横向控制参数.输入系数
    }
    InitSplinePoints(t, i, s) {
        this.uAp = [], this.cAp = [], this.dAp = [];
        for (const h of i) this.uAp.push(h.Radius ?? 0), this.cAp.push(h.HalfAvailableAngle ?? 0), this.dAp.push(
            Rotator_1.Rotator.Create(h.Rotation?.Y ?? 0, h.Rotation?.Z ?? 0, h.Rotation?.X ?? 0)
            .Quaternion());
        this.oAp = t, this.SIa = s
    }
    UpdateRadiusAndAngle(i, s) {
        var t = i.GetSplinePointsNum();
        if (t <= 0) Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42, "[RailSlide] 样条点数量非法");
        else if (this.uAp && this.cAp && this.uAp.length === t && this.cAp.length === t && this.dAp && this.dAp
            .length === t)
            if (1 === t) this.Znl = this.uAp[0], this.iAp = this.cAp[0] * MathUtils_1.MathUtils.DegToRad;
            else {
                for (; this.MGl < t && i.GetDistanceAlongSplineAtSplinePoint(this.MGl) <= s;) this.MGl++;
                var h = MathUtils_1.MathUtils.Clamp(this.MGl - 1, 0, t - 1),
                    e = i.GetDistanceAlongSplineAtSplinePoint(h);
                if (t - 1 <= h) this.Znl = this.uAp[t - 1], this.iAp = this.cAp[t - 1] * MathUtils_1.MathUtils
                    .DegToRad;
                else {
                    var a = h + 1,
                        o = i.GetDistanceAlongSplineAtSplineInputKey(a);
                    let t = 0;
                    var r = o - e,
                        r = (1e-6 < r && (t = (s - e) / r, t = MathUtils_1.MathUtils.Clamp(t, 0, 1)), GlobalData_1
                            .GlobalData.IsPlayInEditor && CharacterRailSlideComponent_1.CharacterRailSlideComponent
                            .DebugLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                                "[RailSlide] UpdateRadiusAndAngle", ["alpha", t], ["currentDistance", s], [
                                    "prevDistance", e
                                ], ["nextDistance", o]), this.uAp[h]),
                        e = this.uAp[a],
                        o = (this.Znl = r + (e - r) * t, this.cAp[h]),
                        e = this.cAp[a],
                        r = (this.iAp = (o + (e - o) * t) * MathUtils_1.MathUtils.DegToRad, this.dAp[h]),
                        e = this.dAp[a];
                    Quat_1.Quat.Slerp(r, e, t, this.rAp), GlobalData_1.GlobalData.IsPlayInEditor &&
                        CharacterRailSlideComponent_1.CharacterRailSlideComponent.DebugLog && Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] UpdateRadiusAndAngle", ["Radius",
                            this.Znl
                        ], ["SingleMaxAngle", this.iAp * MathUtils_1.MathUtils.RadToDeg], ["prevIndex", h], [
                            "nextIndex", a
                        ])
                }
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42, "[RailSlide] 配置半径和样条点数量不对应")
    }
    UpdateSplineLocation(t, i) {
        GlobalData_1.GlobalData.IsPlayInEditor && CharacterRailSlideComponent_1.CharacterRailSlideComponent
            .DebugLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                "[RailSlide] UpdateSplineLocation", ["transform", t], ["gravity", i]);
        var s = t.GetLocation(),
            t = (this.sAp.DeepCopy(Vector_1.Vector.ForwardVectorProxy), t.GetRotation()
                .RotateVector(this.sAp, this.sAp), i.RotateVector(this.sAp, this.sAp), this.aAp.DeepCopy(Vector_1
                    .Vector.UpVectorProxy), this.rAp.RotateVector(this.aAp, this.aAp), i.RotateVector(this.aAp, this
                    .aAp), this.aAp.DotProduct(this.sAp));
        this.sAp.Multiply(t, this.cz), this.aAp.SubtractionEqual(this.cz), this.aAp.Normalize(), this.oAp || this
            .aAp.UnaryNegation(this.aAp), this.nAp.DeepCopy(s), this.qse.DeepCopy(this.aAp), this.qse.MultiplyEqual(
                this.Znl), this.qse.AdditionEqual(this.nAp), this.mAp(this.qse, this.sAp, this.aAp, this.Znl,
                ColorUtils_1.ColorUtils.LinearYellow), GlobalData_1.GlobalData.IsPlayInEditor &&
            CharacterRailSlideComponent_1.CharacterRailSlideComponent.DebugLog && Log_1.Log.CheckDebug() && Log_1
            .Log.Debug("Movement", 42, "[RailSlide] UpdateSplineLocation", ["Radius", this.Znl], ["SingleMaxAngle",
                this.iAp * MathUtils_1.MathUtils.RadToDeg
            ], ["DefaultLocation", this.nAp], ["CenterLocation", this.qse], ["ToCenterVector", this.aAp], [
                "SplineForwardVector", this.sAp
            ], ["DefaultQuat", this.rAp])
    }
    CalculateRad(t, i) {
        var t = t * MS_TO_SECOUND,
            i = MathUtils_1.MathUtils.Clamp(i, -1, 1),
            s = Math.abs(this.hAp) / this.iAp,
            s = Math.max(0, 1 - s),
            s = s * s;
        this._Ap = i * s * this.InputCoefficient - this.RegressionSpeed * this.hAp - this.Damping * this.lAp, this
            .lAp += this._Ap * t, this.lAp = MathUtils_1.MathUtils.Clamp(this.lAp, -this.MaxAngularVelocity, this
                .MaxAngularVelocity), this.hAp += this.lAp * t, this.hAp = MathUtils_1.MathUtils.Clamp(this.hAp, -
                this.iAp, this.iAp), (this.hAp >= this.iAp && 0 < this.lAp || this.hAp <= -this.iAp && this.lAp <
            0) && (this.lAp = 0), GlobalData_1.GlobalData.IsPlayInEditor && CharacterRailSlideComponent_1
            .CharacterRailSlideComponent.DebugLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                "[RailSlide] CalculateRad", ["deltaSeconds", t], ["input", i], ["CurrentRad", this.hAp], [
                    "CurrentAngularVelocity", this.lAp
                ], ["CurrentAngularAcceleration", this._Ap], ["inputScale", s])
    }
    CalculateLocation(t, i, s, h) {
        s.Reset(), h.Reset(), t <= 0 || this.Znl <= 0 || this.iAp <= 0 ? this._Ap = 0 : (this.CalculateRad(t, i * (
                this.oAp ? 1 : -1)), t = this.hAp * MathUtils_1.MathUtils.RadToDeg, this.Fih(this.qse,
                ColorUtils_1.ColorUtils.LinearRed), this.Fih(this.nAp, ColorUtils_1.ColorUtils.LinearWhite),
            this.gAp(this.nAp, this.qse, ColorUtils_1.ColorUtils.LinearRed), s.DeepCopy(this.aAp), s
            .RotateAngleAxis(t, this.sAp, s), this.cz.DeepCopy(s), this.oAp || this.cz.UnaryNegation(this.cz),
            MathUtils_1.MathUtils.LookRotationForwardFirst(this.sAp, this.cz, h), h.Normalize(h), s
            .MultiplyEqual(-this.Znl), s.AdditionEqual(this.qse), this.cz.MultiplyEqual(this.SIa), s
            .AdditionEqual(this.cz), this.Fih(s, ColorUtils_1.ColorUtils.LinearGreen), this.gAp(s, this.qse,
                ColorUtils_1.ColorUtils.LinearBlue), s.SubtractionEqual(this.nAp), GlobalData_1.GlobalData
            .IsPlayInEditor && CharacterRailSlideComponent_1.CharacterRailSlideComponent.DebugLog && Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] CalculateLocation", [
                "outLocalRotator", h
            ], ["outOffsetLocation", s]))
    }
    Fih(t, i, s = 30) {
        GlobalData_1.GlobalData.IsPlayInEditor && CharacterRailSlideComponent_1.CharacterRailSlideComponent
            .DebugLog && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), s,
                10, i)
    }
    gAp(t, i, s) {
        GlobalData_1.GlobalData.IsPlayInEditor && CharacterRailSlideComponent_1.CharacterRailSlideComponent
            .DebugLog && UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, t.ToUeVector(), i
                .ToUeVector(), 100, s)
    }
    mAp(t, i, s, h, e) {
        GlobalData_1.GlobalData.IsPlayInEditor && CharacterRailSlideComponent_1.CharacterRailSlideComponent
            .DebugLog && (this.cz.DeepCopy(i), this.cz.CrossProduct(s, this.cz), i = this.cz, UE.KismetSystemLibrary
                .D_DrawDebugCircle(GlobalData_1.GlobalData.World, t.ToUeVector(), h, 60, e, void 0, void 0, i
                    .ToUeVector(), s.ToUeVector()))
    }
}
//# sourceMappingURL=CharacterRailSlideDefine.js.map
