"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
QueryTypeDefine_1 = require("../../Core/Define/QueryTypeDefine");
Vector_1 = require("../../Core/Utils/Math/Vector");
TraceElementCommon_1 = require("../../Core/Utils/TraceElementCommon");
Info_1 = require("../../Core/Common/Info");
GlobalData_1 = require("../GlobalData");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
DEBUG_SPHERE_RADIUS = 50;
DEBUG_SPHERE_SEGMENTS = 12;
DEBUG_SPHERE_DURATION = 3;
class TsAnimNotifyVehicleCatapultToTarget extends TsAnimNotifyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.LocationOffset = new UE.Vector(0, 0, 0);
        this.HeightOffset = 0;
        this.NoTargetCameraDistance = 3e3;
        this.NoTargetTraceRadius = 25;
        this.GravityMagnitude = 1960;
        this.Debug = !1
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_Notify(e, t)
    {
        e = e.GetOwner();
        if (!(e instanceof TsBaseVehicle_1.default)) return !1;
        e = e.GetEntityNoBlueprint();
        if (!e) return !1;
        var r = e.GetComponent(291);
        if (!r) return !1;
        var o = e.GetComponent(63);
        i = this.Debug && Info_1.Info.IsPlayInEditor;
        a = TsAnimNotifyVehicleCatapultToTarget.TmpPos;
        o = o?.GetInteractingTargetLocation();
        if (o) a.DeepCopy(o);
        else
        {
            var n = e.GetComponent(259);
            if (!n) return !1;
            var l = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraForward;
            n = n.ActorLocationProxy;
            l = (a.DeepCopy(n), a.X += l.X * this.NoTargetCameraDistance, a.Y += l.Y * this.NoTargetCameraDistance, a.Z += l.Z * this.NoTargetCameraDistance, ModelManager_1.ModelManager.TraceElementModel.GetTraceTypeElement(UE.TraceSphereElement.StaticClass(), QueryTypeDefine_1.KuroTraceTypeQuery.Visible, GlobalData_1.GlobalData.World));
            n = (l.Radius = this.NoTargetTraceRadius, l.ActorsToIgnore.Empty(), i && l.SetDrawDebugTrace(2), TraceElementCommon_1.TraceElementCommon.SetStartLocation(l, n), TraceElementCommon_1.TraceElementCommon.SetEndLocation(l, a), TraceElementCommon_1.TraceElementCommon.SphereTrace(l, "VehicleCatapultToTarget"));
            n && l.HitResult.bBlockingHit && TraceElementCommon_1.TraceElementCommon.GetHitLocation(l.HitResult, 0, a)
        }
        i && (n = o ? new UE.LinearColor(0, 1, 0, 1) : new UE.LinearColor(1, 0, 0, 1), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, a.ToUeVector(), DEBUG_SPHERE_RADIUS, DEBUG_SPHERE_SEGMENTS, n, DEBUG_SPHERE_DURATION); l = e.GetComponent(347)) && (l.DebugDraw = !0);
        i = TsAnimNotifyVehicleCatapultToTarget.TmpOffset;
        return i.FromUeVector(this.LocationOffset), r.StartCatapultToTarget(a, i; this.HeightOffset; this.GravityMagnitude, !!o), !0
    }
    GetNotifyName()
    {
        return "载具弹射到目标"
    }
}
TsAnimNotifyVehicleCatapultToTarget.TmpPos = Vector_1.Vector.Create();
TsAnimNotifyVehicleCatapultToTarget.TmpOffset = Vector_1.Vector.Create();
exports.default = TsAnimNotifyVehicleCatapultToTarget;
//# sourceMappingURL=TsAnimNotifyVehicleCatapultToTarget.js.map
