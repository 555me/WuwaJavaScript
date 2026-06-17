"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.specialItemIdSet = exports.specialItemLogic = void 0;
const SpecialItemLogicEntityCamera_1 = require("./SpecialItemLogic/SpecialItemLogicEntityCamera"),
    SpecialItemLogicEntityQuestMultiLine_1 = require("./SpecialItemLogic/SpecialItemLogicEntityQuestMultiLine");
exports.specialItemLogic = {
    [70140001]: SpecialItemLogicEntityCamera_1.SpecialItemLogicEntityCamera,
    71300001: SpecialItemLogicEntityQuestMultiLine_1.SpecialItemLogicEntityQuestMultiLine
}, exports.specialItemIdSet = new Set([70140001, 71300001]);
//# sourceMappingURL=SpecialItemDefine.js.map
