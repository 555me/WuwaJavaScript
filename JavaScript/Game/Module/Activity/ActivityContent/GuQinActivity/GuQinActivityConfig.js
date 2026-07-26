"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuQinActivityConfig = void 0;
const GuQinActivityParamById_1 = require("../../../../../Core/Define/ConfigQuery/GuQinActivityParamById");
GuQinActivityTaskById_1 = require("../../../../../Core/Define/ConfigQuery/GuQinActivityTaskById");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class GuQinActivityConfig extends ConfigBase_1.ConfigBase
{
    GetGuQinActivityParamById(i)
    {
        return GuQinActivityParamById_1.configGuQinActivityParamById.GetConfig(i)
    }
    GetGuQinActivityTaskById(i)
    {
        return GuQinActivityTaskById_1.configGuQinActivityTaskById.GetConfig(i)
    }
}
exports.GuQinActivityConfig = GuQinActivityConfig;
//# sourceMappingURL=GuQinActivityConfig.js.map
