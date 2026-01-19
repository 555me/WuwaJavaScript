"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialGameplayCamera = void 0;
const AiShengGuYangCamera_1 = require("./AiShengGuYangCamera"),
    PilotThrowCamera_1 = require("./PilotThrowCamera");
class SpecialGameplayCamera {}(exports.SpecialGameplayCamera = SpecialGameplayCamera).GameplayMap = new Map([
    [0, () => new AiShengGuYangCamera_1.AiShengGuYangCamera],
    [1, () => new PilotThrowCamera_1.PilotThrowCamera]
]);
//# sourceMappingURL=ISpecialGameplayCamera.js.map