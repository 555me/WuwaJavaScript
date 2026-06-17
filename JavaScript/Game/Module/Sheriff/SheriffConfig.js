"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffConfig = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    SheriffAnomalyByCriminalId_1 = require("../../../Core/Define/ConfigQuery/SheriffAnomalyByCriminalId"),
    SheriffAnomalyById_1 = require("../../../Core/Define/ConfigQuery/SheriffAnomalyById"),
    SheriffAnomalyByMarkId_1 = require("../../../Core/Define/ConfigQuery/SheriffAnomalyByMarkId"),
    SheriffAnomalyByQuestionId_1 = require("../../../Core/Define/ConfigQuery/SheriffAnomalyByQuestionId"),
    SheriffClueAll_1 = require("../../../Core/Define/ConfigQuery/SheriffClueAll"),
    SheriffClueById_1 = require("../../../Core/Define/ConfigQuery/SheriffClueById"),
    SheriffCriminalById_1 = require("../../../Core/Define/ConfigQuery/SheriffCriminalById"),
    SheriffCriminalByIdentityId_1 = require("../../../Core/Define/ConfigQuery/SheriffCriminalByIdentityId"),
    SheriffEndingById_1 = require("../../../Core/Define/ConfigQuery/SheriffEndingById"),
    SheriffIdentityById_1 = require("../../../Core/Define/ConfigQuery/SheriffIdentityById"),
    SheriffMapById_1 = require("../../../Core/Define/ConfigQuery/SheriffMapById"),
    SheriffProgressById_1 = require("../../../Core/Define/ConfigQuery/SheriffProgressById"),
    SheriffProgressBySheriffAnomalyId_1 = require("../../../Core/Define/ConfigQuery/SheriffProgressBySheriffAnomalyId"),
    SheriffQuestByMarkId_1 = require("../../../Core/Define/ConfigQuery/SheriffQuestByMarkId"),
    SheriffQuestByQuestId_1 = require("../../../Core/Define/ConfigQuery/SheriffQuestByQuestId"),
    SheriffQuestByZoneId_1 = require("../../../Core/Define/ConfigQuery/SheriffQuestByZoneId"),
    SheriffQuestionCsvById_1 = require("../../../Core/Define/ConfigQuery/SheriffQuestionCsvById"),
    SheriffQuestionMainCsvById_1 = require("../../../Core/Define/ConfigQuery/SheriffQuestionMainCsvById"),
    SheriffZoneAll_1 = require("../../../Core/Define/ConfigQuery/SheriffZoneAll"),
    SheriffZoneById_1 = require("../../../Core/Define/ConfigQuery/SheriffZoneById"),
    ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class SheriffConfig extends ConfigBase_1.ConfigBase {
    GetAnomalyConfigById(e) {
        var r = SheriffAnomalyById_1.configSheriffAnomalyById.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 77, "SheriffAnomaly数据无效", ["Id", e]), r
    }
    GetClueConfigById(e) {
        var r = SheriffClueById_1.configSheriffClueById.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 77, "SheriffClue数据无效", ["Id", e]), r
    }
    GetAnomalyConfigByQuestionId(e) {
        var r = SheriffAnomalyByQuestionId_1.configSheriffAnomalyByQuestionId.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 77, "SheriffAnomaly数据无效", [
            "QuestionId", e
        ]), r
    }
    GetAllClueConfig() {
        var e = SheriffClueAll_1.configSheriffClueAll.GetConfigList();
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 77, "SheriffClue数据无效"), e ?? []
    }
    GetCriminalConfigById(e) {
        var r = SheriffCriminalById_1.configSheriffCriminalById.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 77, "SheriffCriminal数据无效", ["Id", e]),
            r
    }
    GetCriminalConfigByIdentityId(e) {
        var r = SheriffCriminalByIdentityId_1.configSheriffCriminalByIdentityId.GetConfigList(e)
            ?.[0];
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 77, "SheriffCriminal数据无效", [
            "IdentityId", e
        ]), r
    }
    GetEndingConfigById(e) {
        var r = SheriffEndingById_1.configSheriffEndingById.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 77, "SheriffEnding数据无效", ["Id", e]), r
    }
    GetIdentityConfigById(e) {
        var r = SheriffIdentityById_1.configSheriffIdentityById.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 77, "SheriffIdentity数据无效", ["Id", e]),
            r
    }
    GetProgressConfigById(e) {
        var r = SheriffProgressById_1.configSheriffProgressById.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 77, "SheriffProgress数据无效", ["Id", e]),
            r
    }
    GetZoneConfigById(e) {
        var r = SheriffZoneById_1.configSheriffZoneById.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 77, "SheriffZone数据无效", ["Id", e]), r
    }
    GetZoneConfigAll() {
        var e = SheriffZoneAll_1.configSheriffZoneAll.GetConfigList();
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 77, "SheriffZone数据无效"), e ?? []
    }
    GetQuestionMainById(e) {
        var r = SheriffQuestionMainCsvById_1.configSheriffQuestionMainCsvById.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 77, "SheriffQuestionMain数据无效", ["id",
            e]), r
    }
    GetQuestionById(e) {
        var r = SheriffQuestionCsvById_1.configSheriffQuestionCsvById.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 77, "SheriffQuestion数据无效", ["id", e]),
            r
    }
    GetMapConfigById(e) {
        var r = SheriffMapById_1.configSheriffMapById.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 87, "SheriffMap数据无效", ["Id", e]), r
    }
    GetAnomalyConfigByMarkId(e) {
        e = SheriffAnomalyByMarkId_1.configSheriffAnomalyByMarkId.GetConfig(e);
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 87, "SheriffAnomaly数据无效"), e
    }
    GetQuestConfigByMarkId(e) {
        e = SheriffQuestByMarkId_1.configSheriffQuestByMarkId.GetConfig(e);
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 87, "SheriffQuest数据无效"), e
    }
    GetQuestConfigByQuestId(e) {
        e = SheriffQuestByQuestId_1.configSheriffQuestByQuestId.GetConfig(e);
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 87, "SheriffQuest数据无效"), e
    }
    GetQuestConfigByZoneId(e) {
        var r = SheriffQuestByZoneId_1.configSheriffQuestByZoneId.GetConfigList(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 87, "SheriffQuest数据无效", ["ZoneId", e]),
            r
    }
    GetAnomalyConfigByCriminalId(e) {
        e = SheriffAnomalyByCriminalId_1.configSheriffAnomalyByCriminalId.GetConfig(e);
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 87, "SheriffAnomaly数据无效"), e
    }
    GetProgressConfigListByAnomalyId(e) {
        var r = SheriffProgressBySheriffAnomalyId_1.configSheriffProgressBySheriffAnomalyId.GetConfigList(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 87, "SheriffProgress数据无效", ["Id", e]),
            r ?? []
    }
}
exports.SheriffConfig = SheriffConfig;
//# sourceMappingURL=SheriffConfig.js.map
