"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerConfig = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    GuessJokerAiConfigAll_1 = require("../../../../Core/Define/ConfigQuery/GuessJokerAiConfigAll"),
    GuessJokerAiConfigById_1 = require("../../../../Core/Define/ConfigQuery/GuessJokerAiConfigById"),
    GuessJokerAiConfigByNpcId_1 = require("../../../../Core/Define/ConfigQuery/GuessJokerAiConfigByNpcId"),
    GuessJokerAIPlotConfigAll_1 = require("../../../../Core/Define/ConfigQuery/GuessJokerAIPlotConfigAll"),
    GuessJokerLevelAll_1 = require("../../../../Core/Define/ConfigQuery/GuessJokerLevelAll"),
    GuessJokerLevelById_1 = require("../../../../Core/Define/ConfigQuery/GuessJokerLevelById"),
    GuessJokerParamByKey_1 = require("../../../../Core/Define/ConfigQuery/GuessJokerParamByKey"),
    GuessJokerPlotConfigById_1 = require("../../../../Core/Define/ConfigQuery/GuessJokerPlotConfigById"),
    JokerDeckById_1 = require("../../../../Core/Define/ConfigQuery/JokerDeckById"),
    JokerSkillById_1 = require("../../../../Core/Define/ConfigQuery/JokerSkillById"),
    ConfigBase_1 = require("../../../../Core/Framework/ConfigBase"),
    ModelManager_1 = require("../../../Manager/ModelManager");
class GuessJokerConfig extends ConfigBase_1.ConfigBase {
    constructor() {
        super(...arguments), this.dVg = []
    }
    GetJokerLevelById(e) {
        var r = GuessJokerLevelById_1.configGuessJokerLevelById.GetConfig(e);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJokerLevel表无效id", ["id", e])
    }
    GetJokerLevelList() {
        var e = GuessJokerLevelAll_1.configGuessJokerLevelAll.GetConfigList();
        return void 0 === e ? [] : e
    }
    GetNpcAndChairMatchInfo() {
        if (!(0 < this.dVg.length)) {
            var e = [],
                r = GuessJokerAiConfigAll_1.configGuessJokerAiConfigAll.GetConfigList();
            if (void 0 === r) return [];
            for (const o of r) e.push({
                NpcId: o.NpcId,
                ChairId: o.ChairId
            });
            this.dVg = e
        }
        return this.dVg
    }
    GetJokerDeck(e) {
        var r = JokerDeckById_1.configJokerDeckById.GetConfig(e);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "JokerDeck表无效id", ["id", e])
    }
    GetJokerLevelByNpcId(e) {
        var r = GuessJokerLevelAll_1.configGuessJokerLevelAll.GetConfigList();
        if (void 0 !== r)
            for (const i of r) {
                var o = i.AiRole;
                if (this.GetJokerAiConfigByRoleId(o)
                    ?.NpcId === e) return i
            }
    }
    GetJokerSkill(e) {
        var r = JokerSkillById_1.configJokerSkillById.GetConfig(e);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "JokerSkill表无效id", ["id", e])
    }
    GetJokerAiConfigByRoleId(e) {
        var r = GuessJokerAiConfigById_1.configGuessJokerAiConfigById.GetConfig(e);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJokerAiConfig表无效roleId", [
            "roleId", e
        ])
    }
    GetJokerAiConfigByEntityId(e) {
        var r = GuessJokerAiConfigByNpcId_1.configGuessJokerAiConfigByNpcId.GetConfig(e);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJokerAiConfig表无效entityId", [
            "entityId", e
        ])
    }
    GetJokerAiPlotConfig(e, r, o = 0) {
        var i = 1 === e ? ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetRoleId() : 0,
            e = GuessJokerAIPlotConfigAll_1.configGuessJokerAIPlotConfigAll.GetConfigList();
        if (void 0 !== e)
            for (const s of e)
                if (s.RoleId === i && s.State === r && s.ExtraParam === o) return s
    }
    GetJokerPlotConfig(e) {
        var r = GuessJokerPlotConfigById_1.configGuessJokerPlotConfigById.GetConfig(e);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJokerPlotConfig表无效id", ["id", e])
    }
    GetJokerParam(e) {
        var r = GuessJokerParamByKey_1.configGuessJokerParamByKey.GetConfig(e);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJokerParam表无效key", ["key", e])
    }
}
exports.GuessJokerConfig = GuessJokerConfig;
//# sourceMappingURL=GuessJokerConfig.js.map
