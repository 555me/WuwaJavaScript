"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionRecommendConfig = void 0;
const PhantomOneKeyEquipAll_1 = require("../../../../Core/Define/ConfigQuery/PhantomOneKeyEquipAll");
ConfigBase_1 = require("../../../../Core/Framework/ConfigBase");
class VisionRecommendConfig extends ConfigBase_1.ConfigBase
{
    GetAllVisionEquipPlanConfig()
    {
        return PhantomOneKeyEquipAll_1.configPhantomOneKeyEquipAll.GetConfigList()
    }
}
exports.VisionRecommendConfig = VisionRecommendConfig;
//# sourceMappingURL=VisionRecommendConfig.js.map
