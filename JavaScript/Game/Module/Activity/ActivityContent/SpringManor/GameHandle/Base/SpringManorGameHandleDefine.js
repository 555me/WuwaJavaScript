"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.springManorGameHandleDefine = void 0;
const SpringManorBrochureHandle_1 = require("../SpringManorBrochureHandle"),
    SpringManorDrawHandle_1 = require("../SpringManorDrawHandle"),
    SpringManorDrinkHandle_1 = require("../SpringManorDrinkHandle"),
    SpringManorGuessJokerHandle_1 = require("../SpringManorGuessJokerHandle");
exports.springManorGameHandleDefine = new Map([
    [1, new SpringManorGuessJokerHandle_1.SpringManorGuessJokerHandle],
    [2, new SpringManorDrinkHandle_1.SpringManorDrinkHandle],
    [8, new SpringManorBrochureHandle_1.SpringManorBrochureHandle],
    [7, new SpringManorDrawHandle_1.SpringManorDrawHandle]
]);
//# sourceMappingURL=SpringManorGameHandleDefine.js.map
