"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RegionalTerminalGameplayData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
class RegionalTerminalGameplayData
{
    constructor()
    {
        this.Id = 0;
        this.GameplayId = 0;
        this.GroupId = 0;
        this.SortId = 0;
        this.CloseTerminalWhenForwarding = !0
    }
    GetRewardPreviewList()
    {
        var e = this.GetGameplayConfig().RewardPreview;
        if (0 !== e) return ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e)
    }
    GetGameplayConfig()
    {
        return ConfigManager_1.ConfigManager.RegionalTerminalConfig.GetAreaTerminalByGameplayId(this.Id)
    }
}
exports.RegionalTerminalGameplayData = RegionalTerminalGameplayData;
//# sourceMappingURL=RegionalTerminalGameplayData.js.map
