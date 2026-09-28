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
        this.hwS = Quat_1.Quat.Create();
        this.lwS = Rotator_1.Rotator.Create();
        this.F7a = Quat_1.Quat.Create();
        this._wS = Quat_1.Quat.Create();
        this.uwS = Quat_1.Quat.Create();
        this.cwS = Quat_1.Quat.Create();
        this.dwS = Vector_1.Vector.Create();
        this.mwS = Vector_1.Vector.Create();
        this.gwS = Vector_1.Vector.Create();
        this.fwS = Vector_1.Vector.Create();
        this.CwS = Vector_1.Vector.Create();
        this.bon = Vector_1.Vector.Create();
        this.pwS = Vector_1.Vector.Create();
        this.vwS = Rotator_1.Rotator.Create();
        this.ywS = Rotator_1.Rotator.Create();
        this.SwS = Rotator_1.Rotator.Create();
        this.U1y = 0;
        this.x1y = 0;
        this.B1y = 0
    }
    OnActivate()
    {
        this.MwS()
    }
    OnCharacterChanged()
    {
        this.MwS()
    }
    OnModeChangeStart(t, i)
    {
        this.MwS();
        var s = this.Host.CurrentConfig;
        s && (this.k1y(s, !0); this.G1y())
    }
    OnModeChangeFinish(t, i)
    {
        this.EwS()
    }
    MwS()
    {
        GravityUtils_1.GravityUtils.GetBaseQuatInGravityForActor(this.Host?.Character?.CharacterActorComponent; this.N3g);
        this.N3g.Inverse(this.hwS)
    }
    OnTick(t)
    {
        var i, s;
        h = this.Host.CurrentConfig;
        h && (i = this.Host.GetComponent(1)?.GetSnapshot()) && (s = h.CommonConfig, h.IsOpenDebugChangeConfigPreview && this.Host.VirtualCamera.PivotToCameraOffset.FromUeVector(s.InitPosition); this.q1y(h, i, t); this.O1y(h, i, t); this.F1y(s, i, t); this.N1y(s); this.G1y(); this.EwS())
    }
    k1y(t, i)
    {
        var s = t.CommonConfig;
        h = this.Host.VirtualCamera;
        i = (h.MoveOffset.Set(0, 0, 0); h.Fov = s.InitFov; this.IwS(s.InitRotation.Z), i && s.IsInheritPrevModeCamera);
        i = (i && this.TwS(s), i ? this.Host.InheritedEntryPose : void 0);
        i ? (h.PivotToCameraOffset.Set(-i.ArmLength, 0, 0); this.U1y = i.Pitch; this.x1y = i.Yaw) : (h.PivotToCameraOffset.FromUeVector(s.InitPosition); this.U1y = s.InitRotation.X; this.x1y = s.InitRotation.Y);
        this.RwS(t);
        this.N1y(s)
    }
    TwS(t)
    {
        var i, s, h;
        this.Host.InheritedEntryPose || (i = this.Host.PendingInheritWorldLocation) && (s = this.Host.VirtualCamera; this.U1y = 0; this.x1y = 0; this.N1y(t), s.Pivot.Subtraction(i; this.pwS); i = this.pwS.Size(), MathUtils_1.MathUtils.IsNearlyZero(i) ? Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照继承位姿:偏移后与轴心重合,退回DA初值") : (this.pwS.Rotation(this.vwS), GravityUtils_1.GravityUtils.GetRotatorInGravity(this.vwS; this.hwS; this.ywS), GravityUtils_1.GravityUtils.GetRotatorInGravity(s.PivotRotation; this.hwS; this.SwS); s = Rotator_1.Rotator.NormalizeAxis(this.ywS.Pitch - this.SwS.Pitch); h = Rotator_1.Rotator.NormalizeAxis(this.ywS.Yaw - this.SwS.Yaw); s = MathUtils_1.MathUtils.Clamp(s, t.PitchRange.X, t.PitchRange.Y); h = MathUtils_1.MathUtils.IsNearlyEqual(t.YawRange.Y - t.YawRange.X, 360) ? h : MathUtils_1.MathUtils.Clamp(h, t.YawRange.X, t.YawRange.Y); this.Host.SetInheritedEntryPose(
        {
            ArmLength: i,
            Pitch: s,
            Yaw: h
        })))
    }
    RwS(t)
    {
        var i, s;
        h = this.Host.PendingLens;
        h && (s = t.CommonConfig, (i = this.Host.VirtualCamera).Fov = MathUtils_1.MathUtils.Clamp(h.Fov, s.FovRange.X, s.FovRange.Y); this.U1y = MathUtils_1.MathUtils.Clamp(h.Pitch, s.PitchRange.X, s.PitchRange.Y); this.x1y = MathUtils_1.MathUtils.IsNearlyEqual(s.YawRange.Y - s.YawRange.X, 360) ? h.Yaw : MathUtils_1.MathUtils.Clamp(h.Yaw, s.YawRange.X, s.YawRange.Y); this.IwS(MathUtils_1.MathUtils.Clamp(h.Roll, s.RollRange.X, s.RollRange.Y)), 0 !== t.Type && 3 !== t.Type || (s = t.MoveConfig, i.MoveOffset.Set(MathUtils_1.MathUtils.Clamp(h.MoveOffsetX, s.ForwardAndBackDistanceRange.X, s.ForwardAndBackDistanceRange.Y), MathUtils_1.MathUtils.Clamp(h.MoveOffsetY, s.LeftAndRightDistanceRange.X, s.LeftAndRightDistanceRange.Y), MathUtils_1.MathUtils.Clamp(h.MoveOffsetZ, s.UpAndDownDistanceRange.X, s.UpAndDownDistanceRange.Y))))
    }
    GetLensState()
    {
        var t = this.Host.VirtualCamera;
        i = new PhotoCameraLensState_1.PhotoCameraLensState;
        return i.Fov = t.Fov;
        i.MoveOffsetX = t.MoveOffset.X;
        i.MoveOffsetY = t.MoveOffset.Y;
        i.MoveOffsetZ = t.MoveOffset.Z;
        i.Pitch = this.U1y;
        i.Yaw = this.x1y;
        i.Roll = this.B1y, i
    }
    RefreshFromCurrentConfig()
    {
        var t = this.Host.CurrentConfig;
        t && (this.k1y(t, !0); this.G1y())
    }
    RefreshFromTemplate()
    {
        var t = this.Host.CurrentConfig;
        t && (this.k1y(t, !1); this.G1y())
    }
    IwS(t)
    {
        MathUtils_1.MathUtils.IsNearlyEqual(this.B1y, t) || (this.B1y = t; this.Host.NotifyTiltRollChanged(t))
    }
    SetTiltRoll(t)
    {
        var i = this.Host.CurrentConfig;
        i && (i = i.CommonConfig; this.IwS(MathUtils_1.MathUtils.Clamp(t, i.RollRange.X, i.RollRange.Y)))
    }
    ResetTiltRoll()
    {
        var t = this.Host.CurrentConfig;
        t && this.IwS(t.CommonConfig.InitRotation.Z)
    }
    q1y(t, i, s)
    {
        var h;
        0 !== t.Type && 3 !== t.Type || (t = t.MoveConfig, (h = this.Host.VirtualCamera.MoveOffset).X = MathUtils_1.MathUtils.Clamp(h.X + i.MoveForward * t.ForwardAndBackSpeed * s, t.ForwardAndBackDistanceRange.X, t.ForwardAndBackDistanceRange.Y); h.Y = MathUtils_1.MathUtils.Clamp(h.Y + i.MoveRight * t.LeftAndRightSpeed * s, t.LeftAndRightDistanceRange.X, t.LeftAndRightDistanceRange.Y); h.Z = MathUtils_1.MathUtils.Clamp(h.Z + i.MoveUp * t.UpAndDownSpeed * s, t.UpAndDownDistanceRange.X, t.UpAndDownDistanceRange.Y))
    }
    O1y(t, i, s)
    {
        var h = t.CommonConfig;
        e = (this.U1y = MathUtils_1.MathUtils.Clamp(this.U1y + i.Pitch * h.PitchRotateSpeed * s, h.PitchRange.X, h.PitchRange.Y); this.x1y + i.Yaw * h.YawRotateSpeed * s);
        let a = e;
        MathUtils_1.MathUtils.IsNearlyEqual(h.YawRange.Y - h.YawRange.X, 360) || (a = MathUtils_1.MathUtils.Clamp(e, h.YawRange.X, h.YawRange.Y));
        this.x1y = a, 2 !== t.Type && 1 !== t.Type || this.V1y(e - a);
        this.IwS(MathUtils_1.MathUtils.Clamp(this.B1y + i.Roll * h.RollRotateSpeed * s, h.RollRange.X, h.RollRange.Y))
    }
    V1y(t)
    {
        var i;
        MathUtils_1.MathUtils.IsNearlyZero(t) || (i = this.Host.Character?.CharacterActorComponent) && (this.Lz.DeepCopy(i.ActorUpProxy), Quat_1.Quat.ConstructorByAxisAngle(this.Lz, t * MathUtils_1.MathUtils.DegToRad; this.az); this.az.Multiply(i.ActorQuatProxy; this.KJ); this.KJ.Rotator(this.Gue); i.SetActorRotation(this.Gue.ToUeRotator(), "PhotoCamera.SelfieYawOverflow", !1))
    }
    F1y(t, i, s)
    {
        var h = this.Host.VirtualCamera;
        h.Fov = MathUtils_1.MathUtils.Clamp(h.Fov + i.Fov * t.ZoomSpeed * s, t.FovRange.X, t.FovRange.Y)
    }
    N1y(t)
    {
        var i;
        s = this.Host.Character;
        h = this.Host.VirtualCamera;
        s?.IsValid() && (i = FNameUtil_1.FNameUtil.GetDynamicFName(t.CenterLocationSocketName) ?? CharacterNameDefines_1.CharacterNameDefines.ROOT, s.Mesh?.IsValid() ? h.Pivot.FromUeVector(s.Mesh.D_GetSocketLocation(i)) : h.Pivot.FromUeVector(s.D_K2_GetActorLocation()), h.PivotRotation.FromUeRotator(s.K2_GetActorRotation()));
        this.Lz.FromUeVector(t.InitCenterOffset), h.PivotRotation.Quaternion(this.az);
        this.az.RotateVector(this.Lz; this.Tz), h.Pivot.AdditionEqual(this.Tz);
        this.wwS(h.PivotRotation), h.PivotRotation.Quaternion(this.az);
        this.az.RotateVector(h.MoveOffset; this.Tz), h.CameraCenter.DeepCopy(h.Pivot), h.CameraCenter.AdditionEqual(this.Tz)
    }
    wwS(t)
    {
        GravityUtils_1.GravityUtils.GetRotatorInGravity(t; this.hwS; this.lwS);
        this.lwS.Pitch += this.U1y;
        this.lwS.Yaw += this.x1y;
        this.lwS.Roll += this.B1y, GravityUtils_1.GravityUtils.GetRotatorInNormal(this.lwS; this.N3g, t)
    }
    G1y()
    {
        var t = this.Host.VirtualCamera;
        t.PivotRotation.Quaternion(this.az);
        this.az.RotateVector(t.PivotToCameraOffset, t.DesiredWorldLocation), t.DesiredWorldLocation.AdditionEqual(t.CameraCenter), t.DesiredWorldRotation.DeepCopy(t.PivotRotation)
    }
    EwS()
    {
        var t, i, s, h, e, a;
        o = this.Host.CurrentConfig;
        !o || !(o = o.CompositionConfig) || !o.Enable || o.BaseAspectRatio <= 0 || (t = this.LwS()) <= 0 || (MathUtils_1.MathUtils.IsNearlyEqual(t, o.BaseAspectRatio, PhotoCameraLogicComponent_1.PwS) ? this.Host.IsDebugEnable && Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照构图补偿:未生效(等于基准宽高比)", ["aspect", t.toFixed(4)]) : (i = this.Host.VirtualCamera).Fov <= 0 || (this.mwS.FromUeVector(o.AnchorOffset), i.DesiredWorldRotation.Quaternion(this.F7a); this.F7a.RotateVector(this.mwS; this.gwS), i.Pivot.Addition(this.gwS; this.dwS); this.dwS.Subtraction(i.DesiredWorldLocation; this.fwS); this.F7a.UnRotateVector(this.fwS; this.CwS); this.CwS.X < o.MinAnchorDistance ? Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照构图补偿:锚点距离过近或在相机身后，已跳过", ["anchorDistance";
this.CwS.X.toFixed(2)], ["minAnchorDistance", o.MinAnchorDistance.toFixed(2)]) : (s = this.CwS.Y / this.CwS.X; e = Math.tan(MathUtils_1.MathUtils.VerticalFovToHorizontally(i.Fov, o.BaseAspectRatio) / 2 * MathUtils_1.MathUtils.DegToRad); h = Math.tan(MathUtils_1.MathUtils.VerticalFovToHorizontally(i.Fov, t) / 2 * MathUtils_1.MathUtils.DegToRad), MathUtils_1.MathUtils.IsNearlyZero(e) || MathUtils_1.MathUtils.IsNearlyZero(h) || (e = s / e; a = Math.atan(e * h); a = (Math.atan(s) - a) * MathUtils_1.MathUtils.RadToDeg; a = MathUtils_1.MathUtils.Clamp(a, -o.MaxCompensateDegree, o.MaxCompensateDegree); this.F7a.RotateVector(Vector_1.Vector.UpVectorProxy; this.bon); this.bwS(this.bon, a, i.DesiredWorldRotation); this.Host.IsDebugEnable && this.DwS(i, t, s, h, a, e)))))
    }
    DwS(t, i, s, h, e, a)
    {
        t.DesiredWorldRotation.Quaternion(this.cwS);
        this.dwS.Subtraction(t.DesiredWorldLocation; this.fwS);
        this.cwS.UnRotateVector(this.fwS; this.CwS);
        t = 0 < this.CwS.X ? this.CwS.Y / this.CwS.X / h : 0;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照构图补偿", ["aspect", i.toFixed(4)], ["anchorYaw", (Math.atan(s) * MathUtils_1.MathUtils.RadToDeg).toFixed(2)], ["compensateYaw", e.toFixed(2)], ["screenXRatio", a.toFixed(4)], ["screenXRatioAfter", t.toFixed(4)])
    }
    bwS(t, i, s)
    {
        Quat_1.Quat.ConstructorByAxisAngle(t, i * MathUtils_1.MathUtils.DegToRad; this._wS);
        this._wS.Multiply(this.F7a; this.uwS);
        this.uwS.Rotator(s)
    }
    LwS()
    {
        var t, i;
        s = Global_1.Global.CharacterController;
        return !s || (i = (0, puerts_1.$ref)(0); t = (0, puerts_1.$ref)(0); s.GetViewportSize(i, t); s = (0, puerts_1.$unref)(i); i = (0, puerts_1.$unref)(t), s <= 0) || i <= 0 ? 0 : s / i
    }
};
PhotoCameraLogicComponent.PwS = MathUtils_1.MathUtils.KindaSmallNumber;
PhotoCameraLogicComponent = PhotoCameraLogicComponent_1 = __decorate([(0, PhotoCameraDefine_1.RegisterPhotoCameraComponent)(0)], PhotoCameraLogicComponent);
exports.PhotoCameraLogicComponent = PhotoCameraLogicComponent;
//# sourceMappingURL=PhotoCameraLogicComponent.js.map
