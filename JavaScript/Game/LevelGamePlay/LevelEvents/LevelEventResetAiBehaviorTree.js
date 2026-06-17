"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventResetAiBehaviorTree = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventResetAiBehaviorTree extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, r) {
        e ? ModelManager_1.ModelManager.AiModel?.ResetAiBehaviorTree(e.Key) : Log_1.Log.CheckError() && Log_1
            .Log.Error("Event", 42, "LevelEventResetAiBehaviorTree 参数配置错误")
    }
}
exports.LevelEventResetAiBehaviorTree = LevelEventResetAiBehaviorTree;
//# sourceMappingURL=LevelEventResetAiBehaviorTree.js.map
