"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GamepadConfig = void 0;
const PsFeedbackAll_1 = require("../../../Core/Define/ConfigQuery/PsFeedbackAll");
PsFeedbackById_1 = require("../../../Core/Define/ConfigQuery/PsFeedbackById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class GamepadConfig extends ConfigBase_1.ConfigBase
{

    GetPsFeedbackReason(e)
    {

        return PsFeedbackById_1.configPsFeedbackById.GetConfig(e)
    }
    GetAllPsFeedbackConfig()
    {

        return PsFeedbackAll_1.configPsFeedbackAll.GetConfigList()
    }
}
exports.GamepadConfig = GamepadConfig;
//# sourceMappingURL=GamepadConfig.js.map
