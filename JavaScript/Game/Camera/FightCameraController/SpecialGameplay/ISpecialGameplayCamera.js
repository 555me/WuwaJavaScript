"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialGameplayCamera = void 0;
const RhythmGameCamera_1 = require("../../../Module/ActivityGamePlay/RhythmGame/RhythmGameCamera");
AiShengGuYangCamera_1 = require("./AiShengGuYangCamera");
PhotoCamera_1 = require("./PhotoCamera/PhotoCamera");
PilotThrowCamera_1 = require("./PilotThrowCamera");
ZoneFollowCamera_1 = require("./ZoneFollowCamera");
class SpecialGameplayCamera
{}(exports.SpecialGameplayCamera = SpecialGameplayCamera).GameplayMap = new Map([[0, () => new AiShengGuYangCamera_1.AiShengGuYangCamera], [1, () => new PilotThrowCamera_1.PilotThrowCamera], [2, () => new RhythmGameCamera_1.RhythmGameCamera], [3, () => new ZoneFollowCamera_1.ZoneFollowCamera], [4, () => new PhotoCamera_1.PhotoCamera]]);
//# sourceMappingURL=ISpecialGameplayCamera.js.map
