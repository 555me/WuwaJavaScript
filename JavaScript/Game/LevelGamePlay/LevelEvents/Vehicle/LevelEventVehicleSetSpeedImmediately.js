"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventVehicleSetSpeedImmediately = void 0;
const MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    Global_1 = require("../../../Global"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    LevelGeneralBase_1 = require("../../LevelGeneralBase");
class LevelEventVehicleSetSpeedImmediately extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, t) {
        var l = e.SetSpeedConfig,
            e = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        if (e?.Valid) {
            e = e.Entity.CheckGetComponent(246)
                ?.VehicleEntity;
            if (e?.Valid) {
                var r = e.CheckGetComponent(253),
                    a = e.CheckGetComponent(251);
                if (r?.Valid && a?.Valid) switch (l.Type) {
                    case "TotalSpeed":
                        var i = ControllerHolder_1.ControllerHolder.LevelGamePlayController
                            .ConstraintProcessedValue(l.Speed, a.ActorVelocityProxy.Size());
                        a.ActorVelocityProxy.GetSafeNormal(MathUtils_1.MathUtils.CommonTempVector), r
                            .SetForceSpeed(MathUtils_1.MathUtils.CommonTempVector.MultiplyEqual(i));
                        break;
                    case "HorizontalVerticalSpeed": {
                        MathUtils_1.MathUtils.CommonTempVector2.DeepCopy(a.ActorVelocityProxy);
                        let e = GravityUtils_1.GravityUtils.GetZnInGravityForActor(a, a.ActorVelocityProxy);
                        l.VerticalSpeed && (e = ControllerHolder_1.ControllerHolder.LevelGamePlayController
                                .ConstraintProcessedValue(l.VerticalSpeed, e)), l.HorizontalSpeed && (
                                MathUtils_1.MathUtils.CommonTempVector.DeepCopy(a.ActorVelocityProxy),
                                GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(a, MathUtils_1
                                    .MathUtils.CommonTempVector), i = ControllerHolder_1.ControllerHolder
                                .LevelGamePlayController.ConstraintProcessedValue(l.HorizontalSpeed,
                                    MathUtils_1.MathUtils.CommonTempVector.Size()), MathUtils_1.MathUtils
                                .CommonTempVector.GetSafeNormal(MathUtils_1.MathUtils.CommonTempVector2),
                                MathUtils_1.MathUtils.CommonTempVector2.MultiplyEqual(i)), GravityUtils_1
                            .GravityUtils.SetZnInGravityForActor(a, MathUtils_1.MathUtils.CommonTempVector2,
                                e), r.SetForceSpeed(MathUtils_1.MathUtils.CommonTempVector2);
                        break
                    }
                }
            }
        }
    }
}
exports.LevelEventVehicleSetSpeedImmediately = LevelEventVehicleSetSpeedImmediately;
//# sourceMappingURL=LevelEventVehicleSetSpeedImmediately.js.map
