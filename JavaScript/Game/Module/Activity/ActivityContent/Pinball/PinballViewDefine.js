"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.pinballMainChildViewCreateInfo = void 0;
const PinballDailyLevelView_1 = require("./View/Level/PinballDailyLevelView"),
    PinballLevelView_1 = require("./View/Level/PinballLevelView"),
    PinballTowerLevelView_1 = require("./View/Level/PinballTowerLevelView"),
    PinballMainView_1 = require("./View/Main/PinballMainView");
exports.pinballMainChildViewCreateInfo = {
    PinballMainView: [PinballMainView_1.PinballMainView, "UiView_PinballMain"],
    PinballLevelView: [PinballLevelView_1.PinballLevelView, "UiView_PinballLevel"],
    PinballTowerLevelView: [PinballTowerLevelView_1.PinballTowerLevelView, "UiView_PinballTowerLevel"],
    PinballDailyLevelView: [PinballDailyLevelView_1.PinballDailyLevelView, "UiView_PinballDailyLevel"]
};
//# sourceMappingURL=PinballViewDefine.js.map
