"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsConfig = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    DangoBroadcastById_1 = require("../../../Core/Define/ConfigQuery/DangoBroadcastById"),
    DangoByType_1 = require("../../../Core/Define/ConfigQuery/DangoByType"),
    RacingBetConversionRateById_1 = require("../../../Core/Define/ConfigQuery/RacingBetConversionRateById"),
    RacingBetConversionRateBySeasonId_1 = require("../../../Core/Define/ConfigQuery/RacingBetConversionRateBySeasonId"),
    RacingBetMapPointById_1 = require("../../../Core/Define/ConfigQuery/RacingBetMapPointById"),
    RacingBetMapPointBySeasonId_1 = require("../../../Core/Define/ConfigQuery/RacingBetMapPointBySeasonId"),
    RacingBetRankOpenTimeById_1 = require("../../../Core/Define/ConfigQuery/RacingBetRankOpenTimeById"),
    RacingBetsBulletScreenById_1 = require("../../../Core/Define/ConfigQuery/RacingBetsBulletScreenById"),
    RacingBetsBulletScreenBySeasonId_1 = require("../../../Core/Define/ConfigQuery/RacingBetsBulletScreenBySeasonId"),
    RacingBetsGroupMatchById_1 = require("../../../Core/Define/ConfigQuery/RacingBetsGroupMatchById"),
    RacingBetsLegMatchesById_1 = require("../../../Core/Define/ConfigQuery/RacingBetsLegMatchesById"),
    RacingBetsMatchById_1 = require("../../../Core/Define/ConfigQuery/RacingBetsMatchById"),
    RacingBetsMatchBySeasonId_1 = require("../../../Core/Define/ConfigQuery/RacingBetsMatchBySeasonId"),
    RacingBetsOrganById_1 = require("../../../Core/Define/ConfigQuery/RacingBetsOrganById"),
    RacingBetsRewardById_1 = require("../../../Core/Define/ConfigQuery/RacingBetsRewardById"),
    RacingBetsRewardBySeasonId_1 = require("../../../Core/Define/ConfigQuery/RacingBetsRewardBySeasonId"),
    RacingBetsRuleTextPoolBySeasonId_1 = require("../../../Core/Define/ConfigQuery/RacingBetsRuleTextPoolBySeasonId"),
    RacingBetsSeasonById_1 = require("../../../Core/Define/ConfigQuery/RacingBetsSeasonById"),
    RacingBettingGearBySeasonId_1 = require("../../../Core/Define/ConfigQuery/RacingBettingGearBySeasonId"),
    ConfigBase_1 = require("../../../Core/Framework/ConfigBase"),
    ConfigManager_1 = require("../../Manager/ConfigManager");
class RacingBetsConfig extends ConfigBase_1.ConfigBase {
    constructor() {
        super(...arguments), this.kDC = new Map, this.qDC = 0
    }
    GetRacingBetsSeasonConfig(e) {
        var n = RacingBetsSeasonById_1.configRacingBetsSeasonById.GetConfig(e);
        if (void 0 !== n) return n;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "RacingBetsSeason表无效id", ["SeasonId", e])
    }
    GetRacingBetsGroupMatch(e) {
        var n = RacingBetsGroupMatchById_1.configRacingBetsGroupMatchById.GetConfig(e);
        if (void 0 !== n) return n;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "RacingBetsGroupMatch表无效MatchId", [
            "MatchId", e
        ])
    }
    GetRacingBetsLegMatches(e) {
        var n = RacingBetsLegMatchesById_1.configRacingBetsLegMatchesById.GetConfig(e);
        if (void 0 !== n) return n;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "RacingBetsLegMatches表无效Id", ["id", e])
    }
    GetRacingBetsRewardList(e) {
        var n = RacingBetsRewardBySeasonId_1.configRacingBetsRewardBySeasonId.GetConfigList(e);
        if (void 0 !== n) return n;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "RacingBetsReward表无效seasonId", ["seasonId",
            e
        ])
    }
    GetRacingBetsReward(e) {
        var n = RacingBetsRewardById_1.configRacingBetsRewardById.GetConfig(e);
        if (void 0 !== n) return n;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "RacingBetsReward表无效id", ["id", e])
    }
    GetRacingBetsBulletScreen(e) {
        var n = RacingBetsBulletScreenById_1.configRacingBetsBulletScreenById.GetConfig(e);
        if (void 0 !== n) return n;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "RacingBetsBulletScreen表无效bulletScreenId", [
            "bulletScreenId", e
        ])
    }
    GetRacingBetsBulletScreenList(e) {
        var n = RacingBetsBulletScreenBySeasonId_1.configRacingBetsBulletScreenBySeasonId.GetConfigList(e);
        if (void 0 !== n) return n;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "RacingBetsBulletScreen表无效seasonId", [
            "seasonId", e
        ])
    }
    GetRacingBettingGearList(e) {
        var n = RacingBettingGearBySeasonId_1.configRacingBettingGearBySeasonId.GetConfigList(e);
        if (void 0 !== n) return n;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "RacingBettingGear表无效seasonId", ["seasonId",
            e
        ])
    }
    GetRacingBetConversionRateList(e) {
        var n = RacingBetConversionRateBySeasonId_1.configRacingBetConversionRateBySeasonId.GetConfigList(e);
        if (void 0 !== n) return n;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "RacingBetConversionRate表无效seasonId", [
            "seasonId", e
        ])
    }
    GetRacingBetMapPointConfig(e) {
        var n = RacingBetMapPointById_1.configRacingBetMapPointById.GetConfig(e);
        if (void 0 !== n) return n;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "RacingBetMapPoint表无效pointId", ["pointId",
            e])
    }
    GetRacingBetMapPointList(e) {
        var n = RacingBetMapPointBySeasonId_1.configRacingBetMapPointBySeasonId.GetConfigList(e);
        if (void 0 !== n) return n;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "RacingBetMapPoint表无效seasonId", ["seasonId",
            e
        ])
    }
    GetRacingBetRankOpenTime(e) {
        var n = RacingBetRankOpenTimeById_1.configRacingBetRankOpenTimeById.GetConfig(e);
        if (void 0 !== n) return n;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "RacingBetRankOpenTime表无效legMatchId", [
            "legMatchId", e
        ])
    }
    GetRacingBetsDangoBroadcast(e) {
        var n = DangoBroadcastById_1.configDangoBroadcastById.GetConfig(e);
        if (void 0 !== n) return n;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "DangoBroadcast表无效dangoId", ["dangoId", e])
    }
    GetRacingBetConversionRate(e) {
        var n = RacingBetConversionRateById_1.configRacingBetConversionRateById.GetConfig(e);
        return void 0 === n ? (Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78,
            "RacingBetConversionRate表无效rank", ["rank", e]), 0) : n.ConversionRate
    }
    GetPointIdBySortId(e, n) {
        if (!this.kDC.has(e)) {
            var a = this.GetRacingBetMapPointList(e);
            if (!a) return;
            var i = new Map;
            for (const t of a) i.set(t.SortId, t.Id);
            this.kDC.set(e, i)
        }
        a = this.kDC.get(e);
        if (a) {
            a = a.get(n);
            if (a) return a;
            Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78,
                "GetPointIdBySortId pointId is undefined", ["seasonId", e], ["sortId", n])
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78,
            "GetPointIdBySortId seasonCache is undefined", ["seasonId", e], ["sortId", n])
    }
    GetPointTotal(e) {
        if (0 === this.qDC) {
            e = this.GetRacingBetMapPointList(e);
            if (!e) return 0;
            this.qDC = e.length
        }
        return this.qDC
    }
    GetRandomRuleTextPool(e) {
        e = RacingBetsRuleTextPoolBySeasonId_1.configRacingBetsRuleTextPoolBySeasonId.GetConfigList(e);
        if (e) return e
    }
    GetRandomRuleText(e) {
        e = RacingBetsRuleTextPoolBySeasonId_1.configRacingBetsRuleTextPoolBySeasonId.GetConfigList(e);
        return e ? e[Math.floor(Math.random() * e.length)].RuleText : ""
    }
    GetRuleRate() {
        return CommonParamById_1.configCommonParamById.GetFloatConfig("RacingBetsBroadcastRuleRate")
    }
    GetMatchTableConfigBySeasonId(e) {
        return RacingBetsMatchBySeasonId_1.configRacingBetsMatchBySeasonId.GetConfigList(e)
    }
    GetMatchTableConfigById(e) {
        return RacingBetsMatchById_1.configRacingBetsMatchById.GetConfig(e)
    }
    GetLegMatchOrganMap(e, n) {
        n = this.GetRacingBetsLegMatches(n);
        if (n) {
            var n = n.OrganList,
                a = new Map;
            for (const r of n) {
                var [i, t] = r.split(":")
                    .map(Number), o = ConfigManager_1.ConfigManager.RacingBetsConfig?.GetPointTotal(e), i = this
                    .GetPointIdBySortId(e, ((i - 1) % o + o) % o + 1);
                i && a.set(i, t)
            }
            return a
        }
    }
    GetOrganConfig(e) {
        var n = RacingBetsOrganById_1.configRacingBetsOrganById.GetConfig(e);
        if (n) return n;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "RacingBetsOrgan表无效organId", ["organId", e])
    }
    GetDangoIdByType(e) {
        e = DangoByType_1.configDangoByType.GetConfigList(e);
        return e ? e.map(e => e.Id) : []
    }
}
exports.RacingBetsConfig = RacingBetsConfig;
//# sourceMappingURL=RacingBetsConfig.js.map
