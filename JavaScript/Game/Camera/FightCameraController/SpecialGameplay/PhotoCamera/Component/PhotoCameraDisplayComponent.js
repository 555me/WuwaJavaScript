"use strict";
var __decorate = this && this.__decorate || function (e, o, t, a)
{
    var r;
    n = arguments.length;
    s = n < 3 ? o : null === a ? a = Object.getOwnPropertyDescriptor(o, t) : a;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, o, t, a);
    else
        for (var i = e.length - 1; 0 <= i; i--)(r = e[i]) && (s = (n < 3 ? r(s) : 3 < n ? r(o, t, s) : r(o, t)) || s);
    return 3 < n && s && Object.defineProperty(o, t, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraDisplayComponent = void 0;
const PhotoCameraDefine_1 = require("../PhotoCameraDefine");
PhotoCameraComponentBase_1 = require("./PhotoCameraComponentBase");
let PhotoCameraDisplayComponent = class PhotoCameraDisplayComponent extends PhotoCameraComponentBase_1.PhotoCameraComponentBase
{
    OnTick(e)
    {
        var o, t;
        this.Host.CurrentConfig && (o = this.Host.CameraActor) && o.IsValid() && (t = this.Host.VirtualCamera, o.D_K2_SetActorLocationAndRotation(t.WorldLocation.ToUeVector(!0), t.WorldRotation.ToUeRotator(), !1, void 0, !0), o.CameraComponent.SetFieldOfView(t.Fov))
    }
};
PhotoCameraDisplayComponent = __decorate([(0, PhotoCameraDefine_1.RegisterPhotoCameraComponent)(4)], PhotoCameraDisplayComponent);
exports.PhotoCameraDisplayComponent = PhotoCameraDisplayComponent;
//# sourceMappingURL=PhotoCameraDisplayComponent.js.map
