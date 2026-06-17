"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckIsUsingVehicle = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    TsBaseCharacter_1 = require("../../Character/TsBaseCharacter"),
    Global_1 = require("../../Global"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    TsBaseItem_1 = require("../../NewWorld/SceneItem/BaseItem/TsBaseItem"),
    TsBaseVehicle_1 = require("../../NewWorld/Vehicle/TsBaseVehicle"),
    ActorUtils_1 = require("../../Utils/ActorUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckIsUsingVehicle extends LevelGeneralBase_1.LevelConditionBase {
    constructor() {
        super(...arguments), this.az = Quat_1.Quat.Create(), this.b6d = Vector_1.Vector.Create()
    }
    CheckNew(e, t, r) {
        var i = e?.Condition;
        if (i) switch (i.Type) {
            case "UsingVehicle":
                return this.Pi_(i, t);
            case "PlayerInVehicle":
                return this.wi_(i, t);
            case "CheckVehicleSpeed":
                return this.R6d(i, r);
            case "CheckVehicleTriggerAngle":
                return this.Wgl(i, r)
        }
        return !1
    }
    Pi_(e, t) {
        let r = void 0;
        e.TargetVehicle ? r = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.TargetVehicle)
            ?.Entity : t instanceof TsBaseVehicle_1.default ? r = t.VehicleActorComponent.Entity :
            t instanceof TsBaseCharacter_1.default ? r = t.CharacterActorComponent.Entity :
            t instanceof TsBaseItem_1.default && (r = ActorUtils_1.ActorUtils.GetEntityByActor(t)
                ?.Entity);
        t = r?.GetComponent(0), t = ModelManager_1.ModelManager.VehicleModel.GetVehiclePlayerData(t
            .GetCreatureDataId());
        if (0 < t?.length)
            for (const i of t)
                if (i.Seat === e.Seat) return e.CheckIsBeingUsed;
        var t = r?.GetComponent(250);
        return !!t && (t = t.IsVehicleInUse(e.Seat), e.CheckIsBeingUsed ? t : !t)
    }
    wi_(e, t) {
        var r = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        return !!r && !!(r = r.Entity.GetComponent(246)) && (r = void 0 === e.VehicleType ? void 0 !== r
            .VehicleType : r.VehicleType === e.VehicleType, e.CheckType ? r : !r)
    }
    R6d(e, t) {
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 6, "没有context"), !1;
        if (5 !== t.Type) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 6,
            "只有Trigger类型才能承载这个检测的信息"), !1;
        let r = void 0;
        var i = EntitySystem_1.EntitySystem.GetComponent(t.OtherEntityId, 246);
        return (r = i && i.VehicleEntity ? i.VehicleEntity.CheckGetComponent(251) : EntitySystem_1.EntitySystem
            .GetComponent(t.OtherEntityId, 251)) ? r.ActorVelocityProxy.Size() >= 100 * e.Speed : (Log_1.Log
            .CheckError() && Log_1.Log.Error("LevelCondition", 6, "缺失目标单位"), !1)
    }
    Wgl(e, t) {
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 6, "没有context"), !1;
        if (5 !== t.Type) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 6,
            "只有Trigger类型才能承载这个检测的信息"), !1;
        var r = EntitySystem_1.EntitySystem.GetComponent(t.TriggerEntityId, 93)
            ?.GetRangeActor();
        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 6, "缺失TriggerActor"), !1;
        this.az.FromUeQuat(r.K2_GetActorQuaternion());
        r = EntitySystem_1.EntitySystem.GetComponent(t.OtherEntityId, 251);
        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 6, "缺失目标单位"), !1;
        this.az.UnRotateVector(r.ActorVelocityProxy, this.b6d);
        var t = this.b6d.Size();
        return !(t < MathUtils_1.MathUtils.SmallNumber) && (r = Math.acos(this.b6d.Z / t) * MathUtils_1
            .MathUtils.RadToDeg, t = Math.atan2(this.b6d.Y, this.b6d.X) * MathUtils_1.MathUtils.RadToDeg,
            MathUtils_1.MathUtils.Square(r / e.HorizontalAngle) + MathUtils_1.MathUtils.Square(t / e
                .VerticalAngle) < 1)
    }
}
exports.LevelConditionCheckIsUsingVehicle = LevelConditionCheckIsUsingVehicle;
//# sourceMappingURL=LevelConditionCheckIsUsingVehicle.js.map
