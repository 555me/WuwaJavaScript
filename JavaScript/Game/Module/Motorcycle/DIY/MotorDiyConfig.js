"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorDiyConfig = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    MotorComponentGroupById_1 = require("../../../../Core/Define/ConfigQuery/MotorComponentGroupById"),
    MotorLoadProjectAll_1 = require("../../../../Core/Define/ConfigQuery/MotorLoadProjectAll"),
    MotorLoadProjectById_1 = require("../../../../Core/Define/ConfigQuery/MotorLoadProjectById"),
    MotorQualityByQualityId_1 = require("../../../../Core/Define/ConfigQuery/MotorQualityByQualityId"),
    MotorSkinById_1 = require("../../../../Core/Define/ConfigQuery/MotorSkinById"),
    MotorStickerById_1 = require("../../../../Core/Define/ConfigQuery/MotorStickerById"),
    MotorStickerPartById_1 = require("../../../../Core/Define/ConfigQuery/MotorStickerPartById"),
    ConfigBase_1 = require("../../../../Core/Framework/ConfigBase");
class MotorDiyConfig extends ConfigBase_1.ConfigBase {
    GetMotorSkinConfig(o) {
        return MotorSkinById_1.configMotorSkinById.GetConfig(o)
    }
    GetMotorStickerPartConfig(o) {
        return MotorStickerPartById_1.configMotorStickerPartById.GetConfig(o)
    }
    GetMotorQualityConfig(o) {
        return MotorQualityByQualityId_1.configMotorQualityByQualityId.GetConfig(o)
    }
    GetMotorStickerConfig(o) {
        return MotorStickerById_1.configMotorStickerById.GetConfig(o)
    }
    GetMotorComponentGroupConfig(o) {
        return MotorComponentGroupById_1.configMotorComponentGroupById.GetConfig(o)
    }
    GetAllMotorPresetList() {
        var o = MotorLoadProjectAll_1.configMotorLoadProjectAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "MotorLoadProject表无效All"), []) : o
    }
    GetMotorPresetConfig(o) {
        return MotorLoadProjectById_1.configMotorLoadProjectById.GetConfig(o)
    }
}
exports.MotorDiyConfig = MotorDiyConfig;
//# sourceMappingURL=MotorDiyConfig.js.map