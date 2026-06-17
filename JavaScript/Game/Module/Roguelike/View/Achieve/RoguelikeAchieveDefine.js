"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.RoguelikeAchieveSlotData = exports.RoguelikeAchieveDefine = exports
    .ROGUELIKE_ACHIEVE_TOKEN_PANEL_MORE_THRESHOLD = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
exports.ROGUELIKE_ACHIEVE_TOKEN_PANEL_MORE_THRESHOLD = 8;
class RoguelikeAchieveDefine {
    static get RoguelikeAchieveSavedStateIconPath() {
        return void 0 === RoguelikeAchieveDefine._g0 && (RoguelikeAchieveDefine._g0 = ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath("SP_RoguelikeSavedFileRecordIcon")), RoguelikeAchieveDefine._g0
    }
    static get RoguelikeAchieveUnSavedStateIconPath() {
        return void 0 === RoguelikeAchieveDefine.ug0 && (RoguelikeAchieveDefine.ug0 = ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath("SP_RoguelikeUnSavedFileRecordIcon")), RoguelikeAchieveDefine.ug0
    }
}(exports.RoguelikeAchieveDefine = RoguelikeAchieveDefine)
._g0 = void 0, RoguelikeAchieveDefine.ug0 = void 0;
class RoguelikeAchieveSlotData {
    constructor(e, i) {
        this.SlotIndex = e, this.ArchiveInfoData = i
    }
}
exports.RoguelikeAchieveSlotData = RoguelikeAchieveSlotData;
//# sourceMappingURL=RoguelikeAchieveDefine.js.map
