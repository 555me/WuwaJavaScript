"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleBossSkillTips = void 0;
const UE = require("ue"),
    PinballBattleTipsBase_1 = require("./PinballBattleTipsBase");
class PinballBattleBossSkillTips extends PinballBattleTipsBase_1.PinballBattleTipsBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        super.OnStart();
        var e = this.OpenParam;
        this.GetText(0)
            ?.ShowTextNew(e.TextId)
    }
}
exports.PinballBattleBossSkillTips = PinballBattleBossSkillTips;
//# sourceMappingURL=PinballBattleBossSkillTips.js.map
