"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventTetrisThrowBlock = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventTetrisThrowBlock extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, r, o) {
        e ? ControllerHolder_1.ControllerHolder.SlidingBlocksController.SpawnTetrominoOnMainLineMode(e) : Log_1
            .Log.CheckError() && Log_1.Log.Error("LevelEvent", 18, "LevelEventTetrisThrowBlock配置类型不支持")
    }
}
exports.LevelEventTetrisThrowBlock = LevelEventTetrisThrowBlock;
//# sourceMappingURL=LevelEventTetrisThrowBlock.js.map
