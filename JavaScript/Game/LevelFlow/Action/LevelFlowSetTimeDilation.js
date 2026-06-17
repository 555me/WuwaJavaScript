"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowSetTimeDilation = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowSetTimeDilation extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.E0 = 0, this.s1t = 1
    }
    Init(e, t) {
        return this.E0 = e, this.s1t = t, this
    }
    OnExecute() {
        var e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.E0);
        e?.Valid && e.Entity?.Valid ? (e.Entity.SetTimeDilation(this.s1t), this.FinishExecute(!0)) : (Log_1.Log
            .CheckError() && Log_1.Log.Error("LevelFlow", 58, "LevelFlowSetTimeDilation 实体不存在", ["EntityId",
                this.E0
            ]), this.FinishExecute(!1))
    }
    LogExecuteInfo() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "执行行为", ["ActionId", this.ActionId], [
            "ActionName", this.constructor.name
        ], ["EntityId", this.E0], ["TimeDilation", this.s1t])
    }
}
exports.LevelFlowSetTimeDilation = LevelFlowSetTimeDilation;
//# sourceMappingURL=LevelFlowSetTimeDilation.js.map
