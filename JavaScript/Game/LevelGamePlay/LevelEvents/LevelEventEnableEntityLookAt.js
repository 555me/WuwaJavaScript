"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventEnableEntityLookAt = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventEnableEntityLookAt extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, o) {
        e ? ModelManager_1.ModelManager.AiModel?.EnableEntityLookAt(e) : Log_1.Log.CheckError() && Log_1.Log
            .Error("Event", 42, "LevelEventEnableEntityLookAt 参数配置错误")
    }
}
exports.LevelEventEnableEntityLookAt = LevelEventEnableEntityLookAt;
//# sourceMappingURL=LevelEventEnableEntityLookAt.js.map
