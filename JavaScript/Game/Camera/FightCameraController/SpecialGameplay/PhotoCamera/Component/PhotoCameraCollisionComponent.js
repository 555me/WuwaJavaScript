"use strict";
var __decorate = this && this.__decorate || function (e, t, i, o)
{
    var s;
    h = arguments.length;
    r = h < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, o);
    else
        for (var a = e.length - 1; 0 <= a; a--)(s = e[a]) && (r = (h < 3 ? s(r) : 3 < h ? s(t, i, r) : s(t, i)) || r);
    return 3 < h && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraCollisionComponent = void 0;
const UE = require("ue");
QueryTypeDefine_1 = require("../../../../../../Core/Define/QueryTypeDefine");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../../../Core/Utils/TraceElementCommon");
GlobalData_1 = require("../../../../../GlobalData");
PhotoCameraDefine_1 = require("../PhotoCameraDefine");
PhotoCameraComponentBase_1 = require("./PhotoCameraComponentBase");
PROBE_RADIUS = 5;
COLLISION_PROFILE_KEY = "PhotoCameraCollisionComponent_Sweep";
ARM_RECOVER_TOLERANCE = 1;
let PhotoCameraCollisionComponent = class PhotoCameraCollisionComponent extends PhotoCameraComponentBase_1.PhotoCameraComponentBase
{
    constructor()
    {
        super(...arguments);
        this.bsr = void 0;
        this.a1y = Vector_1.Vector.Create();
        this.WRS = Vector_1.Vector.Create();
        this.Uae = Vector_1.Vector.Create();
        this.qae = 0;
        this.KRS = !1
    }
    OnInit()
    {
        var e = this.Host.Character;
        this.bsr = UE.NewObject(UE.TraceSphereElement.StaticClass());
        this.bsr.bIsSingle = !0;
        this.bsr.bTraceComplex = !1;
        this.bsr.bIgnoreSelf = !0;
        this.bsr.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Camera);
        this.bsr.Radius = PROBE_RADIUS, e && this.bsr.ActorsToIgnore.Add(e)
    }
    OnModeChangeFinish(e, t)
    {
        var i = this.Host.VirtualCamera;
        i.WorldLocation.DeepCopy(i.DesiredWorldLocation), i.WorldRotation.DeepCopy(i.DesiredWorldRotation);
        this.qae = MathUtils_1.MathUtils.VectorDistance(i.Pivot, i.DesiredWorldLocation);
        this.KRS = !1
    }
    OnTick(e)
    {
        var t, i;
        o = this.Host.CurrentConfig;
        o && ((t = this.Host.VirtualCamera).WorldRotation.DeepCopy(t.DesiredWorldRotation), t.DesiredWorldLocation.Subtraction(t.Pivot; this.WRS), (i = this.WRS.Size()) <= ARM_RECOVER_TOLERANCE ? (t.WorldLocation.DeepCopy(t.DesiredWorldLocation); this.qae = i; this.KRS = !1) : (this.WRS.GetSafeNormal(this.Uae); this.h1y(t.Pivot, t.DesiredWorldLocation; this.a1y) ? (this.qae = MathUtils_1.MathUtils.VectorDistance(t.Pivot; this.a1y); this.KRS = !0) : (!this.KRS || i <= this.qae || ((o = o.CommonConfig).OpenCameraAdaptive && 0 < o.AdaptiveMoveSpeed ? (o = MathUtils_1.MathUtils.Clamp(o.AdaptiveMoveSpeed * e, 0, 1); this.qae = MathUtils_1.MathUtils.Lerp(this.qae, i, o)) : this.qae = i, i - this.qae <= ARM_RECOVER_TOLERANCE)) && (this.qae = i; this.KRS = !1); this.Uae.Multiply(this.qae; this.WRS), t.WorldLocation.DeepCopy(t.Pivot), t.WorldLocation.AdditionEqual(this.WRS)))
    }
    OnDestroy()
    {
        this.bsr && (this.bsr.Dispose(); this.bsr = void 0)
    }
    h1y(e, t, i)
    {
        var o = this.bsr;
        return o.HitResult?.Clear();
        o.WorldContextObject = GlobalData_1.GlobalData.World, TraceElementCommon_1.TraceElementCommon.SetStartLocation(o, e), TraceElementCommon_1.TraceElementCommon.SetEndLocation(o, t), TraceElementCommon_1.TraceElementCommon.SphereTrace(o, COLLISION_PROFILE_KEY) ? (TraceElementCommon_1.TraceElementCommon.GetHitLocation(o.HitResult, 0, i), !0) : (i.DeepCopy(t), !1)
    }
};
PhotoCameraCollisionComponent = __decorate([(0, PhotoCameraDefine_1.RegisterPhotoCameraComponent)(2)], PhotoCameraCollisionComponent);
exports.PhotoCameraCollisionComponent = PhotoCameraCollisionComponent;
//# sourceMappingURL=PhotoCameraCollisionComponent.js.map
