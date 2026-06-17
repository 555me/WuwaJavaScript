"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorDecalLinkConfig = void 0;
const MotorDecalIpByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/MotorDecalIpByActivityId");
MotorDecalPreviewByStickerId_1 = require("../../../../../Core/Define/ConfigQuery/MotorDecalPreviewByStickerId");
MotorDecalQuestByIp_1 = require("../../../../../Core/Define/ConfigQuery/MotorDecalQuestByIp");
MotorDecalQuestByTaskId_1 = require("../../../../../Core/Define/ConfigQuery/MotorDecalQuestByTaskId");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class MotorDecalLinkConfig extends ConfigBase_1.ConfigBase
{

    GetIpConfigListByActivityId(e)
    {

        return MotorDecalIpByActivityId_1.configMotorDecalIpByActivityId.GetConfigList(e) ?? []
    }
    GetTaskConfigListByIpId(e)
    {

        return MotorDecalQuestByIp_1.configMotorDecalQuestByIp.GetConfigList(e) ?? []
    }
    GetTaskConfig(e)
    {

        return MotorDecalQuestByTaskId_1.configMotorDecalQuestByTaskId.GetConfig(e)
    }
    GetStickerPreviewConfig(e)
    {

        return MotorDecalPreviewByStickerId_1.configMotorDecalPreviewByStickerId.GetConfig(e)
    }
}
exports.MotorDecalLinkConfig = MotorDecalLinkConfig;
//# sourceMappingURL=MotorDecalLinkConfig.js.map
