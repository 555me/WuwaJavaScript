"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaAccumulateContentFactory = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
GachaAccumulateBonusViewContent_1 = require("./Default/GachaAccumulateBonusViewContent");
GachaAccumulateTipsItemContent_1 = require("./Default/GachaAccumulateTipsItemContent");
GachaAccumulateBonusViewContentStage_1 = require("./Stage/GachaAccumulateBonusViewContentStage");
GachaAccumulateTipsItemContentStage_1 = require("./Stage/GachaAccumulateTipsItemContentStage");
class GachaAccumulateContentFactory
{
    static CreateBonusContent(e)
    {
        return new(1 !== ConfigManager_1.ConfigManager.GachaAccumulateConfig.GetShowType(e) ? GachaAccumulateBonusViewContent_1.GachaAccumulateBonusViewContent : GachaAccumulateBonusViewContentStage_1.GachaAccumulateBonusViewContentStage)
    }
    static CreateTipsContent(e)
    {
        return new(1 !== ConfigManager_1.ConfigManager.GachaAccumulateConfig.GetShowType(e) ? GachaAccumulateTipsItemContent_1.GachaAccumulateTipsItemContent : GachaAccumulateTipsItemContentStage_1.GachaAccumulateTipsItemContentStage)
    }
}
exports.GachaAccumulateContentFactory = GachaAccumulateContentFactory;
//# sourceMappingURL=GachaAccumulateContentFactory.js.map
