"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipConfig = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    RhythmActivityByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/RhythmActivityByActivityId"),
    RhythmBgById_1 = require("../../../../../Core/Define/ConfigQuery/RhythmBgById"),
    RhythmEffectById_1 = require("../../../../../Core/Define/ConfigQuery/RhythmEffectById"),
    RhythmRoleAll_1 = require("../../../../../Core/Define/ConfigQuery/RhythmRoleAll"),
    RhythmRoleById_1 = require("../../../../../Core/Define/ConfigQuery/RhythmRoleById"),
    RhythmShipActionAll_1 = require("../../../../../Core/Define/ConfigQuery/RhythmShipActionAll"),
    RhythmShipActionById_1 = require("../../../../../Core/Define/ConfigQuery/RhythmShipActionById"),
    RhythmShipLevelById_1 = require("../../../../../Core/Define/ConfigQuery/RhythmShipLevelById"),
    RhythmShipLevelByPlanet_1 = require("../../../../../Core/Define/ConfigQuery/RhythmShipLevelByPlanet"),
    RhythmShipPlanetById_1 = require("../../../../../Core/Define/ConfigQuery/RhythmShipPlanetById"),
    RhythmShipPlanetByType_1 = require("../../../../../Core/Define/ConfigQuery/RhythmShipPlanetByType"),
    RhythmSubLevelById_1 = require("../../../../../Core/Define/ConfigQuery/RhythmSubLevelById"),
    RhythmSubLevelByLevelId_1 = require("../../../../../Core/Define/ConfigQuery/RhythmSubLevelByLevelId"),
    RhythmTaskByActivityIdAndTaskTab_1 = require(
        "../../../../../Core/Define/ConfigQuery/RhythmTaskByActivityIdAndTaskTab"),
    RhythmTaskByActivityIdAndTaskType_1 = require(
        "../../../../../Core/Define/ConfigQuery/RhythmTaskByActivityIdAndTaskType"),
    RhythmTaskById_1 = require("../../../../../Core/Define/ConfigQuery/RhythmTaskById"),
    RhythmTaskTabById_1 = require("../../../../../Core/Define/ConfigQuery/RhythmTaskTabById"),
    ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class RhythmShipConfig extends ConfigBase_1.ConfigBase {
    GetRhythmShipPlanetById(e) {
        return RhythmShipPlanetById_1.configRhythmShipPlanetById.GetConfig(e)
    }
    GetRhythmShipPlanetIdListByType(e, h) {
        var t = [];
        for (const y of RhythmShipPlanetByType_1.configRhythmShipPlanetByType.GetConfigList(e) ?? []) 2 !== e &&
            y.ActivityId !== h || t.push(y.Id);
        return t
    }
    GetRhythmShipLevelById(e) {
        return RhythmShipLevelById_1.configRhythmShipLevelById.GetConfig(e)
    }
    GetRhythmShipSubLevelById(e) {
        return RhythmSubLevelById_1.configRhythmSubLevelById.GetConfig(e)
    }
    GetRhythmShipSubLevelByLevelId(e) {
        return RhythmSubLevelByLevelId_1.configRhythmSubLevelByLevelId.GetConfigList(e)
    }
    GetRhythmShipSubLevelIdByLevelId(e) {
        var h = [];
        for (const t of RhythmSubLevelByLevelId_1.configRhythmSubLevelByLevelId.GetConfigList(e) ?? []) h.push(t
            .Id);
        return h
    }
    GetRhythmShipLevelIdListByPlanet(e) {
        var h = [];
        for (const t of RhythmShipLevelByPlanet_1.configRhythmShipLevelByPlanet.GetConfigList(e) ?? []) h.push(t
            .Id);
        return h
    }
    GetRhythmRoleById(e) {
        return RhythmRoleById_1.configRhythmRoleById.GetConfig(e)
    }
    GetRhythmRoleEffectById(e) {
        var h = RhythmEffectById_1.configRhythmEffectById.GetConfig(e);
        if (h) return h;
        Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 58, "RhythmEffect not found", ["id", e])
    }
    GetRhythmRoleAll() {
        var e = [];
        for (const h of RhythmRoleAll_1.configRhythmRoleAll.GetConfigList() ?? []) e.push(h.Id);
        return e
    }
    GetRhythmShipTaskById(e) {
        return RhythmTaskById_1.configRhythmTaskById.GetConfig(e)
    }
    GetRhythmShipTaskIdByTypeAndActivityId(e, h) {
        var t = [];
        for (const y of RhythmTaskByActivityIdAndTaskType_1.configRhythmTaskByActivityIdAndTaskType
                .GetConfigList(h, e) ?? []) t.push(y.Id);
        return t
    }
    GetRhythmShipTaskTabById(e) {
        return RhythmTaskTabById_1.configRhythmTaskTabById.GetConfig(e)
    }
    GetRhythmShipTaskTabByTabIdAndActivityId(e, h) {
        var t = [];
        for (const y of RhythmTaskByActivityIdAndTaskTab_1.configRhythmTaskByActivityIdAndTaskTab.GetConfigList(
                h, e) ?? []) t.push(y.Id);
        return t
    }
    GetRhythmShipBgById(e) {
        return RhythmBgById_1.configRhythmBgById.GetConfig(e)
    }
    GetRhythmShipActionAll() {
        var e = [];
        for (const h of RhythmShipActionAll_1.configRhythmShipActionAll.GetConfigList() ?? []) e.push(h.Id);
        return e
    }
    GetRhythmShipActionById(e) {
        return RhythmShipActionById_1.configRhythmShipActionById.GetConfig(e)
    }
    GetRhythmShipActivity(e) {
        return RhythmActivityByActivityId_1.configRhythmActivityByActivityId.GetConfig(e)
    }
}
exports.RhythmShipConfig = RhythmShipConfig;
//# sourceMappingURL=RhythmShipConfig.js.map
