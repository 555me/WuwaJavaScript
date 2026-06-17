"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MowingRiskConfigContext = void 0;
const RiskHarvestArtifactById_1 = require("../../../../../../Core/Define/ConfigQuery/RiskHarvestArtifactById"),
    RiskHarvestBuffGroupByActivityId_1 = require(
        "../../../../../../Core/Define/ConfigQuery/RiskHarvestBuffGroupByActivityId"),
    RiskHarvestBuffGroupById_1 = require("../../../../../../Core/Define/ConfigQuery/RiskHarvestBuffGroupById"),
    RiskHarvestInstAll_1 = require("../../../../../../Core/Define/ConfigQuery/RiskHarvestInstAll"),
    RiskHarvestInstByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/RiskHarvestInstByActivityId"),
    RiskHarvestInstById_1 = require("../../../../../../Core/Define/ConfigQuery/RiskHarvestInstById"),
    RiskHarvestInstByInstanceID_1 = require("../../../../../../Core/Define/ConfigQuery/RiskHarvestInstByInstanceID"),
    RiskHarvestScoreRewardByActivityId_1 = require(
        "../../../../../../Core/Define/ConfigQuery/RiskHarvestScoreRewardByActivityId"),
    LocalStorage_1 = require("../../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    type2QualityData = new Map([
        [1, {
            HexColor: "3E9DFFFF",
            CfgQualityInfoId: 3,
            BackgroundResource: "T_MowingQualityBlue"
        }],
        [2, {
            HexColor: "7645A3FF",
            CfgQualityInfoId: 4,
            BackgroundResource: "T_MowingQualityPurple"
        }],
        [3, {
            HexColor: "FFBD47FF",
            CfgQualityInfoId: 5,
            BackgroundResource: "T_MowingQualityGold"
        }]
    ]);
class MowingRiskConfigContext {
    Dispose() {}
    GetBuffHexColorById(e) {
        e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        return void 0 === e ? "FFFFFFFF" : type2QualityData.get(e.BuffType)
            ?.HexColor ?? "FFFFFFFF"
    }
    GetBuffNameTextIdById(e) {
        e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        return void 0 === e ? "" : e.BuffName
    }
    GetBuffDescriptionTextIdById(e) {
        e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        return void 0 === e ? "" : e.BuffDesc
    }
    GetBuffDescriptionArgsById(e) {
        e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        return void 0 === e ? [] : e.BuffFactors
    }
    GetBuffIconPathById(e) {
        e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        return void 0 === e ? "" : e.BuffIcon
    }
    GetBuffQualityInfoById(e) {
        e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        if (void 0 !== e) {
            e = type2QualityData.get(e.BuffType);
            if (void 0 !== e) return ConfigManager_1.ConfigManager.CommonConfig?.GetItemQualityById(e
                .CfgQualityInfoId)
        }
    }
    GetBuffQualityPathById(e) {
        return this.GetBuffQualityInfoById(e)
            ?.MediumItemGridQualitySpritePath ?? ""
    }
    GetNewBuffNameHexColorById(e) {
        return this.GetBuffQualityInfoById(e)
            ?.TextColor ?? "FFFFFFFF"
    }
    GetNewBuffQualityTexPathById(e) {
        return this.GetBuffQualityInfoById(e)
            ?.TextureAcquireBg ?? ""
    }
    GetNewBuffQualityFlowTexPathById(e) {
        return this.GetBuffQualityInfoById(e)
            ?.TextureAcquireFlow ?? ""
    }
    IsNewBuffGoldenById(e) {
        return 5 === this.GetBuffQualityInfoById(e)
            ?.Id
    }
    GetBuffIntroduceBackgroundPath(e) {
        var e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        return void 0 === e || void 0 === (e = type2QualityData.get(e.BuffType)) ? "" : (e = e.BackgroundResource,
            ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e))
    }
    GetBuffMaxCountByArtifactId(e) {
        return RiskHarvestArtifactById_1.configRiskHarvestArtifactById.GetConfig(e)
            ?.BasicBuffGroup.at(-1) ?? 0
    }
    GetProgressLevel(e, t) {
        e = this.GetArtifactConfig(e);
        if (e) {
            var r = e.BasicBuffGroup;
            if (r[r.length - 1] <= t) return r.length;
            for (let e = 0; e < r.length; e++)
                if (t < r[e]) return e
        }
        return 0
    }
    GetProgressOverallPercentage(e, t) {
        var r = this.GetArtifactConfig(e);
        return r ? (r = r.BasicBuffGroup)[r.length - 1] <= t ? 1 : (t - (t = 0 < (e = this.GetProgressLevel(e, t)) ?
            r[e - 1] : 0)) / (r[e] - t) : 0
    }
    GetProgressPartialPercentage(e, t) {
        var r, i = this.GetArtifactConfig(e);
        return i ? (r = i.BasicBuffGroup)[r.length - 1] <= t ? 1 : (r = this.GetProgressLevel(e, t), (this
            .GetProgressOverallPercentage(e, t) + r) / i.BuffGroup.length) : 0
    }
    GetArtifactConfig(e) {
        return RiskHarvestArtifactById_1.configRiskHarvestArtifactById.GetConfig(e)
    }
    GetBuffThresholdByArtifactIdAndIndex(e, t) {
        return this.GetArtifactConfig(e)
            .BasicBuffGroup[t]
    }
    GetBuffIdByArtifactIdAndIndex(e, t) {
        return this.GetArtifactConfig(e)
            .BuffGroup[t]
    }
    GetBuffConfigById(e) {
        return RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e)
    }
    GetBuffTypeById(e) {
        e = RiskHarvestBuffGroupById_1.configRiskHarvestBuffGroupById.GetConfig(e);
        if (void 0 !== e) return e.BuffType
    }
    GetIdByInstanceId(e) {
        e = RiskHarvestInstByInstanceID_1.configRiskHarvestInstByInstanceID.GetConfig(e);
        if (void 0 !== e) return e.Id
    }
    GetInstanceRewardScoreById(e) {
        return RiskHarvestInstById_1.configRiskHarvestInstById.GetConfig(e)
            ?.RewardScore ?? 0
    }
    GetScoreToUnlockById(e) {
        e = RiskHarvestInstById_1.configRiskHarvestInstById.GetConfig(e);
        return void 0 === e || 0 === e.UnlockInst ? 0 : e.UnlockScore
    }
    IsSuperBuffByBuffId(e) {
        return 3 === this.GetBuffTypeById(e)
    }
    IsSuperBuffAvailable(e, t, r) {
        if (this.IsSuperBuffByBuffId(t)) {
            var e = this.GetArtifactConfig(e),
                i = e.BasicBuffGroup,
                s = e.BuffGroup;
            for (let e = 0; e < i.length; e++)
                if (s[e] === t && r >= i[e]) return !0
        }
        return !1
    }
    get IsInstanceNewCache() {
        var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .MowingRiskIsInstanceNew);
        if (void 0 !== e) return e;
        var t = new Map,
            e = RiskHarvestInstAll_1.configRiskHarvestInstAll.GetConfigList();
        if (void 0 !== e) {
            for (const r of e) t.set(r.Id, !0);
            LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .MowingRiskIsInstanceNew, t)
        }
        return t
    }
    set IsInstanceNewCache(e) {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MowingRiskIsInstanceNew,
            e)
    }
    GetRiskHarvestInstByActivityId(e) {
        return RiskHarvestInstByActivityId_1.configRiskHarvestInstByActivityId.GetConfigList(e) ?? []
    }
    GetRiskHarvestScoreRewardByActivityId(e) {
        return RiskHarvestScoreRewardByActivityId_1.configRiskHarvestScoreRewardByActivityId.GetConfigList(e) ?? []
    }
    GetBuffConfigListByActivityId(e) {
        return RiskHarvestBuffGroupByActivityId_1.configRiskHarvestBuffGroupByActivityId.GetConfigList(e) ?? []
    }
}
exports.MowingRiskConfigContext = MowingRiskConfigContext;
//# sourceMappingURL=MowingRiskConfigContext.js.map
