"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventTetrisTriggerDelayFall = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventTetrisTriggerDelayFall extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, r, l) {
        e ? ControllerHolder_1.ControllerHolder.SlidingBlocksController.MainLineModeTriggerDelayFall(e) : Log_1
            .Log.CheckError() && Log_1.Log.Error("LevelEvent", 18, "LevelEventTetrisTriggerDelayFall配置类型不支持")
    }
}
exports.LevelEventTetrisTriggerDelayFall = LevelEventTetrisTriggerDelayFall;
//# sourceMappingURL=LevelEventTetrisTriggerDelayFall.js.map
