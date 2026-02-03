"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventVehicleMoveWithPathLine = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    Global_1 = require("../../Global"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventVehicleMoveWithPathLine extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.Jh = void 0, this.OPt = void 0
    }
    ExecuteNew(e, t) {
        if (this.OPt = e, this.OPt) switch (this.OPt.TargetVehicle.Type) {
            case "Current":
                this.Jh = this.guc(), this.Jh || "ExitPathMoving" !== this.OPt.ControlType.Type ? this.Cuc() : this.FinishExecute(!0);
                break;
            case "Appointed":
                this.CreateWaitEntityTask(this.OPt.TargetVehicle.VehicleId);
                break;
            case "Triggered":
                this.Jh = this.B$g(t), this.Cuc();
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50, "不支持的目标类型", ["Type", this.OPt.TargetVehicle.Type]), this.FinishExecute(!1)
        } else this.FinishExecute(!1)
    }
    ExecuteWhenEntitiesReady() {
        this.puc(this.OPt.TargetVehicle), this.Cuc()
    }
    puc(e) {
        switch (e.Type) {
            case "Current":
                this.Jh = this.guc();
                break;
            case "Appointed":
                this.Jh = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.VehicleId)?.Entity;
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50, "不支持的目标类型", ["Type", e.Type])
        }
    }
    guc() {
        if (Global_1.Global.BaseCharacter) {
            var e = Global_1.Global.BaseCharacter.CharacterActorComponent.Entity.GetComponent(242)?.VehicleEntity;
            if (e) return e;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 50, "获取玩家载具失败，玩家当前表现上并未乘坐载具")
        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50, "获取玩家载具失败，找不到全局玩家角色")
    }
    B$g(e) {
        if (5 !== e.Type) Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50, "获取载具失败，尝试从非触发器获取触发实体对象", ["Type", e.Type], ["SubType", e.SubType]);
        else {
            var t;
            if (e.OtherEntityId) return (t = EntitySystem_1.EntitySystem.Get(e.OtherEntityId)) || Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50, "获取载具失败，无法获取实体对象", ["EntityId", e.OtherEntityId]), t;
            Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50, "获取载具失败，触发器实体ID不合法", ["EntityId", e.OtherEntityId])
        }
    }
    Cuc() {
        if (this.Jh) {
            switch (this.OPt.ControlType.Type) {
                case "EnterPathMoving":
                    var e = this.OPt.SplineEntityId,
                        t = this.Jh.GetComponent(119);
                    t?.SetExtraMoveParams(this.OPt.ControlType.ControlParams), t?.StartSplineMove(e, this.OPt.ControlType.Pattern);
                    break;
                case "ExitPathMoving":
                    t = this.OPt.SplineEntityId, e = this.Jh.GetComponent(119);
                    e?.ResetExtraMoveParams(), e?.EndSplineMove(t);
                    break;
                default:
                    return void this.FinishExecute(!1)
            }
            this.FinishExecute(!0)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50, "设置载具控制状态失败，无法找到目标实体"), this.FinishExecute(!1)
    }
}
exports.LevelEventVehicleMoveWithPathLine = LevelEventVehicleMoveWithPathLine;
//# sourceMappingURL=LevelEventVehicleMoveWithPathLine.js.map