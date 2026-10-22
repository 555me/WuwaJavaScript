"use strict";
var __decorate = this && this.__decorate || function (e, o, t, r)
{
    var a;
    E = arguments.length;
    n = E < 3 ? o : null === r ? r = Object.getOwnPropertyDescriptor(o, t) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, o, t, r);
    else
        for (var _ = e.length - 1; 0 <= _; _--)(a = e[_]) && (n = (E < 3 ? a(n) : 3 < E ? a(o, t, n) : a(o, t)) || n);
    return 3 < E && n && Object.defineProperty(o, t, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraDebugComponent = void 0;
const UE = require("ue");
GlobalData_1 = require("../../../../../GlobalData");
PhotoCameraDefine_1 = require("../PhotoCameraDefine");
PhotoCameraComponentBase_1 = require("./PhotoCameraComponentBase");
POINT_RADIUS = 8;
SPHERE_SEGMENTS = 12;
DRAW_DURATION = 0;
LINE_THICKNESS = 1;
pivotColor = new UE.LinearColor(1, 1, 0, 1);
desiredColor = new UE.LinearColor(0, 1, 0, 1);
worldColor = new UE.LinearColor(1, 0, 0, 1);
let PhotoCameraDebugComponent = class PhotoCameraDebugComponent extends PhotoCameraComponentBase_1.PhotoCameraComponentBase
{
    constructor()
    {
        super(...arguments);
        this.cuy = new UE.VectorDouble;
        this.duy = new UE.VectorDouble;
        this.muy = new UE.VectorDouble
    }
    OnTick(e)
    {
        var o, t, r, a, E;
        this.Host.IsDebugEnable && (o = GlobalData_1.GlobalData.World) && (t = this.Host.VirtualCamera; r = this.cuy; a = this.duy; E = this.muy; r.X = t.CameraCenter.X; r.Y = t.CameraCenter.Y; r.Z = t.CameraCenter.Z; a.X = t.DesiredWorldLocation.X; a.Y = t.DesiredWorldLocation.Y; a.Z = t.DesiredWorldLocation.Z; E.X = t.WorldLocation.X; E.Y = t.WorldLocation.Y; E.Z = t.WorldLocation.Z, UE.KismetSystemLibrary.D_DrawDebugSphere(o, r, POINT_RADIUS, SPHERE_SEGMENTS, pivotColor, DRAW_DURATION, LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugSphere(o, a, POINT_RADIUS, SPHERE_SEGMENTS, desiredColor, DRAW_DURATION, LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugSphere(o, E, POINT_RADIUS, SPHERE_SEGMENTS, worldColor, DRAW_DURATION, LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugLine(o, r, a, desiredColor, DRAW_DURATION, LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugLine(o, r, E, worldColor, DRAW_DURATION, LINE_THICKNESS))
    }
};
PhotoCameraDebugComponent = __decorate([(0, PhotoCameraDefine_1.RegisterPhotoCameraComponent)(6)], PhotoCameraDebugComponent);
exports.PhotoCameraDebugComponent = PhotoCameraDebugComponent;
//# sourceMappingURL=PhotoCameraDebugComponent.js.map
