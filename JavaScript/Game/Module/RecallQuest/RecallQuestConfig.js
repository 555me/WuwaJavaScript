"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallQuestConfig = void 0;
const RecallConfigByRecallId_1 = require("../../../Core/Define/ConfigQuery/RecallConfigByRecallId");
RecallFunctionById_1 = require("../../../Core/Define/ConfigQuery/RecallFunctionById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class RecallQuestConfig extends ConfigBase_1.ConfigBase
{
    GetRecallQuestConfig(e)
    {
        return RecallConfigByRecallId_1.configRecallConfigByRecallId.GetConfig(e)
    }
    GetRecallFunctionConfig(e)
    {
        return RecallFunctionById_1.configRecallFunctionById.GetConfig(e)
    }
    GetRecallEntityIds(e, l)
    {
        return []
    }
}
exports.RecallQuestConfig = RecallQuestConfig;
//# sourceMappingURL=RecallQuestConfig.js.map
