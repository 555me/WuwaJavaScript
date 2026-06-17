"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleLevelStartTips = void 0;
const UE = require("ue"),
    PinballBattleTipsBase_1 = require("./PinballBattleTipsBase");
class PinballBattleLevelStartTips extends PinballBattleTipsBase_1.PinballBattleTipsBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        super.OnStart();
        var e = this.OpenParam;
        this.GetText(0)
            ?.SetText(e.CurWave + "/" + e.MaxWave)
    }
}
exports.PinballBattleLevelStartTips = PinballBattleLevelStartTips;
//# sourceMappingURL=PinballBattleLevelStartTips.js.map
