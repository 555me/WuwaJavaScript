"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.VillageInfrConfig = void 0;
const CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
InfrV2LevelAll_1 = require("../../../Core/Define/ConfigQuery/InfrV2LevelAll");
InfrV2LevelByLevel_1 = require("../../../Core/Define/ConfigQuery/InfrV2LevelByLevel");
InfrV2PopupMsgAll_1 = require("../../../Core/Define/ConfigQuery/InfrV2PopupMsgAll");
InfrV2RewardById_1 = require("../../../Core/Define/ConfigQuery/InfrV2RewardById");
InfrV2ScoreRewardAll_1 = require("../../../Core/Define/ConfigQuery/InfrV2ScoreRewardAll");
InfrV2ScoreRewardById_1 = require("../../../Core/Define/ConfigQuery/InfrV2ScoreRewardById");
InfrV2TreeBuildAll_1 = require("../../../Core/Define/ConfigQuery/InfrV2TreeBuildAll");
InfrV2TreeBuildByAreaId_1 = require("../../../Core/Define/ConfigQuery/InfrV2TreeBuildByAreaId");
InfrV2TreeBuildById_1 = require("../../../Core/Define/ConfigQuery/InfrV2TreeBuildById");
InfrV2TreeBuildByMarkId_1 = require("../../../Core/Define/ConfigQuery/InfrV2TreeBuildByMarkId");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class VillageInfrConfig extends ConfigBase_1.ConfigBase
{

    constructor()
    {

        super(...arguments);
        this.v9C = new Set;
        this.rWC = new Map
    }
    OnInit()
    {

        return this.v9C.clear();
        this.rWC.clear();
        this.GetInfrTreeBuildAll().forEach(e =>
        {

            this.v9C.add(e.AreaId);
            this.rWC.set(e.Requirement.keys().next().value, e.Id)
        }), !0
    }
    OnClear()
    {

        return this.v9C.clear();
        this.rWC.clear(), !0
    }
    GetInfrActivityTaskConfig(e)
    {

        return InfrV2RewardById_1.configInfrV2RewardById.GetConfig(e)
    }
    GetInfrTreeBuildAll()
    {

        return InfrV2TreeBuildAll_1.configInfrV2TreeBuildAll.GetConfigList() ?? []
    }
    GetInfrTreeBuild(e)
    {

        return InfrV2TreeBuildById_1.configInfrV2TreeBuildById.GetConfig(e)
    }
    GetInfrLevel(e)
    {

        return InfrV2LevelByLevel_1.configInfrV2LevelByLevel.GetConfig(e)
    }
    GetInfrLevelAll()
    {

        return InfrV2LevelAll_1.configInfrV2LevelAll.GetConfigList() ?? []
    }
    GetInfrMaxLevel()
    {

        return this.GetInfrLevelAll().reduce((e, r) => Math.max(e, r.Level), 0)
    }
    GetScoreReward()
    {

        return InfrV2ScoreRewardAll_1.configInfrV2ScoreRewardAll.GetConfigList() ?? []
    }
    GetScoreRewardById(e)
    {

        return InfrV2ScoreRewardById_1.configInfrV2ScoreRewardById.GetConfig(e)
    }
    GetTreeConfigByMarkId(e)
    {

        return InfrV2TreeBuildByMarkId_1.configInfrV2TreeBuildByMarkId.GetConfig(e)
    }
    GetTreeConfigByAreaId(e)
    {

        if (this.v9C.has(e)) return InfrV2TreeBuildByAreaId_1.configInfrV2TreeBuildByAreaId.GetConfig(e)
    }
    GetPopupMsgAll()
    {

        return InfrV2PopupMsgAll_1.configInfrV2PopupMsgAll.GetConfigList() ?? []
    }
    GetTreeIdByItemId(e)
    {

        return this.rWC.get(e)
    }
    GetMainHelpId()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("VillageInfrMainHelpId") ?? 0
    }
}
exports.VillageInfrConfig = VillageInfrConfig;
//# sourceMappingURL=VillageInfrConfig.js.map
