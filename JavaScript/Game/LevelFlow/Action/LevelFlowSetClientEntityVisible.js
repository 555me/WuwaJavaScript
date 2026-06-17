"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowSetClientEntityVisible = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowSetClientEntityVisible extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.pDe = void 0
    }
    Init(e) {
        return this.pDe = e, this
    }
    OnExecute() {
        var e = this.pDe;
        if (e)
            if (e.EntityIds && 0 !== e.EntityIds.length) {
                for (const o of e.EntityIds) {
                    var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(o)
                        ?.Entity;
                    t?.Valid ? ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t, e
                            .Visible, "LevelEventSetClientEntityVisible", !0) : Log_1.Log.CheckWarn() && Log_1
                        .Log.Warn("LevelEvent", 31, "目标Entity不存在", ["PbDataId", o])
                }
                this.FinishExecute(!0)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 31, "目标Entity未配置"), this
                .FinishExecute(!1);
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "参数类型错误"), this.FinishExecute(!1)
    }
    LogExecuteInfo() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "执行行为", ["ActionId", this.ActionId], [
            "ActionName", this.constructor.name
        ], ["EntityIds", this.pDe?.EntityIds], ["Visible", this.pDe?.Visible])
    }
}
exports.LevelFlowSetClientEntityVisible = LevelFlowSetClientEntityVisible;
//# sourceMappingURL=LevelFlowSetClientEntityVisible.js.map
