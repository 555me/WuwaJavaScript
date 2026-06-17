"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeAchieveSlotData = exports.RoguelikeAchieveDefine = exports.ROGUELIKE_ACHIEVE_TOKEN_PANEL_MORE_THRESHOLD = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
exports.ROGUELIKE_ACHIEVE_TOKEN_PANEL_MORE_THRESHOLD = 8;
class RoguelikeAchieveDefine
{

    static get RoguelikeAchieveSavedStateIconPath()
    {

        return void 0 === RoguelikeAchieveDefine._Zp && (RoguelikeAchieveDefine._Zp = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_RoguelikeSavedFileRecordIcon")), RoguelikeAchieveDefine._Zp
    }
    static get RoguelikeAchieveUnSavedStateIconPath()
    {

        return void 0 === RoguelikeAchieveDefine.uZp && (RoguelikeAchieveDefine.uZp = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_RoguelikeUnSavedFileRecordIcon")), RoguelikeAchieveDefine.uZp
    }
}(exports.RoguelikeAchieveDefine = RoguelikeAchieveDefine)._Zp = void 0;
RoguelikeAchieveDefine.uZp = void 0;
class RoguelikeAchieveSlotData
{

    constructor(e, i)
    {

        this.SlotIndex = e;
        this.ArchiveInfoData = i
    }
}
exports.RoguelikeAchieveSlotData = RoguelikeAchieveSlotData;
//# sourceMappingURL=RoguelikeAchieveDefine.js.map
