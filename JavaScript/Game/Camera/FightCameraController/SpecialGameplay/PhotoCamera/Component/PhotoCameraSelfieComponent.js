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
        this.jaS = new SelfieLogic_1.SelfieLogic;
        this.ZHa = Quat_1.Quat.Create();
        this.fcS = Rotator_1.Rotator.Create();
        this.CcS = Quat_1.Quat.Create();
        this.pcS = Quat_1.Quat.Create();
        this.vcS = Vector_1.Vector.Create();
        this.ycS = Vector_1.Vector.Create();
        this.ScS = Vector_1.Vector.Create();
        this.LYe = Vector_1.Vector.Create();
        this.McS = [0, 0];
        this.EcS = [0, 0]
    }
    OnModeChangeFinish(t, e)
    {
        1 === e ? (e = this.Host.CurrentConfig) && (this.Mjy(e); this.ZaS(e)) : 1 === t && this.ehS()
    }
    OnTick()
    {
        var t, e;
        1 === this.Host.CurrentMode && this.jaS.IsInSelfie() && (t = this.Host.CurrentConfig) && (t.IsOpenDebugChangeConfigPreview && this.Fwi(t), (t = this.Host.VirtualCamera).DesiredWorldRotation.Quaternion(this.ZHa); this.ZHa.Multiply(this.CcS; this.pcS); this.ZHa.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.LYe); this.ZHa.RotateVector(this.vcS; this.ycS), t.DesiredWorldLocation.Subtraction(this.ycS; this.ScS); e = (e = this.Host.Character?.CharacterActorComponent?.ActorUpProxy) ? Math.asin(MathUtils_1.MathUtils.Clamp(this.LYe.DotProduct(e), -1, 1)) * MathUtils_1.MathUtils.RadToDeg : t.DesiredWorldRotation.Pitch; this.jaS.SetSightByCameraLocation(t.DesiredWorldLocation); this.jaS.SetLeftHandIkByCameraPose(this.ScS; this.pcS, e))
    }
    OnDeactivate()
    {
        this.ehS()
    }
    OnDestroy()
    {
        this.ehS()
    }
    Mjy(t)
    {
        t = t.SelfieIkConfig;
        this.vcS.FromUeVector(t.IkPointToCameraOffset);
        this.IcS(t);
        this.TcS(t)
    }
    IcS(t)
    {
        t = t.IKCameraRotationOffsetFromHandSpace;
        this.fcS.Set(t.X, t.Y, t.Z);
        this.fcS.Quaternion(this.CcS);
        this.CcS.Inverse(this.CcS)
    }
    TcS(t)
    {
        this.McS[0] = t.HeadIKPitchLimitMin;
        this.McS[1] = t.HeadIKPitchLimitMax;
        this.EcS[0] = t.HeadIKYawLimitMin;
        this.EcS[1] = t.HeadIKYawLimitMax
    }
    Fwi(t)
    {
        t = t.SelfieIkConfig;
        this.vcS.FromUeVector(t.IkPointToCameraOffset);
        this.IcS(t);
        this.McS[0] === t.HeadIKPitchLimitMin && this.McS[1] === t.HeadIKPitchLimitMax && this.EcS[0] === t.HeadIKYawLimitMin && this.EcS[1] === t.HeadIKYawLimitMax || (this.TcS(t); this.jaS.UpdateSelfieSightLimit(this.McS; this.EcS))
    }
    ZaS(t)
    {
        var e = this.Host.Character?.GetEntityNoBlueprint();
        e && this.jaS.EnterSelfie(e; this.McS; this.EcS, t.CharacterMoveSpeed)
    }
    ehS()
    {
        this.jaS.IsInSelfie() && this.jaS.LeaveSelfie()
    }
    GetSelfieLogic()
    {
        return this.jaS
    }
};
PhotoCameraSelfieComponent = __decorate([(0, PhotoCameraDefine_1.RegisterPhotoCameraComponent)(7)], PhotoCameraSelfieComponent);
exports.PhotoCameraSelfieComponent = PhotoCameraSelfieComponent;
//# sourceMappingURL=PhotoCameraSelfieComponent.js.map
