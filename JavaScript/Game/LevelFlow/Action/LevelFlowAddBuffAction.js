"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowAddBuffAction = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowAddBuffAction extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.E0 = 0, this.jQo = []
    }
    Init(e, o) {
        return this.E0 = e, this.jQo = o, this
    }
    OnExecute() {
        var e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.E0);
        e ? (e = e.Entity) ? e.GetComponent(188) ? (ControllerHolder_1.ControllerHolder.LevelFlowController
                .LevelFlowAddBuffRequest(this.jQo), this.FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1
                .Log.Error("LevelFlow", 58, "实体没有BuffComponent", ["EntityId", this.E0]), this.FinishExecute(!1)
                ) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "未找到实体", ["EntityId", this.E0]),
                this.FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                "Entity加载超时或已被移除", ["EntityId", this.E0]), this.FinishExecute(!1))
    }
    LogExecuteInfo() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "执行行为", ["ActionId", this.ActionId], [
            "ActionName", this.constructor.name
        ], ["EntityId", this.E0], ["BuffIds", this.jQo.toString()])
    }
}
exports.LevelFlowAddBuffAction = LevelFlowAddBuffAction;
//# sourceMappingURL=LevelFlowAddBuffAction.js.map
