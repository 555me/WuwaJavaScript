"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowMotorRailTransitionAction = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    SplineCurve_1 = require("../../../Core/Utils/Curve/SplineCurve"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    MotorcycleJumpToRailMoveData_1 = require(
        "../../NewWorld/Vehicle/Motorcycle/MotorcycleRailMove/MotorcycleJumpToRailMoveData"),
    MotorcycleRailMoveConfigs_1 = require(
        "../../NewWorld/Vehicle/Motorcycle/MotorcycleRailMove/MotorcycleRailMoveConfigs"),
    GravityUtils_1 = require("../../Utils/GravityUtils"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowMotorRailTransitionAction extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.E0 = 0, this.zun = 0, this.Hte = void 0, this.VRf = void 0, this.WEf = (i, o,
            e) => {
            this.Hte && (i && o ? this.Hte.SetActorLocationAndRotation(i.ToUeVector(), o.ToUeRotator(),
                    "LevelFlowMotorRailTransitionAction", !1) : i ? this.Hte.SetActorLocation(i
                    .ToUeVector(), "LevelFlowMotorRailTransitionAction", !1) : o && this.Hte
                .SetActorRotation(o.ToUeRotator(), "LevelFlowMotorRailTransitionAction", !1), e) && (o =
                (i = this.Hte.VehicleMoveComp)
                ?.VehicleMovement, i?.SetForceSpeed(e), (i = o?.WheelDisplayInfosObj) && 2 <= i
                .DisplayInfos.Num() && (o = e.Size(), i.DisplayInfos.Get(0)
                    .WheelSpeed = o, i.DisplayInfos.Get(1)
                    .WheelSpeed = o, i.DisplayInfos.Get(0)
                    .WheelAccel = 0, i.DisplayInfos.Get(1)
                    .WheelAccel = 0), this.Hte.ResetCachedVelocityTime())
        }, this.QEf = (i, o, e) => {
            return !!this.Hte && (i && i.DeepCopy(this.Hte.ActorLocationProxy), o && o.DeepCopy(this.Hte
                .ActorRotationProxy), !e || !(!this.VRf?.GetVelocity(e) && ((i = this.Hte.Actor
                    ?.VehicleMovementComponent)
                ?.IsValid() ? (e.FromUeVector(i.Velocity), 0) : !(o = this.Hte.Owner
                    ?.D_GetVelocity()) || (e.FromUeVector(o), 0))))
        }
    }
    Init(i, o) {
        return this.E0 = i, this.zun = o, this
    }
    OnExecute() {
        var i, o, e, t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.E0);
        t?.IsInit && t.Entity ? (t = t.Entity, this.Hte = t.GetComponent(251), this.Hte ? t.GetComponent(253) ?
            (o = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(this.zun, t.Id, 1), (
                    i = new SplineCurve_1.SplineCurve)
                .Init(o.SplineCurves.Position, o.SplineCurves.ReparamTable.Points, o.SplineCurves.Rotation,
                    o.SplineCurves.Scale), i.SetSplineTransform(Transform_1.Transform.Create(o
                    .D_GetSocketTransform(void 0)), !0), o = new MotorcycleRailMoveConfigs_1
                .MotorcycleRailMoveConfig, (e = new MotorcycleJumpToRailMoveData_1
                    .MotorcycleJumpToRailMoveData(t, void 0))
                .MoveConfig.DeepCopy(o), e.TargetSpline = i, e.GravityDir.DeepCopy(GravityUtils_1
                    .GravityUtils.GetGravityDirectForActor(this.Hte)), e.MoveUpdater = this.WEf, e
                .MoveGetter = this.QEf, (this.VRf = e)
                .Enter(void 0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                "[MoveWithSpline]实体没有MoveComp", ["EntityId", t.Id]), this.FinishExecute(!1)) : (Log_1.Log
                .CheckError() && Log_1.Log.Error("LevelFlow", 58, "[MoveWithSpline]实体没有ActorComp", [
                    "EntityId", t.Id
                ]), this.FinishExecute(!1))) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
            "[MoveWithSpline]实体无效", ["EntityId", this.E0]), this.FinishExecute(!1))
    }
    OnTick(i) {
        this.VRf ? this.VRf.IsFinishMove ? this.FinishExecute(!0) : this.VRf?.Tick(i) : this.FinishExecute(!1)
    }
    LogExecuteInfo() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "执行行为", ["ActionId", this.ActionId], [
            "ActionName", this.constructor.name
        ], ["EntityId", this.E0], ["SplineEntityId", this.zun])
    }
}
exports.LevelFlowMotorRailTransitionAction = LevelFlowMotorRailTransitionAction;
//# sourceMappingURL=LevelFlowMotorRailTransitionAction.js.map
