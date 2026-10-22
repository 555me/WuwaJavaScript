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
        this.DoS = new SelfieLogic_1.SelfieLogic;
        this.ZHa = Quat_1.Quat.Create();
        this.QlS = Rotator_1.Rotator.Create();
        this.XlS = Quat_1.Quat.Create();
        this.YlS = Quat_1.Quat.Create();
        this.zlS = Vector_1.Vector.Create();
        this.JlS = Vector_1.Vector.Create();
        this.ZlS = Vector_1.Vector.Create();
        this.LYe = Vector_1.Vector.Create();
        this.e1S = [0, 0];
        this.t1S = [0, 0]
    }
    OnModeChangeFinish(t, e)
    {
        1 === e ? (e = this.Host.CurrentConfig) && (this.Mjy(e); this.NoS(e)) : 1 === t && this.VoS()
    }
    OnTick()
    {
        var t, e;
        1 === this.Host.CurrentMode && this.DoS.IsInSelfie() && (t = this.Host.CurrentConfig) && (t.IsOpenDebugChangeConfigPreview && this.Fwi(t), (t = this.Host.VirtualCamera).DesiredWorldRotation.Quaternion(this.ZHa); this.ZHa.Multiply(this.XlS; this.YlS); this.ZHa.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.LYe); this.ZHa.RotateVector(this.zlS; this.JlS), t.DesiredWorldLocation.Subtraction(this.JlS; this.ZlS); e = (e = this.Host.Character?.CharacterActorComponent?.ActorUpProxy) ? Math.asin(MathUtils_1.MathUtils.Clamp(this.LYe.DotProduct(e), -1, 1)) * MathUtils_1.MathUtils.RadToDeg : t.DesiredWorldRotation.Pitch; this.DoS.SetSightByCameraLocation(t.DesiredWorldLocation); this.DoS.SetLeftHandIkByCameraPose(this.ZlS; this.YlS, e))
    }
    OnDeactivate()
    {
        this.VoS()
    }
    OnDestroy()
    {
        this.VoS()
    }
    Mjy(t)
    {
        t = t.SelfieIkConfig;
        this.zlS.FromUeVector(t.IkPointToCameraOffset);
        this.i1S(t);
        this.r1S(t)
    }
    i1S(t)
    {
        t = t.IKCameraRotationOffsetFromHandSpace;
        this.QlS.Set(t.X, t.Y, t.Z);
        this.QlS.Quaternion(this.XlS);
        this.XlS.Inverse(this.XlS)
    }
    r1S(t)
    {
        this.e1S[0] = t.HeadIKPitchLimitMin;
        this.e1S[1] = t.HeadIKPitchLimitMax;
        this.t1S[0] = t.HeadIKYawLimitMin;
        this.t1S[1] = t.HeadIKYawLimitMax
    }
    Fwi(t)
    {
        t = t.SelfieIkConfig;
        this.zlS.FromUeVector(t.IkPointToCameraOffset);
        this.i1S(t);
        this.e1S[0] === t.HeadIKPitchLimitMin && this.e1S[1] === t.HeadIKPitchLimitMax && this.t1S[0] === t.HeadIKYawLimitMin && this.t1S[1] === t.HeadIKYawLimitMax || (this.r1S(t); this.DoS.UpdateSelfieSightLimit(this.e1S; this.t1S))
    }
    NoS(t)
    {
        var e = this.Host.Character?.GetEntityNoBlueprint();
        e && this.DoS.EnterSelfie(e; this.e1S; this.t1S, t.SelfieIkConfig.CollisionRadiusOffset, t.CharacterMoveSpeed)
    }
    VoS()
    {
        this.DoS.IsInSelfie() && this.DoS.LeaveSelfie()
    }
    GetSelfieLogic()
    {
        return this.DoS
    }
};
PhotoCameraSelfieComponent = __decorate([(0, PhotoCameraDefine_1.RegisterPhotoCameraComponent)(7)], PhotoCameraSelfieComponent);
exports.PhotoCameraSelfieComponent = PhotoCameraSelfieComponent;
//# sourceMappingURL=PhotoCameraSelfieComponent.js.map
