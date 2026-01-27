"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameMainViewRegisterCenter = void 0;
const GameMainViewStorage_1 = require("./GameMainViewStorage"),
    SurvivorsRogueMainViewProxy_1 = require("./SurvivorsRogue/SurvivorsRogueMainViewProxy"),
    TrapDefenseMainViewProxy_1 = require("./TrapDefense/TrapDefenseMainViewProxy");
class GameMainViewRegisterCenter {
    static Init() {
        GameMainViewStorage_1.GameMainViewStorage.RegisterMainViewInfo(37, TrapDefenseMainViewProxy_1.TrapDefenseMainViewProxy), GameMainViewStorage_1.GameMainViewStorage.RegisterMainViewInfo(41, SurvivorsRogueMainViewProxy_1.SurvivorsRogueMainViewProxy)
    }
}
exports.GameMainViewRegisterCenter = GameMainViewRegisterCenter;
//# sourceMappingURL=GameMainViewRegisterCenter.js.map