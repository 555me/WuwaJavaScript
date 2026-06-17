"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventDisableEntityLookAt = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventDisableEntityLookAt extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, o) {
        e ? ModelManager_1.ModelManager.AiModel?.DisableEntityLookAt(e.Key) : Log_1.Log.CheckError() && Log_1
            .Log.Error("Event", 42, "LevelEventDisableEntityLookAt 参数配置错误")
    }
}
exports.LevelEventDisableEntityLookAt = LevelEventDisableEntityLookAt;
//# sourceMappingURL=LevelEventDisableEntityLookAt.js.map
