"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MowingRiskConfigContext = void 0;
const RiskHarvestArtifactById_1 = require("../../../../../../Core/Define/ConfigQuery/RiskHarvestArtifactById");
RiskHarvestBuffGroupByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/RiskHarvestBuffGroupByActivityId");
RiskHarvestBuffGroupById_1 = require("../../../../../../Core/Define/ConfigQuery/RiskHarvestBuffGroupById");
RiskHarvestInstAll_1 = require("../../../../../../Core/Define/ConfigQuery/RiskHarvestInstAll");
RiskHarvestInstByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/RiskHarvestInstByActivityId");
RiskHarvestInstById_1 = require("../../../../../../Core/Define/ConfigQuery/RiskHarvestInstById");
RiskHarvestInstByInstanceID_1 = require("../../../../../../Core/Define/ConfigQuery/RiskHarvestInstByInstanceID");
RiskHarvestScoreRewardByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/RiskHarvestScoreRewardByActivityId");
LocalStorage_1 = require("../../../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
type2QualityData = new Map([[1,
{

    HexColor: "3E9DFFFF",
    CfgQualityInfoId: 3,
    BackgroundResource: "T_MowingQualityBlue"
}], [2,
{

    HexColor: "7645A3FF",
    CfgQualityInfoId: 4,
    BackgroundResource: "T_MowingQualityPurple"
}], [3,
{

    HexColor: "FFBD47FF",
    CfgQualityInfoId: 5,
    BackgroundResource: "T_MowingQualityGold"
}]]);
class MowingRiskConfigContext
{

    Dispose()
    {}
    GetBuffHexColorById(e)
    {

        e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        return void 0 === e ? "FFFFFFFF" : type2QualityData.get(e.BuffType)?.HexColor ?? "FFFFFFFF"
    }
    GetBuffNameTextIdById(e)
    {

        e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        return void 0 === e ? "" : e.BuffName
    }
    GetBuffDescriptionTextIdById(e)
    {

        e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        return void 0 === e ? "" : e.BuffDesc
    }
    GetBuffDescriptionArgsById(e)
    {

        e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        return void 0 === e ? [] : e.BuffFactors
    }
    GetBuffIconPathById(e)
    {

        e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        return void 0 === e ? "" : e.BuffIcon
    }
    GetBuffQualityInfoById(e)
    {

        e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        if (void 0 !== e)
        {

            e = type2QualityData.get(e.BuffType);
            if (void 0 !== e) return ConfigManager_1.ConfigManager.CommonConfig?.GetItemQualityById(e.CfgQualityInfoId)
        }
    }
    GetBuffQualityPathById(e)
    {

        return this.GetBuffQualityInfoById(e)?.MediumItemGridQualitySpritePath ?? ""
    }
    GetNewBuffNameHexColorById(e)
    {

        return this.GetBuffQualityInfoById(e)?.TextColor ?? "FFFFFFFF"
    }
    GetNewBuffQualityTexPathById(e)
    {

        return this.GetBuffQualityInfoById(e)?.AcquireNewItemQualityTexPath ?? ""
    }
    IsNewBuffGoldenById(e)
    {

        return 5 === this.GetBuffQualityInfoById(e)?.Id
    }
    GetBuffIntroduceBackgroundPath(e)
    {

        var e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        return void 0 === e || void 0 === (e = type2QualityData.get(e.BuffType)) ? "" : (e = e.BackgroundResource, ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e))
    }
    GetBuffMaxCountByArtifactId(e)
    {

        return RiskHarvestArtifactById_1.configRiskHarvestArtifactById.GetConfig(e)?.BasicBuffGroup.at(-1) ?? 0
    }
    GetProgressLevel(e, r)
    {

        e = this.GetArtifactConfig(e);
        if (e)
        {

            var t = e.BasicBuffGroup;
            if (t[t.length - 1] <= r) return t.length;
            for (let e = 0; e < t.length; e++)
                if (r < t[e]) return e
        }
        return 0
    }
    GetProgressOverallPercentage(e, r)
    {

        var t = this.GetArtifactConfig(e);
        return t ? (t = t.BasicBuffGroup)[t.length - 1] <= r ? 1 : (r - (r = 0 < (e = this.GetProgressLevel(e, r)) ? t[e - 1] : 0)) / (t[e] - r) : 0
    }
    GetProgressPartialPercentage(e, r)
    {

        var t;
        i = this.GetArtifactConfig(e);
        return i ? (t = i.BasicBuffGroup)[t.length - 1] <= r ? 1 : (t = this.GetProgressLevel(e, r), (this.GetProgressOverallPercentage(e, r) + t) / i.BuffGroup.length) : 0
    }
    GetArtifactConfig(e)
    {

        return RiskHarvestArtifactById_1.configRiskHarvestArtifactById.GetConfig(e)
    }
    GetBuffThresholdByArtifactIdAndIndex(e, r)
    {

        return this.GetArtifactConfig(e).BasicBuffGroup[r]
    }
    GetBuffIdByArtifactIdAndIndex(e, r)
    {

        return this.GetArtifactConfig(e).BuffGroup[r]
    }
    GetBuffConfigById(e)
    {

        return RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e)
    }
    GetBuffTypeById(e)
    {

        e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        if (void 0 !== e) return e.BuffType
    }
    GetIdByInstanceId(e)
    {

        e = RiskHarvestInstByInstanceID_1.configRiskHarvestInstByInstanceID.GetConfig(e);
        if (void 0 !== e) return e.Id
    }
    GetInstanceRewardScoreById(e)
    {

        return RiskHarvestInstById_1.configRiskHarvestInstById.GetConfig(e)?.RewardScore ?? 0
    }
    GetScoreToUnlockById(e)
    {

        e = RiskHarvestInstById_1.configRiskHarvestInstById.GetConfig(e);
        return void 0 === e || 0 === e.UnlockInst ? 0 : e.UnlockScore
    }
    IsSuperBuffByBuffId(e)
    {

        return 3 === this.GetBuffTypeById(e)
    }
    IsSuperBuffAvailable(e, r, t)
    {

        if (this.IsSuperBuffByBuffId(r))
        {

            var e = this.GetArtifactConfig(e);
            i = e.BasicBuffGroup;
            s = e.BuffGroup;
            for (let e = 0; e < i.length; e++)
                if (s[e] === r && t >= i[e]) return !0
        }
        return !1
    }
    get IsInstanceNewCache()
    {

        var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MowingRiskIsInstanceNew);
        if (void 0 !== e) return e;
        var r = new Map;
        e = RiskHarvestInstAll_1.configRiskHarvestInstAll.GetConfigList();
        if (void 0 !== e)
        {

            for (const t of e) r.set(t.Id, !0);
            LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MowingRiskIsInstanceNew, r)
        }
        return r
    }
    set IsInstanceNewCache(e)
    {

        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MowingRiskIsInstanceNew, e)
    }
    GetRiskHarvestInstByActivityId(e)
    {

        return RiskHarvestInstByActivityId_1.configRiskHarvestInstByActivityId.GetConfigList(e) ?? []
    }
    GetRiskHarvestScoreRewardByActivityId(e)
    {

        return RiskHarvestScoreRewardByActivityId_1.configRiskHarvestScoreRewardByActivityId.GetConfigList(e) ?? []
    }
    GetBuffConfigListByActivityId(e)
    {

        return RiskHarvestBuffGroupByActivityId_1.configRiskHarvestBuffGroupByActivityId.GetConfigList(e) ?? []
    }
}
exports.MowingRiskConfigContext = MowingRiskConfigContext;
//# sourceMappingURL=MowingRiskConfigContext.js.map
