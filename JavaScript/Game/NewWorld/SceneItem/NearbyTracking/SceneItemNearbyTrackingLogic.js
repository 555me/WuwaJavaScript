"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.getNearbyTrackingTexturePath = void 0;
const GlobalConfigFromCsvByName_1 = require("../../../../Core/Define/ConfigQuery/GlobalConfigFromCsvByName");

function getNearbyTrackingTexturePath(e)
{
    return GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig("ENearbyTrackingTexture." + e)?.Value
}
exports.getNearbyTrackingTexturePath = getNearbyTrackingTexturePath;
//# sourceMappingURL=SceneItemNearbyTrackingLogic.js.map
