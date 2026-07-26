"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorDiyConfig = void 0;
const Log_1 = require("../../../../Core/Common/Log");
MotorComponentGroupById_1 = require("../../../../Core/Define/ConfigQuery/MotorComponentGroupById");
MotorDecorationsById_1 = require("../../../../Core/Define/ConfigQuery/MotorDecorationsById");
MotorDecorationsPartById_1 = require("../../../../Core/Define/ConfigQuery/MotorDecorationsPartById");
MotorFrameById_1 = require("../../../../Core/Define/ConfigQuery/MotorFrameById");
MotorFramePartById_1 = require("../../../../Core/Define/ConfigQuery/MotorFramePartById");
MotorGeneralPreviewById_1 = require("../../../../Core/Define/ConfigQuery/MotorGeneralPreviewById");
MotorLoadProjectAll_1 = require("../../../../Core/Define/ConfigQuery/MotorLoadProjectAll");
MotorLoadProjectById_1 = require("../../../../Core/Define/ConfigQuery/MotorLoadProjectById");
MotorQualityByQualityId_1 = require("../../../../Core/Define/ConfigQuery/MotorQualityByQualityId");
MotorSceneAll_1 = require("../../../../Core/Define/ConfigQuery/MotorSceneAll");
MotorSceneById_1 = require("../../../../Core/Define/ConfigQuery/MotorSceneById");
MotorSkinAll_1 = require("../../../../Core/Define/ConfigQuery/MotorSkinAll");
MotorSkinById_1 = require("../../../../Core/Define/ConfigQuery/MotorSkinById");
MotorStickerById_1 = require("../../../../Core/Define/ConfigQuery/MotorStickerById");
MotorStickerPartById_1 = require("../../../../Core/Define/ConfigQuery/MotorStickerPartById");
ConfigBase_1 = require("../../../../Core/Framework/ConfigBase");
class MotorDiyConfig extends ConfigBase_1.ConfigBase
{
    GetAllMotorSkinList()
    {
        var o = MotorSkinAll_1.configMotorSkinAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 44, "MotorSkin表无效All"), []) : o
    }
    GetMotorSkinConfig(o)
    {
        return MotorSkinById_1.configMotorSkinById.GetConfig(o)
    }
    GetAllMotorSceneList()
    {
        var o = MotorSceneAll_1.configMotorSceneAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 44, "MotorScene表无效All"), []) : o
    }
    GetMotorSceneConfig(o)
    {
        return MotorSceneById_1.configMotorSceneById.GetConfig(o)
    }
    GetMotorStickerPartConfig(o)
    {
        return MotorStickerPartById_1.configMotorStickerPartById.GetConfig(o)
    }
    GetMotorDecorationPartConfig(o)
    {
        return MotorDecorationsPartById_1.configMotorDecorationsPartById.GetConfig(o)
    }
    GetMotorFramePartConfig()
    {
        return MotorFramePartById_1.configMotorFramePartById.GetConfig(1)
    }
    GetMotorQualityConfig(o)
    {
        return MotorQualityByQualityId_1.configMotorQualityByQualityId.GetConfig(o)
    }
    GetMotorStickerConfig(o)
    {
        return MotorStickerById_1.configMotorStickerById.GetConfig(o)
    }
    GetMotorFrameConfig(o)
    {
        return MotorFrameById_1.configMotorFrameById.GetConfig(o)
    }
    GetMotorDecorationConfig(o)
    {
        return MotorDecorationsById_1.configMotorDecorationsById.GetConfig(o)
    }
    GetMotorComponentGroupConfig(o)
    {
        return MotorComponentGroupById_1.configMotorComponentGroupById.GetConfig(o)
    }
    GetAllMotorPresetList()
    {
        var o = MotorLoadProjectAll_1.configMotorLoadProjectAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 44, "MotorLoadProject表无效All"), []) : o
    }
    GetMotorPresetConfig(o)
    {
        return MotorLoadProjectById_1.configMotorLoadProjectById.GetConfig(o)
    }
    GetMotorGeneralPreviewConfig(o)
    {
        return MotorGeneralPreviewById_1.configMotorGeneralPreviewById.GetConfig(o)
    }
}
exports.MotorDiyConfig = MotorDiyConfig;
//# sourceMappingURL=MotorDiyConfig.js.map
