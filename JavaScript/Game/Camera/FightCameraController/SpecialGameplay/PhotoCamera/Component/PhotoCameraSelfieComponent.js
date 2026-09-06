"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var h;
    o = arguments.length;
    r = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(h = t[a]) && (r = (o < 3 ? h(r) : 3 < o ? h(e, i, r) : h(e, i)) || r);
    return 3 < o && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraSelfieComponent = void 0;
const Quat_1 = require("../../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
SelfieLogic_1 = require("../../../../../NewWorld/Character/Common/Component/Move/Selfie/SelfieLogic");
PhotoCameraDefine_1 = require("../PhotoCameraDefine");
PhotoCameraComponentBase_1 = require("./PhotoCameraComponentBase");
let PhotoCameraSelfieComponent = class PhotoCameraSelfieComponent extends PhotoCameraComponentBase_1.PhotoCameraComponentBase
{
    constructor()
    {
        super(...arguments);
        this.oQy = new SelfieLogic_1.SelfieLogic;
        this.ZHa = Quat_1.Quat.Create();
        this.yZy = Rotator_1.Rotator.Create();
        this.SZy = Quat_1.Quat.Create();
        this.MZy = Quat_1.Quat.Create();
        this.EZy = Vector_1.Vector.Create();
        this.IZy = Vector_1.Vector.Create();
        this.TZy = Vector_1.Vector.Create();
        this.LYe = Vector_1.Vector.Create();
        this.RZy = [0, 0];
        this.wZy = [0, 0]
    }
    OnModeChangeFinish(t, e)
    {
        1 === e ? (e = this.Host.CurrentConfig) && (this.C3y(e); this.dQy(e)) : 1 === t && this.mQy()
    }
    OnTick()
    {
        var t, e;
        1 === this.Host.CurrentMode && this.oQy.IsInSelfie() && (t = this.Host.CurrentConfig) && (t.IsOpenDebugChangeConfigPreview && this.Fwi(t), (t = this.Host.VirtualCamera).DesiredWorldRotation.Quaternion(this.ZHa); this.ZHa.Multiply(this.SZy; this.MZy); this.ZHa.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.LYe); this.ZHa.RotateVector(this.EZy; this.IZy), t.DesiredWorldLocation.Subtraction(this.IZy; this.TZy); e = (e = this.Host.Character?.CharacterActorComponent?.ActorUpProxy) ? Math.asin(MathUtils_1.MathUtils.Clamp(this.LYe.DotProduct(e), -1, 1)) * MathUtils_1.MathUtils.RadToDeg : t.DesiredWorldRotation.Pitch; this.oQy.SetSightByCameraLocation(t.DesiredWorldLocation); this.oQy.SetLeftHandIkByCameraPose(this.TZy; this.MZy, e))
    }
    OnDeactivate()
    {
        this.mQy()
    }
    OnDestroy()
    {
        this.mQy()
    }
    C3y(t)
    {
        t = t.SelfieIkConfig;
        this.EZy.FromUeVector(t.IkPointToCameraOffset);
        this.LZy(t);
        this.bZy(t)
    }
    LZy(t)
    {
        t = t.IKCameraRotationOffsetFromHandSpace;
        this.yZy.Set(t.X, t.Y, t.Z);
        this.yZy.Quaternion(this.SZy);
        this.SZy.Inverse(this.SZy)
    }
    bZy(t)
    {
        this.RZy[0] = t.HeadIKPitchLimitMin;
        this.RZy[1] = t.HeadIKPitchLimitMax;
        this.wZy[0] = t.HeadIKYawLimitMin;
        this.wZy[1] = t.HeadIKYawLimitMax
    }
    Fwi(t)
    {
        t = t.SelfieIkConfig;
        this.EZy.FromUeVector(t.IkPointToCameraOffset);
        this.LZy(t);
        this.RZy[0] === t.HeadIKPitchLimitMin && this.RZy[1] === t.HeadIKPitchLimitMax && this.wZy[0] === t.HeadIKYawLimitMin && this.wZy[1] === t.HeadIKYawLimitMax || (this.bZy(t); this.oQy.UpdateSelfieSightLimit(this.RZy; this.wZy))
    }
    dQy(t)
    {
        var e = this.Host.Character?.GetEntityNoBlueprint();
        e && this.oQy.EnterSelfie(e; this.RZy; this.wZy, t.SelfieIkConfig.CollisionRadiusOffset, t.CharacterMoveSpeed)
    }
    mQy()
    {
        this.oQy.IsInSelfie() && this.oQy.LeaveSelfie()
    }
    GetSelfieLogic()
    {
        return this.oQy
    }
};
PhotoCameraSelfieComponent = __decorate([(0, PhotoCameraDefine_1.RegisterPhotoCameraComponent)(7)], PhotoCameraSelfieComponent);
exports.PhotoCameraSelfieComponent = PhotoCameraSelfieComponent;
//# sourceMappingURL=PhotoCameraSelfieComponent.js.map
