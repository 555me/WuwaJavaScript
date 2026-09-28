"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallQuestConfig = void 0;
const RecallConfigByRecallId_1 = require("../../../Core/Define/ConfigQuery/RecallConfigByRecallId");
RecallEntityAll_1 = require("../../../Core/Define/ConfigQuery/RecallEntityAll");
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
        for (const n of RecallEntityAll_1.configRecallEntityAll.GetConfigList(!1) ?? [])
            if (n.InstanceId === l) return n.EntityIds;
        return []
    }
}
exports.RecallQuestConfig = RecallQuestConfig;
//# sourceMappingURL=RecallQuestConfig.js.map
