"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowVehicleForceStopPathLineMove = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Global_1 = require("../../Global"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowVehicleForceStopPathLineMove extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.E9 = void 0, this.E0 = void 0
    }
    Init(e, t) {
        return this.E9 = e, this.E0 = t, this
    }
    OnExecute() {
        var e = this.puc(this.E9, this.E0);
        e ? e.GetComponent(122)
            ?.ForceStopSplineMove() : Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "目标实体不存在", [
                "Type", this.E9
            ], ["EntityId", this.E0]), this.FinishExecute(!0)
    }
    puc(e, t) {
        switch (e) {
            case "Current":
                return this.guc();
            case "Appointed":
                return t ? ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t)
                    ?.Entity : void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50,
                        "目标类型为Appointed时，entityId不能为空"));
            default:
                return void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50, "不支持的目标类型", ["Type",
                    e]))
        }
    }
    guc() {
        if (Global_1.Global.BaseCharacter) return Global_1.Global.BaseCharacter.CharacterActorComponent.Entity
            .GetComponent(246)
            ?.VehicleEntity;
        Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50, "获取玩家载具失败，找不到全局玩家角色")
    }
}
exports.LevelFlowVehicleForceStopPathLineMove = LevelFlowVehicleForceStopPathLineMove;
//# sourceMappingURL=LevelFlowVehicleForceStopPathLineMove.js.map
