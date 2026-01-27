"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerConfig = void 0;
const NewTowerBuffById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerBuffById"),
    NewTowerLevelByCycleId_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerLevelByCycleId"),
    NewTowerLevelById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerLevelById"),
    NewTowerParamByCycleId_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerParamByCycleId"),
    NewTowerRoleAll_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerRoleAll"),
    NewTowerRoleById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerRoleById"),
    NewTowerScoreRewardById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerScoreRewardById"),
    NewTowerScoreRewardByLevelId_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerScoreRewardByLevelId"),
    NewTowerTagById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerTagById"),
    NewTowerWaveById_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerWaveById"),
    NewTowerWaveByLevel_1 = require("../../../../../Core/Define/ConfigQuery/NewTowerWaveByLevel"),
    ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class WheelTowerConfig extends ConfigBase_1.ConfigBase {
    GetTowerConfig(e) {
        return NewTowerParamByCycleId_1.configNewTowerParamByCycleId.GetConfig(e)
    }
    GetLevelConfigById(e) {
        return NewTowerLevelById_1.configNewTowerLevelById.GetConfig(e)
    }
    GetLevelConfigListByCycleId(e) {
        return NewTowerLevelByCycleId_1.configNewTowerLevelByCycleId.GetConfigList(e)
    }
    GetWaveConfigById(e) {
        return NewTowerWaveById_1.configNewTowerWaveById.GetConfig(e)
    }
    GetWaveConfigListByLevelId(e) {
        return NewTowerWaveByLevel_1.configNewTowerWaveByLevel.GetConfigList(e)
    }
    GetBuffConfigById(e) {
        return NewTowerBuffById_1.configNewTowerBuffById.GetConfig(e)
    }
    GetRewardConfigById(e) {
        return NewTowerScoreRewardById_1.configNewTowerScoreRewardById.GetConfig(e)
    }
    GetRewardConfigListByLevelId(e) {
        return NewTowerScoreRewardByLevelId_1.configNewTowerScoreRewardByLevelId.GetConfigList(e)
    }
    GetRoleConfigList() {
        return NewTowerRoleAll_1.configNewTowerRoleAll.GetConfigList()
    }
    GetRoleConfigByRoleId(e) {
        return NewTowerRoleById_1.configNewTowerRoleById.GetConfig(e)
    }
    GetTagConfigByTagId(e) {
        return NewTowerTagById_1.configNewTowerTagById.GetConfig(e)
    }
}
exports.WheelTowerConfig = WheelTowerConfig;
//# sourceMappingURL=WheelTowerConfig.js.map