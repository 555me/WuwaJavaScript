"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSetAiBehaviorTree = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSetAiBehaviorTree extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, r) {
        e ? ModelManager_1.ModelManager.AiModel?.SetAiBehaviorTree(e) : Log_1.Log.CheckError() && Log_1.Log
            .Error("Event", 42, "LevelEventSetAiBehaviorTree 参数配置错误")
    }
}
exports.LevelEventSetAiBehaviorTree = LevelEventSetAiBehaviorTree;
//# sourceMappingURL=LevelEventSetAiBehaviorTree.js.map
