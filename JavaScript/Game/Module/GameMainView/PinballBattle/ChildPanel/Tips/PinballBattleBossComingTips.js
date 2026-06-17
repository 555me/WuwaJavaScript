"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleBossComingTips = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    PinballBattleTipsBase_1 = require("./PinballBattleTipsBase");
class PinballBattleBossComingTips extends PinballBattleTipsBase_1.PinballBattleTipsBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam,
            e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballMonsterTypeConfigById(e.BossTypeId);
        this.GetText(0)
            ?.ShowTextNew(e.Name), await this.SetTextureAsync(e.BigIcon, this.GetTexture(1))
    }
}
exports.PinballBattleBossComingTips = PinballBattleBossComingTips;
//# sourceMappingURL=PinballBattleBossComingTips.js.map
