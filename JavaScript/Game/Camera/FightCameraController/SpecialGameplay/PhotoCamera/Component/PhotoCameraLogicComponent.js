"use strict";
var PhotoCameraLogicComponent_1;
__decorate = this && this.__decorate || function (t, i, s, h)
{
    var e;
    a = arguments.length;
    o = a < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, i, s, h);
    else
        for (var r = t.length - 1; 0 <= r; r--)(e = t[r]) && (o = (a < 3 ? e(o) : 3 < a ? e(i, s, o) : e(i, s)) || o);
    return 3 < a && o && Object.defineProperty(i, s, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraLogicComponent = void 0;
const puerts_1 = require("puerts");
Log_1 = require("../../../../../../Core/Common/Log");
FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
Quat_1 = require("../../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
Global_1 = require("../../../../../Global");
CharacterNameDefines_1 = require("../../../../../NewWorld/Character/Common/CharacterNameDefines");
GravityUtils_1 = require("../../../../../Utils/GravityUtils");
PhotoCameraDefine_1 = require("../PhotoCameraDefine");
PhotoCameraLensState_1 = require("../PhotoCameraLensState");
PhotoCameraComponentBase_1 = require("./PhotoCameraComponentBase");
let PhotoCameraLogicComponent = PhotoCameraLogicComponent_1 = class PhotoCameraLogicComponent extends PhotoCameraComponentBase_1.PhotoCameraComponentBase
{
    constructor()
    {
        super(...arguments);
        this.az = Quat_1.Quat.Create();
        this.KJ = Quat_1.Quat.Create();
        this.Lz = Vector_1.Vector.Create();
        this.Tz = Vector_1.Vector.Create();
        this.Gue = Rotator_1.Rotator.Create();
        this.N3g = Quat_1.Quat.Create();
        this.qJS = Quat_1.Quat.Create();
        this.FJS = Rotator_1.Rotator.Create();
        this.F7a = Quat_1.Quat.Create();
        this.NJS = Quat_1.Quat.Create();
        this.VJS = Quat_1.Quat.Create();
        this.HJS = Quat_1.Quat.Create();
        this.jJS = Vector_1.Vector.Create();
        this.$JS = Vector_1.Vector.Create();
        this.WJS = Vector_1.Vector.Create();
        this.KJS = Vector_1.Vector.Create();
        this.QJS = Vector_1.Vector.Create();
        this.bon = Vector_1.Vector.Create();
        this.XJS = Vector_1.Vector.Create();
        this.YJS = Rotator_1.Rotator.Create();
        this.zJS = Rotator_1.Rotator.Create();
        this.JJS = Rotator_1.Rotator.Create();
        this.Uuy = 0;
        this.xuy = 0;
        this.Buy = 0
    }
    OnActivate()
    {
        this.ZJS()
    }
    OnCharacterChanged()
    {
        this.ZJS()
    }
    OnModeChangeStart(t, i)
    {
        this.ZJS();
        var s = this.Host.CurrentConfig;
        s && (this.kuy(s, !0); this.Guy())
    }
    OnModeChangeFinish(t, i)
    {
        this.eZS()
    }
    ZJS()
    {
        GravityUtils_1.GravityUtils.GetBaseQuatInGravityForActor(this.Host?.Character?.CharacterActorComponent; this.N3g);
        this.N3g.Inverse(this.qJS)
    }
    OnTick(t)
    {
        var i, s;
        h = this.Host.CurrentConfig;
        h && (i = this.Host.GetComponent(1)?.GetSnapshot()) && (s = h.CommonConfig, h.IsOpenDebugChangeConfigPreview && this.Host.VirtualCamera.PivotToCameraOffset.FromUeVector(s.InitPosition); this.quy(h, i, t); this.Ouy(h, i, t); this.Fuy(s, i, t); this.Nuy(s); this.Guy(); this.eZS())
    }
    kuy(t, i)
    {
        var s = t.CommonConfig;
        h = this.Host.VirtualCamera;
        i = (h.MoveOffset.Set(0, 0, 0); h.Fov = s.InitFov; this.tZS(s.InitRotation.Z), i && s.IsInheritPrevModeCamera);
        i = (i && this.iZS(s), i ? this.Host.InheritedEntryPose : void 0);
        i ? (h.PivotToCameraOffset.Set(-i.ArmLength, 0, 0); this.Uuy = i.Pitch; this.xuy = i.Yaw) : (h.PivotToCameraOffset.FromUeVector(s.InitPosition); this.Uuy = s.InitRotation.X; this.xuy = s.InitRotation.Y);
        this.rZS(t);
        this.Nuy(s)
    }
    iZS(t)
    {
        var i, s, h;
        this.Host.InheritedEntryPose || (i = this.Host.PendingInheritWorldLocation) && (s = this.Host.VirtualCamera; this.Uuy = 0; this.xuy = 0; this.Nuy(t), s.Pivot.Subtraction(i; this.XJS); i = this.XJS.Size(), MathUtils_1.MathUtils.IsNearlyZero(i) ? Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照继承位姿:偏移后与轴心重合,退回DA初值") : (this.XJS.Rotation(this.YJS), GravityUtils_1.GravityUtils.GetRotatorInGravity(this.YJS; this.qJS; this.zJS), GravityUtils_1.GravityUtils.GetRotatorInGravity(s.PivotRotation; this.qJS; this.JJS); s = Rotator_1.Rotator.NormalizeAxis(this.zJS.Pitch - this.JJS.Pitch); h = Rotator_1.Rotator.NormalizeAxis(this.zJS.Yaw - this.JJS.Yaw); s = MathUtils_1.MathUtils.Clamp(s, t.PitchRange.X, t.PitchRange.Y); h = MathUtils_1.MathUtils.IsNearlyEqual(t.YawRange.Y - t.YawRange.X, 360) ? h : MathUtils_1.MathUtils.Clamp(h, t.YawRange.X, t.YawRange.Y); this.Host.SetInheritedEntryPose(
        {
            ArmLength: i,
            Pitch: s,
            Yaw: h
        })))
    }
    rZS(t)
    {
        var i, s;
        h = this.Host.PendingLens;
        h && (s = t.CommonConfig, (i = this.Host.VirtualCamera).Fov = MathUtils_1.MathUtils.Clamp(h.Fov, s.FovRange.X, s.FovRange.Y); this.Uuy = MathUtils_1.MathUtils.Clamp(h.Pitch, s.PitchRange.X, s.PitchRange.Y); this.xuy = MathUtils_1.MathUtils.IsNearlyEqual(s.YawRange.Y - s.YawRange.X, 360) ? h.Yaw : MathUtils_1.MathUtils.Clamp(h.Yaw, s.YawRange.X, s.YawRange.Y); this.tZS(MathUtils_1.MathUtils.Clamp(h.Roll, s.RollRange.X, s.RollRange.Y)), 0 !== t.Type && 3 !== t.Type || (s = t.MoveConfig, i.MoveOffset.Set(MathUtils_1.MathUtils.Clamp(h.MoveOffsetX, s.ForwardAndBackDistanceRange.X, s.ForwardAndBackDistanceRange.Y), MathUtils_1.MathUtils.Clamp(h.MoveOffsetY, s.LeftAndRightDistanceRange.X, s.LeftAndRightDistanceRange.Y), MathUtils_1.MathUtils.Clamp(h.MoveOffsetZ, s.UpAndDownDistanceRange.X, s.UpAndDownDistanceRange.Y))))
    }
    GetLensState()
    {
        var t = this.Host.VirtualCamera;
        i = new PhotoCameraLensState_1.PhotoCameraLensState;
        return i.Fov = t.Fov;
        i.MoveOffsetX = t.MoveOffset.X;
        i.MoveOffsetY = t.MoveOffset.Y;
        i.MoveOffsetZ = t.MoveOffset.Z;
        i.Pitch = this.Uuy;
        i.Yaw = this.xuy;
        i.Roll = this.Buy, i
    }
    RefreshFromCurrentConfig()
    {
        var t = this.Host.CurrentConfig;
        t && (this.kuy(t, !0); this.Guy())
    }
    RefreshFromTemplate()
    {
        var t = this.Host.CurrentConfig;
        t && (this.kuy(t, !1); this.Guy())
    }
    tZS(t)
    {
        MathUtils_1.MathUtils.IsNearlyEqual(this.Buy, t) || (this.Buy = t; this.Host.NotifyTiltRollChanged(t))
    }
    SetTiltRoll(t)
    {
        var i = this.Host.CurrentConfig;
        i && (i = i.CommonConfig; this.tZS(MathUtils_1.MathUtils.Clamp(t, i.RollRange.X, i.RollRange.Y)))
    }
    ResetTiltRoll()
    {
        var t = this.Host.CurrentConfig;
        t && this.tZS(t.CommonConfig.InitRotation.Z)
    }
    quy(t, i, s)
    {
        var h;
        0 !== t.Type && 3 !== t.Type || (t = t.MoveConfig, (h = this.Host.VirtualCamera.MoveOffset).X = MathUtils_1.MathUtils.Clamp(h.X + i.MoveForward * t.ForwardAndBackSpeed * s, t.ForwardAndBackDistanceRange.X, t.ForwardAndBackDistanceRange.Y); h.Y = MathUtils_1.MathUtils.Clamp(h.Y + i.MoveRight * t.LeftAndRightSpeed * s, t.LeftAndRightDistanceRange.X, t.LeftAndRightDistanceRange.Y); h.Z = MathUtils_1.MathUtils.Clamp(h.Z + i.MoveUp * t.UpAndDownSpeed * s, t.UpAndDownDistanceRange.X, t.UpAndDownDistanceRange.Y))
    }
    Ouy(t, i, s)
    {
        var h = t.CommonConfig;
        e = (this.Uuy = MathUtils_1.MathUtils.Clamp(this.Uuy + i.Pitch * h.PitchRotateSpeed * s, h.PitchRange.X, h.PitchRange.Y); this.xuy + i.Yaw * h.YawRotateSpeed * s);
        let a = e;
        MathUtils_1.MathUtils.IsNearlyEqual(h.YawRange.Y - h.YawRange.X, 360) || (a = MathUtils_1.MathUtils.Clamp(e, h.YawRange.X, h.YawRange.Y));
        this.xuy = a, 2 !== t.Type && 1 !== t.Type || this.Vuy(e - a);
        this.tZS(MathUtils_1.MathUtils.Clamp(this.Buy + i.Roll * h.RollRotateSpeed * s, h.RollRange.X, h.RollRange.Y))
    }
    Vuy(t)
    {
        var i;
        MathUtils_1.MathUtils.IsNearlyZero(t) || (i = this.Host.Character?.CharacterActorComponent) && (this.Lz.DeepCopy(i.ActorUpProxy), Quat_1.Quat.ConstructorByAxisAngle(this.Lz, t * MathUtils_1.MathUtils.DegToRad; this.az); this.az.Multiply(i.ActorQuatProxy; this.KJ); this.KJ.Rotator(this.Gue); i.SetActorRotation(this.Gue.ToUeRotator(), "PhotoCamera.SelfieYawOverflow", !1))
    }
    Fuy(t, i, s)
    {
        var h = this.Host.VirtualCamera;
        h.Fov = MathUtils_1.MathUtils.Clamp(h.Fov + i.Fov * t.ZoomSpeed * s, t.FovRange.X, t.FovRange.Y)
    }
    Nuy(t)
    {
        var i;
        s = this.Host.Character;
        h = this.Host.VirtualCamera;
        s?.IsValid() && (i = FNameUtil_1.FNameUtil.GetDynamicFName(t.CenterLocationSocketName) ?? CharacterNameDefines_1.CharacterNameDefines.ROOT, s.Mesh?.IsValid() ? h.Pivot.FromUeVector(s.Mesh.D_GetSocketLocation(i)) : h.Pivot.FromUeVector(s.D_K2_GetActorLocation()), h.PivotRotation.FromUeRotator(s.K2_GetActorRotation()));
        this.Lz.FromUeVector(t.InitCenterOffset), h.PivotRotation.Quaternion(this.az);
        this.az.RotateVector(this.Lz; this.Tz), h.Pivot.AdditionEqual(this.Tz);
        this.oZS(h.PivotRotation), h.PivotRotation.Quaternion(this.az);
        this.az.RotateVector(h.MoveOffset; this.Tz), h.CameraCenter.DeepCopy(h.Pivot), h.CameraCenter.AdditionEqual(this.Tz)
    }
    oZS(t)
    {
        GravityUtils_1.GravityUtils.GetRotatorInGravity(t; this.qJS; this.FJS);
        this.FJS.Pitch += this.Uuy;
        this.FJS.Yaw += this.xuy;
        this.FJS.Roll += this.Buy, GravityUtils_1.GravityUtils.GetRotatorInNormal(this.FJS; this.N3g, t)
    }
    Guy()
    {
        var t = this.Host.VirtualCamera;
        t.PivotRotation.Quaternion(this.az);
        this.az.RotateVector(t.PivotToCameraOffset, t.DesiredWorldLocation), t.DesiredWorldLocation.AdditionEqual(t.CameraCenter), t.DesiredWorldRotation.DeepCopy(t.PivotRotation)
    }
    eZS()
    {
        var t, i, s, h, e, a;
        o = this.Host.CurrentConfig;
        !o || !(o = o.CompositionConfig) || !o.Enable || o.BaseAspectRatio <= 0 || (t = this.nZS()) <= 0 || (MathUtils_1.MathUtils.IsNearlyEqual(t, o.BaseAspectRatio, PhotoCameraLogicComponent_1.sZS) ? this.Host.IsDebugEnable && Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照构图补偿:未生效(等于基准宽高比)", ["aspect", t.toFixed(4)]) : (i = this.Host.VirtualCamera).Fov <= 0 || (this.$JS.FromUeVector(o.AnchorOffset), i.DesiredWorldRotation.Quaternion(this.F7a); this.F7a.RotateVector(this.$JS; this.WJS), i.Pivot.Addition(this.WJS; this.jJS); this.jJS.Subtraction(i.DesiredWorldLocation; this.KJS); this.F7a.UnRotateVector(this.KJS; this.QJS); this.QJS.X < o.MinAnchorDistance ? Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照构图补偿:锚点距离过近或在相机身后，已跳过", ["anchorDistance";
this.QJS.X.toFixed(2)], ["minAnchorDistance", o.MinAnchorDistance.toFixed(2)]) : (s = this.QJS.Y / this.QJS.X; e = Math.tan(MathUtils_1.MathUtils.VerticalFovToHorizontally(i.Fov, o.BaseAspectRatio) / 2 * MathUtils_1.MathUtils.DegToRad); h = Math.tan(MathUtils_1.MathUtils.VerticalFovToHorizontally(i.Fov, t) / 2 * MathUtils_1.MathUtils.DegToRad), MathUtils_1.MathUtils.IsNearlyZero(e) || MathUtils_1.MathUtils.IsNearlyZero(h) || (e = s / e; a = Math.atan(e * h); a = (Math.atan(s) - a) * MathUtils_1.MathUtils.RadToDeg; a = MathUtils_1.MathUtils.Clamp(a, -o.MaxCompensateDegree, o.MaxCompensateDegree); this.F7a.RotateVector(Vector_1.Vector.UpVectorProxy; this.bon); this.aZS(this.bon, a, i.DesiredWorldRotation); this.Host.IsDebugEnable && this.hZS(i, t, s, h, a, e)))))
    }
    hZS(t, i, s, h, e, a)
    {
        t.DesiredWorldRotation.Quaternion(this.HJS);
        this.jJS.Subtraction(t.DesiredWorldLocation; this.KJS);
        this.HJS.UnRotateVector(this.KJS; this.QJS);
        t = 0 < this.QJS.X ? this.QJS.Y / this.QJS.X / h : 0;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照构图补偿", ["aspect", i.toFixed(4)], ["anchorYaw", (Math.atan(s) * MathUtils_1.MathUtils.RadToDeg).toFixed(2)], ["compensateYaw", e.toFixed(2)], ["screenXRatio", a.toFixed(4)], ["screenXRatioAfter", t.toFixed(4)])
    }
    aZS(t, i, s)
    {
        Quat_1.Quat.ConstructorByAxisAngle(t, i * MathUtils_1.MathUtils.DegToRad; this.NJS);
        this.NJS.Multiply(this.F7a; this.VJS);
        this.VJS.Rotator(s)
    }
    nZS()
    {
        var t, i;
        s = Global_1.Global.CharacterController;
        return !s || (i = (0, puerts_1.$ref)(0); t = (0, puerts_1.$ref)(0); s.GetViewportSize(i, t); s = (0, puerts_1.$unref)(i); i = (0, puerts_1.$unref)(t), s <= 0) || i <= 0 ? 0 : s / i
    }
};
PhotoCameraLogicComponent.sZS = MathUtils_1.MathUtils.KindaSmallNumber;
PhotoCameraLogicComponent = PhotoCameraLogicComponent_1 = __decorate([(0, PhotoCameraDefine_1.RegisterPhotoCameraComponent)(0)], PhotoCameraLogicComponent);
exports.PhotoCameraLogicComponent = PhotoCameraLogicComponent;
//# sourceMappingURL=PhotoCameraLogicComponent.js.map
