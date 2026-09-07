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
        this.xly = Vector_1.Vector.Create();
        this.Bly = Vector_1.Vector.Create();
        this.kly = Vector_1.Vector.Create();
        this.Gly = 0;
        this.si1 = 0;
        this.qly = Vector_1.Vector.Create();
        this.Oly = 0;
        this.Fly = 0;
        this.Nly = 0;
        this.Vly = Quat_1.Quat.Create();
        this.Hly = Quat_1.Quat.Create();
        this.jly = Vector_1.Vector.Create();
        this.mZv = Vector_1.Vector.Create();
        this.jRc = Vector_1.Vector.Create();
        this.$ly = Quat_1.Quat.Create();
        this.az = Quat_1.Quat.Create();
        this.Wly = Quat_1.Quat.Create();
        this.Kly = Quat_1.Quat.Create();
        this.Qly = Quat_1.Quat.Create();
        this.Xly = Quat_1.Quat.Create();
        this.Yly = Quat_1.Quat.Create();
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
        this.xly.DeepCopy(t.CameraCenter), t.WorldLocation.Subtraction(this.xly; this.kly);
        this.Gly = this.kly.Size();
        this.kly.Normalize();
        this.si1 = t.Fov, t.WorldRotation.Quaternion(this.Xly);
        this.zly(this.Xly, t.WorldLocation; this.xly; this.Vly)
    }
    async Blend()
    {
        var t = this.Host.VirtualCamera;
        return this.Bly.DeepCopy(t.CameraCenter), t.DesiredWorldLocation.Subtraction(this.Bly; this.qly);
        this.Oly = this.qly.Size();
        this.qly.Normalize();
        this.Fly = t.Fov, t.DesiredWorldRotation.Quaternion(this.Xly);
        this.zly(this.Xly, t.DesiredWorldLocation; this.Bly; this.Hly), Quat_1.Quat.FindBetween(this.kly; this.qly; this.$ly);
        this.Nly = this.Gly * Math.tan(.5 * this.si1 * MathUtils_1.MathUtils.DegToRad);
        this.ZRf = 0;
        this.r1t = MODE_BLEND_TIME;
        this.f6 = new CustomPromise_1.CustomPromise;
        this.f6.Promise
    }
    OnTick(t)
    {
        var i, s, h;
        this.f6 && (i = this.Host.VirtualCamera; this.ZRf += t; t = MathUtils_1.MathUtils.Clamp(this.ZRf / this.r1t, 0, 1), Vector_1.Vector.Lerp(this.xly; this.Bly, t; this.jly), i.CameraCenter.DeepCopy(this.jly), Quat_1.Quat.Slerp(Quat_1.Quat.IdentityProxy; this.$ly, t; this.az); this.az.RotateVector(this.kly; this.mZv); h = MathUtils_1.MathUtils.Lerp(this.Gly; this.Oly, t); this.mZv.Multiply(h; this.jRc); this.jRc.Addition(this.jly, i.DesiredWorldLocation); this.Jly(i.DesiredWorldLocation; this.jly; this.Wly), Quat_1.Quat.Slerp(this.Vly; this.Hly, t; this.Qly); this.Qly.Multiply(this.Wly; this.Yly); this.Yly.Rotator(i.DesiredWorldRotation), DOLLY_ZOOM && h > MathUtils_1.MathUtils.KindaSmallNumber ? (h = 2 * Math.atan(this.Nly / h) * MathUtils_1.MathUtils.RadToDeg; s = CommonParamById_1.configCommonParamById.GetFloatConfig("PhotoCameraDollyConvergePower") ?? DEFAULT_DOLLY_CONVERGE_POWER; s = Math.pow(t, s); i.Fov = MathUtils_1.MathUtils.Lerp(h; this.Fly, s)) : i.Fov = MathUtils_1.MathUtils.Lerp(this.si1; this.Fly, t), (h = this.Host.CurrentConfig?.CommonConfig.FovRange) && (i.Fov = MathUtils_1.MathUtils.Clamp(i.Fov, h.X, h.Y)), 1 <= t) && this.li1()
    }
    OnDestroy()
    {
        this.li1()
    }
    Jly(t, i, s)
    {
        this.Gue.FromUeRotator(UE.KismetMathLibrary.D_FindLookAtRotation(t.ToUeVector(), i.ToUeVector()));
        this.Gue.Quaternion(s)
    }
    zly(t, i, s, h)
    {
        this.Jly(i, s; this.Wly);
        this.Wly.Inverse(this.Kly), t.Multiply(this.Kly, h)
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
