"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemTetrisBoardGameEndlessLevel = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    TetrisController_1 = require("../../../Module/Activity/ActivityContent/Tetris/TetrisController"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemTetrisBoardGameEndlessLevel extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, t) {
        e = e.BoardId;
        return !!ConfigManager_1.ConfigManager.ActivityTetrisConfig?.GetLevelConfig(e) && (
            await TetrisController_1.TetrisController.OpenEndlessTetris(e), !0)
    }
    GetViewName(e, t) {
        return "TetrisPlayView"
    }
}
exports.OpenSystemTetrisBoardGameEndlessLevel = OpenSystemTetrisBoardGameEndlessLevel;
//# sourceMappingURL=OpenSystemTetrisBoardGameEndlessLevel.js.map
