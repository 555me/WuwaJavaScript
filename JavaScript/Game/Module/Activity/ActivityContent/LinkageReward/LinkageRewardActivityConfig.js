"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LinkageRewardActivityConfig = exports.linkageRewardProgressFillKeyFrames = void 0;
const LinkageRewardByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/LinkageRewardByActivityId");
LinkageRewardById_1 = require("../../../../../Core/Define/ConfigQuery/LinkageRewardById");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
exports.linkageRewardProgressFillKeyFrames = {

    AtFirstStage: .15,
    AtSecondStage: .57,
    AtThirdStage: 1
};
class LinkageRewardActivityConfig extends ConfigBase_1.ConfigBase
{

    GetById(e)
    {

        return LinkageRewardById_1.configLinkageRewardById.GetConfig(e)
    }
    GetListByActivityId(e)
    {

        return LinkageRewardByActivityId_1.configLinkageRewardByActivityId.GetConfigList(e)
    }
}
exports.LinkageRewardActivityConfig = LinkageRewardActivityConfig;
//# sourceMappingURL=LinkageRewardActivityConfig.js.map
