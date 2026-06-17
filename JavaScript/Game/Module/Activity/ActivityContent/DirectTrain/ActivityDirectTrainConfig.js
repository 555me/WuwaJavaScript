"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityDirectTrainConfig = void 0;
const DirectTrainActivityById_1 = require("../../../../../Core/Define/ConfigQuery/DirectTrainActivityById");
DirectTrainHighlightById_1 = require("../../../../../Core/Define/ConfigQuery/DirectTrainHighlightById");
DirectTrainMainByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/DirectTrainMainByActivityId");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class ActivityDirectTrainConfig extends ConfigBase_1.ConfigBase
{
    GetDirectTrainActivityConfById(i)
    {
        return DirectTrainActivityById_1.configDirectTrainActivityById.GetConfig(i)
    }
    GetDirectTrainMainConfByActivityId(i)
    {
        return DirectTrainMainByActivityId_1.configDirectTrainMainByActivityId.GetConfig(i)
    }
    GetDirectTrainHighlightConfById(i)
    {
        return DirectTrainHighlightById_1.configDirectTrainHighlightById.GetConfig(i)
    }
}
exports.ActivityDirectTrainConfig = ActivityDirectTrainConfig;
//# sourceMappingURL=ActivityDirectTrainConfig.js.map
