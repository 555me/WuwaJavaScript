"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeEntryData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
class RoguelikeEntryData
{

    constructor()
    {

        this.Id = 0;
        this.GroupId = 0;
        this.Type = 1;
        this.OverviewId = 0;
        this.OverviewParam = [];
        this.SetEntryToggleState = void 0
    }
    GetConfig()
    {

        return ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueHotEntryConfig(this.Id)
    }
}
exports.RoguelikeEntryData = RoguelikeEntryData;
//# sourceMappingURL=RoguelikeEntryData.js.map
