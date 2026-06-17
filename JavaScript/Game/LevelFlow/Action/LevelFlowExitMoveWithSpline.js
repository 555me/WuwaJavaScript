"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowExitMoveWithSpline = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowExitMoveWithSpline extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.E0 = 0
    }
    Init(e) {
        return this.E0 = e, this
    }
    OnExecute() {
        var e, o = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.E0);
        o && o.Entity ? (e = o.Entity.GetComponent(0)) ? e.GetEntityType() !== Protocol_1.Aki.Protocol.kks.HI_ ?
            (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "LevelFlowExitMoveWithSpline 实体类型错误", [
                "entityId", this.E0
            ]), this.FinishExecute(!1)) : (e = o.Entity.GetComponent(253)) ? (e.StopMove(), this.FinishExecute(!
                0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                    "LevelFlowExitMoveWithSpline 实体不存在VehicleMoveComponent", ["entityId", this.E0]), this
                .FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                    "LevelFlowExitMoveWithSpline 实体不存在CreatureDataComponent", ["entityId", this.E0]), this
                .FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                "LevelFlowExitMoveWithSpline 实体不存在", ["entityId", this.E0]), this.FinishExecute(!1))
    }
    LogExecuteInfo() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "执行行为", ["ActionId", this.ActionId], [
            "ActionName", this.constructor.name
        ], ["EntityId", this.E0])
    }
}
exports.LevelFlowExitMoveWithSpline = LevelFlowExitMoveWithSpline;
//# sourceMappingURL=LevelFlowExitMoveWithSpline.js.map
