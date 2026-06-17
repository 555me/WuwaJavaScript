"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowPlayLevelSequence = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    LevelFlowResourceManager_1 = require("../LevelFlowResourceManager"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowPlayLevelSequence extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.OPt = void 0
    }
    Init(e) {
        return this.OPt = e, this
    }
    OnExecute() {
        this.OPt ? (this.OPt.LevelSequencePath || (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                "LevelSequence路径为空", ["Context", context]), this.FinishExecute(!1)),
            LevelFlowResourceManager_1.LevelFlowResourceManager.HandleSequence(this.OPt), this
            .FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "参数类型错误"),
            this.FinishExecute(!1))
    }
    LogExecuteInfo() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "执行行为", ["ActionId", this.ActionId], [
            "ActionName", this.constructor.name
        ], ["LevelSequencePath", this.OPt.LevelSequencePath], ["Mark", this.OPt.Mark])
    }
}
exports.LevelFlowPlayLevelSequence = LevelFlowPlayLevelSequence;
//# sourceMappingURL=LevelFlowPLayLevelSequence.js.map
