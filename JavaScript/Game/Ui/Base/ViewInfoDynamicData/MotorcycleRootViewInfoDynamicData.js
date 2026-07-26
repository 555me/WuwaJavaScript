"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleRootViewInfoDynamicData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
ViewInfoDynamicData_1 = require("./ViewInfoDynamicData");
class MotorcycleRootViewInfoDynamicData extends ViewInfoDynamicData_1.ViewInfoDynamicData
{
    GetSceneId()
    {
        var e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetCurrentSceneId();
        e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSceneConfig(e);
        if (e) return e.SceneId
    }
}
exports.MotorcycleRootViewInfoDynamicData = MotorcycleRootViewInfoDynamicData;
//# sourceMappingURL=MotorcycleRootViewInfoDynamicData.js.map
