"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    GlobalData_1 = require("../GlobalData"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    DEBUG_SPHERE_RADIUS = 50,
    DEBUG_SPHERE_SEGMENTS = 12,
    DEBUG_SPHERE_DURATION = 3;
class TsAnimNotifyVehicleCatapultToTarget extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.LocationOffset = new UE.Vector(0, 0, 0), this.HeightOffset = 0, this
            .NoTargetCameraDistance = 3e3, this.GravityMagnitude = 1960, this.Debug = !1
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, t) {
        e = e.GetOwner();
        if (!(e instanceof TsBaseVehicle_1.default)) return !1;
        e = e.GetEntityNoBlueprint();
        if (!e) return !1;
        var r = e.GetComponent(282);
        if (!r) return !1;
        var i = e.GetComponent(61),
            s = TsAnimNotifyVehicleCatapultToTarget.TmpPos,
            i = i?.GetInteractingTargetLocation();
        if (i) s.DeepCopy(i);
        else {
            var e = e.GetComponent(251);
            if (!e) return !1;
            var a = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent
                .CameraForward;
            s.DeepCopy(e.ActorLocationProxy), s.X += a.X * this.NoTargetCameraDistance, s.Y += a.Y * this
                .NoTargetCameraDistance, s.Z += a.Z * this.NoTargetCameraDistance
        }
        this.Debug && (e = i ? new UE.LinearColor(0, 1, 0, 1) : new UE.LinearColor(1, 0, 0, 1), UE
            .KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, s.ToUeVector(),
                DEBUG_SPHERE_RADIUS, DEBUG_SPHERE_SEGMENTS, e, DEBUG_SPHERE_DURATION));
        a = TsAnimNotifyVehicleCatapultToTarget.TmpOffset;
        return a.FromUeVector(this.LocationOffset), r.StartCatapultToTarget(s, a, this.HeightOffset, this
            .GravityMagnitude), !0
    }
    GetNotifyName() {
        return "载具弹射到目标"
    }
}
TsAnimNotifyVehicleCatapultToTarget.TmpPos = Vector_1.Vector.Create(), TsAnimNotifyVehicleCatapultToTarget.TmpOffset =
    Vector_1.Vector.Create(), exports.default = TsAnimNotifyVehicleCatapultToTarget;
//# sourceMappingURL=TsAnimNotifyVehicleCatapultToTarget.js.map
