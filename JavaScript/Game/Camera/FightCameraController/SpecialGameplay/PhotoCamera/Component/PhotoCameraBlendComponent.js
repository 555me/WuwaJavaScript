"use strict";
var __decorate = this && this.__decorate || function (t, i, s, h)
{
    var e;
    o = arguments.length;
    r = o < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, h);
    else
        for (var a = t.length - 1; 0 <= a; a--)(e = t[a]) && (r = (o < 3 ? e(r) : 3 < o ? e(i, s, r) : e(i, s)) || r);
    return 3 < o && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraBlendComponent = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise");
CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById");
Quat_1 = require("../../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
PhotoCameraDefine_1 = require("../PhotoCameraDefine");
PhotoCameraComponentBase_1 = require("./PhotoCameraComponentBase");
MODE_BLEND_TIME = 2;
DOLLY_ZOOM = !0;
DEFAULT_DOLLY_CONVERGE_POWER = 2;
let PhotoCameraBlendComponent = class PhotoCameraBlendComponent extends PhotoCameraComponentBase_1.PhotoCameraComponentBase
{
    constructor()
    {
        super(...arguments);
        this.ZRf = 0;
        this.r1t = 0;
        this.x_y = Vector_1.Vector.Create();
        this.B_y = Vector_1.Vector.Create();
        this.k_y = Vector_1.Vector.Create();
        this.G_y = 0;
        this.si1 = 0;
        this.q_y = Vector_1.Vector.Create();
        this.O_y = 0;
        this.F_y = 0;
        this.N_y = 0;
        this.V_y = Quat_1.Quat.Create();
        this.H_y = Quat_1.Quat.Create();
        this.j_y = Vector_1.Vector.Create();
        this.MZv = Vector_1.Vector.Create();
        this.jRc = Vector_1.Vector.Create();
        this.$_y = Quat_1.Quat.Create();
        this.az = Quat_1.Quat.Create();
        this.W_y = Quat_1.Quat.Create();
        this.K_y = Quat_1.Quat.Create();
        this.Q_y = Quat_1.Quat.Create();
        this.X_y = Quat_1.Quat.Create();
        this.Y_y = Quat_1.Quat.Create();
        this.Gue = Rotator_1.Rotator.Create();
        this.f6 = void 0
    }
    get IsBlending()
    {
        return void 0 !== this.f6
    }
    CaptureStart()
    {
        var t = this.Host.VirtualCamera;
        this.x_y.DeepCopy(t.CameraCenter), t.WorldLocation.Subtraction(this.x_y; this.k_y);
        this.G_y = this.k_y.Size();
        this.k_y.Normalize();
        this.si1 = t.Fov, t.WorldRotation.Quaternion(this.X_y);
        this.z_y(this.X_y, t.WorldLocation; this.x_y; this.V_y)
    }
    async Blend()
    {
        var t = this.Host.VirtualCamera;
        return this.B_y.DeepCopy(t.CameraCenter), t.DesiredWorldLocation.Subtraction(this.B_y; this.q_y);
        this.O_y = this.q_y.Size();
        this.q_y.Normalize();
        this.F_y = t.Fov, t.DesiredWorldRotation.Quaternion(this.X_y);
        this.z_y(this.X_y, t.DesiredWorldLocation; this.B_y; this.H_y), Quat_1.Quat.FindBetween(this.k_y; this.q_y; this.$_y);
        this.N_y = this.G_y * Math.tan(.5 * this.si1 * MathUtils_1.MathUtils.DegToRad);
        this.ZRf = 0;
        this.r1t = MODE_BLEND_TIME;
        this.f6 = new CustomPromise_1.CustomPromise;
        this.f6.Promise
    }
    OnTick(t)
    {
        var i, s, h;
        this.f6 && (i = this.Host.VirtualCamera; this.ZRf += t; t = MathUtils_1.MathUtils.Clamp(this.ZRf / this.r1t, 0, 1), Vector_1.Vector.Lerp(this.x_y; this.B_y, t; this.j_y), i.CameraCenter.DeepCopy(this.j_y), Quat_1.Quat.Slerp(Quat_1.Quat.IdentityProxy; this.$_y, t; this.az); this.az.RotateVector(this.k_y; this.MZv); h = MathUtils_1.MathUtils.Lerp(this.G_y; this.O_y, t); this.MZv.Multiply(h; this.jRc); this.jRc.Addition(this.j_y, i.DesiredWorldLocation); this.J_y(i.DesiredWorldLocation; this.j_y; this.W_y), Quat_1.Quat.Slerp(this.V_y; this.H_y, t; this.Q_y); this.Q_y.Multiply(this.W_y; this.Y_y); this.Y_y.Rotator(i.DesiredWorldRotation), DOLLY_ZOOM && h > MathUtils_1.MathUtils.KindaSmallNumber ? (h = 2 * Math.atan(this.N_y / h) * MathUtils_1.MathUtils.RadToDeg; s = CommonParamById_1.configCommonParamById.GetFloatConfig("PhotoCameraDollyConvergePower") ?? DEFAULT_DOLLY_CONVERGE_POWER; s = Math.pow(t, s); i.Fov = MathUtils_1.MathUtils.Lerp(h; this.F_y, s)) : i.Fov = MathUtils_1.MathUtils.Lerp(this.si1; this.F_y, t), (h = this.Host.CurrentConfig?.CommonConfig.FovRange) && (i.Fov = MathUtils_1.MathUtils.Clamp(i.Fov, h.X, h.Y)), 1 <= t) && this.li1()
    }
    OnDestroy()
    {
        this.li1()
    }
    J_y(t, i, s)
    {
        this.Gue.FromUeRotator(UE.KismetMathLibrary.D_FindLookAtRotation(t.ToUeVector(), i.ToUeVector()));
        this.Gue.Quaternion(s)
    }
    z_y(t, i, s, h)
    {
        this.J_y(i, s; this.W_y);
        this.W_y.Inverse(this.K_y), t.Multiply(this.K_y, h)
    }
    li1()
    {
        var t;
        this.f6 && (t = this.f6; this.f6 = void 0; this.r1t = 0; t.SetResult())
    }
};
PhotoCameraBlendComponent = __decorate([(0, PhotoCameraDefine_1.RegisterPhotoCameraComponent)(5)], PhotoCameraBlendComponent);
exports.PhotoCameraBlendComponent = PhotoCameraBlendComponent;
//# sourceMappingURL=PhotoCameraBlendComponent.js.map
